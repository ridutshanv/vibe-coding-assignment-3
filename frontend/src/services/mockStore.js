const STORAGE_KEY = 'shiftsync_data';

const DEFAULT_DATA = {
  businesses: [
    {
      id: '11111111-1111-1111-1111-111111111111',
      name: 'The Corner Cafe',
      type: 'Cafe',
      timezone: 'Australia/Sydney',
    },
  ],
  workers: [
    {
      id: '22222222-2222-2222-2222-222222222222',
      business_id: '11111111-1111-1111-1111-111111111111',
      name: 'Alex Taylor',
      mobile: '0412 345 678',
      role: 'Barista',
      max_hours: 25,
      consent_given: true,
      consent_at: new Date().toISOString(),
    },
    {
      id: '33333333-3333-3333-3333-333333333333',
      business_id: '11111111-1111-1111-1111-111111111111',
      name: 'Sam Nguyen',
      mobile: '0498 765 432',
      role: 'Floor',
      max_hours: 30,
      consent_given: true,
      consent_at: new Date().toISOString(),
    },
  ],
  shifts: [],
  availability: [
    { worker_id: '22222222-2222-2222-2222-222222222222', day_of_week: 'Mon', available: true },
    { worker_id: '22222222-2222-2222-2222-222222222222', day_of_week: 'Tue', available: true },
    { worker_id: '22222222-2222-2222-2222-222222222222', day_of_week: 'Wed', available: false },
    { worker_id: '33333333-3333-3333-3333-333333333333', day_of_week: 'Thu', available: true },
    { worker_id: '33333333-3333-3333-3333-333333333333', day_of_week: 'Fri', available: true },
  ],
  swap_requests: [],
};

function uid() {
  return crypto.randomUUID();
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  const data = { ...DEFAULT_DATA };
  seedShifts(data);
  save(data);
  return data;
}

function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function seedShifts(data) {
  if (data.shifts.length > 0) return;
  const today = new Date();
  const fmt = (d) => d.toISOString().split('T')[0];
  data.shifts = [
    {
      id: uid(),
      business_id: '11111111-1111-1111-1111-111111111111',
      shift_date: fmt(today),
      start_time: '07:00',
      end_time: '12:00',
      role: 'Barista',
      assigned_worker_id: '22222222-2222-2222-2222-222222222222',
      status: 'published',
      notes: null,
    },
    {
      id: uid(),
      business_id: '11111111-1111-1111-1111-111111111111',
      shift_date: fmt(new Date(today.getTime() + 86400000)),
      start_time: '12:00',
      end_time: '17:00',
      role: 'Floor',
      assigned_worker_id: '33333333-3333-3333-3333-333333333333',
      status: 'published',
      notes: null,
    },
    {
      id: uid(),
      business_id: '11111111-1111-1111-1111-111111111111',
      shift_date: fmt(new Date(today.getTime() + 172800000)),
      start_time: '08:00',
      end_time: '14:00',
      role: 'Barista',
      assigned_worker_id: null,
      status: 'draft',
      notes: null,
    },
  ];
}

let store = load();

export const mockStore = {
  async login(email, password, role) {
    return {
      email,
      role,
      name: role === 'manager' ? 'Manager' : 'Worker',
    };
  },

  async listBusinesses() {
    return store.businesses;
  },

  async createBusiness(data) {
    const row = { id: uid(), ...data };
    store.businesses.push(row);
    save(store);
    return row;
  },

  async listWorkers(businessId) {
    return store.workers.filter(
      (w) => !businessId || w.business_id === businessId
    );
  },

  async createWorker(data) {
    if (!data.consent_given) {
      throw new Error('Consent is required before storing worker details.');
    }
    const row = {
      id: uid(),
      ...data,
      consent_at: new Date().toISOString(),
    };
    store.workers.push(row);
    save(store);
    return row;
  },

  async listShifts(businessId) {
    return store.shifts.filter(
      (s) => !businessId || s.business_id === businessId
    );
  },

  async createShift(data) {
    const row = { id: uid(), ...data };
    store.shifts.push(row);
    save(store);
    return row;
  },

  async publishShifts(businessId) {
    let count = 0;
    store.shifts.forEach((s) => {
      if (s.business_id === businessId && s.status === 'draft') {
        s.status = 'published';
        count++;
      }
    });
    save(store);
    return { published: count };
  },

  async getAvailability(workerId) {
    return store.availability.filter((a) => a.worker_id === workerId);
  },

  async setAvailability(workerId, days) {
    store.availability = store.availability.filter(
      (a) => a.worker_id !== workerId
    );
    days.forEach((d) => {
      store.availability.push({
        worker_id: workerId,
        day_of_week: d.day_of_week,
        available: d.available,
      });
    });
    save(store);
    return store.availability.filter((a) => a.worker_id === workerId);
  },

  async listSwaps() {
    return store.swap_requests;
  },

  async createSwap(data) {
    const row = { id: uid(), ...data, status: 'pending' };
    store.swap_requests.push(row);
    const shift = store.shifts.find((s) => s.id === data.shift_id);
    if (shift) shift.status = 'swap_requested';
    save(store);
    return row;
  },
};
