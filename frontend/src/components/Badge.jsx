const STATUS_MAP = {
  draft: 'draft',
  published: 'published',
  confirmed: 'confirmed',
  swap_requested: 'swap_requested',
  pending: 'pending',
  open: 'open',
  unfilled: 'unfilled',
};

export default function Badge({ status, label }) {
  const variant = STATUS_MAP[status] || 'draft';
  const text =
    label ||
    (status === 'swap_requested' ? 'Swap pending' : status?.replace('_', ' '));

  return <span className={`badge badge--${variant}`}>{text}</span>;
}
