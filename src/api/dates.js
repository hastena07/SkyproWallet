const pad = (n) => String(n).padStart(2, '0');

export const parseApiDate = (iso) => {
  if (!iso) return null;
  const datePart = iso.split('T')[0];
  const [y, m, d] = datePart.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const toISO = (date) => {
  if (!date) return '';
  const y = date.getFullYear();
  const m = pad(date.getMonth() + 1);
  const d = pad(date.getDate());
  return `${y}-${m}-${d}`;
};

export const formatDisplay = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
};

export const toApiDate = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return `${m}-${d}-${y}`;
};

export const formatPeriodLabel = (start, end) => {
  if (!start || !end) return 'за всё время';
  const s = start instanceof Date ? start : new Date(start);
  const e = end instanceof Date ? end : new Date(end);
  return `${pad(s.getDate())}.${pad(s.getMonth() + 1)}.${s.getFullYear()} — ${pad(e.getDate())}.${pad(e.getMonth() + 1)}.${e.getFullYear()}`;
};