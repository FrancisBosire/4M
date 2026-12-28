import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';
import { formatDayLabel, formatPrice } from '../utils/format';

const EMOJI_BY_CATEGORY = {
  'Music & Nightlife': '🎶',
  Comedy: '🎤',
  'Food & Drink': '🍲',
  'Arts & Culture': '🎨',
  'Business & Networking': '💼',
  'Sports & Fitness': '🏃',
  Festivals: '🎪',
  Workshops: '🛠️',
};

// "Wed 7 Jan" / "Today · Wed" -> short badge like "7 Jan" or "Today"
const shortDay = (iso) => {
  const label = formatDayLabel(iso);
  if (label.startsWith('Today') || label.startsWith('Tomorrow')) return label.split(' · ')[0];
  return label.replace(/^\w+\s/, ''); // drop weekday prefix
};

export function EventCard({ event, onPress, onToggleSave, saved }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`${event.title}, ${formatPrice(event)}`}
    >
      <View style={[styles.thumb, { backgroundColor: event.imageTone }]}>
        {event.image ? (
          <Image source={{ uri: event.image }} style={styles.thumbImg} resizeMode="cover" />
        ) : (
          <Text style={styles.thumbEmoji}>{EMOJI_BY_CATEGORY[event.category] || '📍'}</Text>
        )}
        <View style={styles.dayBadge}>
          <Text style={styles.dayBadgeText}>{shortDay(event.startsAt)}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.rowTop}>
          <Text style={styles.category}>{event.category.toUpperCase()}</Text>
          {saved && <Text style={styles.savedStar}>★ Saved</Text>}
        </View>
        <Text numberOfLines={2} style={styles.title}>
          {event.title}
        </Text>
        <Text numberOfLines={1} style={styles.meta}>
          📍 {event.venue}
        </Text>
        <View style={styles.rowBottom}>
          <Text style={[styles.price, event.priceKES === 0 && styles.priceFree]}>
            {formatPrice(event)}
          </Text>
          <TouchableOpacity
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            onPress={onToggleSave}
            style={[styles.saveBtn, saved && styles.saveBtnActive]}
            accessibilityRole="button"
            accessibilityLabel={saved ? 'Remove from saved' : 'Save event'}
          >
            <Text style={[styles.saveBtnText, saved && styles.saveBtnTextActive]}>
              {saved ? '♥' : '♡'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export function Chip({ label, selected, onPress, small }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected, small && styles.chipSmall]}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
    >
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    marginHorizontal: 16,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  thumb: {
    width: 96,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderTopLeftRadius: radius.md,
    borderBottomLeftRadius: radius.md,
  },
  thumbImg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  thumbEmoji: { fontSize: 34 },
  dayBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  dayBadgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  body: { flex: 1, padding: 12 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  category: { fontSize: 10, fontWeight: '800', color: colors.accent, letterSpacing: 0.5 },
  savedStar: { fontSize: 10, fontWeight: '700', color: colors.saved },
  title: { marginTop: 2, fontSize: 15, fontWeight: '800', color: colors.ink },
  meta: { marginTop: 4, fontSize: 12, color: colors.inkSoft },
  rowBottom: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: { fontSize: 13, fontWeight: '800', color: colors.primary },
  priceFree: { color: colors.free },
  saveBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },
  saveBtnActive: { backgroundColor: '#FFF3D6', borderColor: colors.saved },
  saveBtnText: { fontSize: 16, color: colors.inkSoft },
  saveBtnTextActive: { color: colors.primaryDark },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  chipSmall: { paddingHorizontal: 10, paddingVertical: 6 },
  chipSelected: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { fontSize: 13, fontWeight: '600', color: colors.ink },
  chipTextSelected: { color: '#fff' },
});
