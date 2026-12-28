// 4M – Fom Ni Gani? brand theme
export const colors = {
  primary: '#FF5A1F',        // vibrant orange – Nairobi street energy
  primaryDark: '#D6430F',
  accent: '#0FB5A6',         // teal for price / tags
  ink: '#16121C',            // near-black text
  inkSoft: '#5B5466',
  bg: '#F7F5F2',             // warm off-white background
  card: '#FFFFFF',
  border: '#E8E4DE',
  saved: '#FFC300',
  danger: '#E5484D',
  free: '#12A150',
};

export const radius = { sm: 8, md: 14, lg: 20, pill: 999 };

export const spacing = (n) => n * 4;

export const typography = {
  title: { fontSize: 26, fontWeight: '800', color: colors.ink },
  subtitle: { fontSize: 15, color: colors.inkSoft },
  cardTitle: { fontSize: 16, fontWeight: '700', color: colors.ink },
  body: { fontSize: 14, color: colors.inkSoft },
  small: { fontSize: 12, color: colors.inkSoft },
};
