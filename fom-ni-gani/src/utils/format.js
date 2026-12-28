// Formatting + filtering helpers

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const formatPrice = (event) => {
  const e = typeof event === 'object' ? event : { priceKES: event };
  if (!e.priceKES) return 'FREE';
  const base = `KES ${Math.round(e.priceKES).toLocaleString('en-KE')}`;
  if (e.originalPrice && !String(e.originalPrice).startsWith('Free')) {
    return `${base} · ${e.originalPrice}`; // e.g. "KES 7,000 · 100 GHS"
  }
  return base;
};

export const formatDayLabel = (iso) => {
  const d = new Date(iso);
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  const same = (a, b) => a.toDateString() === b.toDateString();
  if (same(d, today)) return `Today · ${DAYS[d.getDay()]}`;
  if (same(d, tomorrow)) return `Tomorrow · ${DAYS[d.getDay()]}`;
  return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
};

export const formatTime = (iso) => {
  const d = new Date(iso);
  let h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${m} ${ampm}`;
};

export const formatRange = (startIso, endIso) => {
  const s = new Date(startIso);
  const e = new Date(endIso);
  const day = formatDayLabel(startIso);
  if (s.toDateString() === e.toDateString()) {
    return `${day}, ${formatTime(startIso)} – ${formatTime(endIso)}`;
  }
  return `${day} → ${formatDayLabel(endIso)}`;
};

// ---- Filter presets for the date chip row ----
export const DATE_FILTERS = [
  { key: 'any', label: 'Any date' },
  { key: 'today', label: 'Today' },
  { key: 'tomorrow', label: 'Tomorrow' },
  { key: 'week', label: 'This week' },
  { key: 'weekend', label: 'Weekend' },
];

export const PRICE_FILTERS = [
  { key: 'any', label: 'Any price' },
  { key: 'free', label: 'Free' },
  { key: 'under1000', label: 'Under KES 1,000' },
  { key: '1000to3000', label: 'KES 1,000–3,000' },
  { key: 'over3000', label: 'Above KES 3,000' },
];

const startOfDay = (d) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};

const matchesDate = (event, key) => {
  const d = new Date(event.startsAt);
  const today = startOfDay(new Date());
  if (key === 'today') return d.toDateString() === today.toDateString();
  if (key === 'tomorrow') {
    const t = new Date(today);
    t.setDate(t.getDate() + 1);
    return d.toDateString() === t.toDateString();
  }
  if (key === 'week') {
    const in7 = new Date(today);
    in7.setDate(in7.getDate() + 7);
    return d >= today && d < in7;
  }
  if (key === 'weekend') {
    const day = d.getDay(); // 5 Fri evening -> Sun counts as "weekend window"
    const sat = new Date(today);
    sat.setDate(sat.getDate() + ((6 - sat.getDay() + 7) % 7));
    const sun = new Date(sat);
    sun.setDate(sun.getDate() + 1);
    return startOfDay(d) >= sat && startOfDay(d) <= sun;
  }
  return true;
};

const matchesPrice = (event, key) => {
  const p = event.priceKES;
  if (key === 'free') return p === 0;
  if (key === 'under1000') return p > 0 && p < 1000;
  if (key === '1000to3000') return p >= 1000 && p <= 3000;
  if (key === 'over3000') return p > 3000;
  return true;
};

export const filterEvents = (events, f) =>
  events.filter((e) => {
    if (f.category && f.category !== 'All' && e.category !== f.category) return false;
    if (f.area && f.area !== 'All areas' && e.area !== f.area) return false;
    if (f.source && f.source !== 'All sources' && e.source !== f.source) return false;
    if (!matchesDate(e, f.date || 'any')) return false;
    if (!matchesPrice(e, f.price || 'any')) return false;
    if (f.query) {
      const q = f.query.toLowerCase();
      const hay = `${e.title} ${e.venue} ${e.city || ''} ${e.description} ${(e.tags || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

export const sortEvents = (events) =>
  [...events].sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt));
