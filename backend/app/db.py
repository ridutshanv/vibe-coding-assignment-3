from __future__ import annotations

"""Data access layer for ShiftSync.

Uses Supabase (Postgres) when SUPABASE_URL and SUPABASE_SERVICE_KEY are set.
Otherwise falls back to a simple in-memory store so the API can run locally
without credentials (useful for development and CI). The same method surface is
exposed in both cases, so routers don't need to know which backend is active.
"""

import uuid
from datetime import datetime, timezone
from typing import Any, Optional

from .config import settings

TABLES = ["businesses", "workers", "shifts", "availability", "swap_requests"]


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _new_id() -> str:
    return str(uuid.uuid4())


class InMemoryRepository:
    """Dictionary-backed store used when Supabase is not configured."""

    def __init__(self) -> None:
        self.data: dict[str, list[dict[str, Any]]] = {t: [] for t in TABLES}
        self._seed()

    def _seed(self) -> None:
        biz_id = "11111111-1111-1111-1111-111111111111"
        w1 = "22222222-2222-2222-2222-222222222222"
        w2 = "33333333-3333-3333-3333-333333333333"
        self.data["businesses"].append(
            {"id": biz_id, "name": "The Corner Cafe", "type": "Cafe",
             "timezone": "Australia/Sydney"}
        )
        self.data["workers"] += [
            {"id": w1, "business_id": biz_id, "name": "Alex Taylor",
             "mobile": "0412 345 678", "role": "Barista", "max_hours": 25,
             "consent_given": True, "consent_at": _now_iso()},
            {"id": w2, "business_id": biz_id, "name": "Sam Nguyen",
             "mobile": "0498 765 432", "role": "Floor", "max_hours": 30,
             "consent_given": True, "consent_at": _now_iso()},
        ]
        self.data["shifts"] += [
            {"id": _new_id(), "business_id": biz_id, "shift_date": "2026-06-05",
             "start_time": "07:00", "end_time": "12:00", "role": "Barista",
             "assigned_worker_id": w1, "status": "published", "notes": None},
            {"id": _new_id(), "business_id": biz_id, "shift_date": "2026-06-06",
             "start_time": "12:00", "end_time": "17:00", "role": "Floor",
             "assigned_worker_id": w2, "status": "published", "notes": None},
            {"id": _new_id(), "business_id": biz_id, "shift_date": "2026-06-07",
             "start_time": "08:00", "end_time": "14:00", "role": "Barista",
             "assigned_worker_id": None, "status": "draft", "notes": None},
        ]

    def list(self, table: str, filters: Optional[dict] = None) -> list[dict]:
        rows = self.data[table]
        if filters:
            rows = [r for r in rows if all(r.get(k) == v for k, v in filters.items())]
        return rows

    def insert(self, table: str, row: dict) -> dict:
        row = {**row}
        row.setdefault("id", _new_id())
        self.data[table].append(row)
        return row

    def update_where(self, table: str, filters: dict, changes: dict) -> list[dict]:
        updated = []
        for r in self.data[table]:
            if all(r.get(k) == v for k, v in filters.items()):
                r.update(changes)
                updated.append(r)
        return updated

    def delete_where(self, table: str, filters: dict) -> None:
        self.data[table] = [
            r for r in self.data[table]
            if not all(r.get(k) == v for k, v in filters.items())
        ]


class SupabaseRepository:
    """Supabase-backed store used in production."""

    def __init__(self) -> None:
        from supabase import create_client

        self.client = create_client(
            settings.SUPABASE_URL, settings.SUPABASE_SERVICE_KEY
        )

    def list(self, table: str, filters: Optional[dict] = None) -> list[dict]:
        query = self.client.table(table).select("*")
        if filters:
            for k, v in filters.items():
                query = query.eq(k, v)
        return query.execute().data or []

    def insert(self, table: str, row: dict) -> dict:
        result = self.client.table(table).insert(row).execute()
        return (result.data or [row])[0]

    def update_where(self, table: str, filters: dict, changes: dict) -> list[dict]:
        query = self.client.table(table).update(changes)
        for k, v in filters.items():
            query = query.eq(k, v)
        return query.execute().data or []

    def delete_where(self, table: str, filters: dict) -> None:
        query = self.client.table(table).delete()
        for k, v in filters.items():
            query = query.eq(k, v)
        query.execute()


class ResilientRepository:
    """Prefer Supabase, but fall back to the in-memory store if it fails.

    This keeps the deployed app usable even when the hosted database is
    misconfigured or temporarily unavailable.
    """

    def __init__(self) -> None:
        self.memory = InMemoryRepository()
        self.supabase = SupabaseRepository() if settings.supabase_enabled else None
        self._using_supabase = self.supabase is not None

    def _fallback(self, action: str, exc: Exception) -> None:
        if self._using_supabase:
            print(f"[ShiftSync] Supabase {action} failed ({exc}); using in-memory store.")
        self._using_supabase = False

    def list(self, table: str, filters: Optional[dict] = None) -> list[dict]:
        if self._using_supabase and self.supabase is not None:
            try:
                return self.supabase.list(table, filters)
            except Exception as exc:  # pragma: no cover - defensive
                self._fallback("list", exc)
        return self.memory.list(table, filters)

    def insert(self, table: str, row: dict) -> dict:
        if self._using_supabase and self.supabase is not None:
            try:
                return self.supabase.insert(table, row)
            except Exception as exc:  # pragma: no cover - defensive
                self._fallback("insert", exc)
        return self.memory.insert(table, row)

    def update_where(self, table: str, filters: dict, changes: dict) -> list[dict]:
        if self._using_supabase and self.supabase is not None:
            try:
                return self.supabase.update_where(table, filters, changes)
            except Exception as exc:  # pragma: no cover - defensive
                self._fallback("update", exc)
        return self.memory.update_where(table, filters, changes)

    def delete_where(self, table: str, filters: dict) -> None:
        if self._using_supabase and self.supabase is not None:
            try:
                self.supabase.delete_where(table, filters)
                return
            except Exception as exc:  # pragma: no cover - defensive
                self._fallback("delete", exc)
        self.memory.delete_where(table, filters)


def _build_repository():
    if settings.supabase_enabled:
        try:
            return ResilientRepository()
        except Exception as exc:  # pragma: no cover - defensive
            print(f"[ShiftSync] Supabase init failed ({exc}); using in-memory store.")
    return InMemoryRepository()


repo = _build_repository()


def using_supabase() -> bool:
    return isinstance(repo, ResilientRepository) and repo._using_supabase