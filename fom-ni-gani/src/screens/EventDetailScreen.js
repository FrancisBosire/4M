import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet, Alert, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EVENTS } from '../data/events';
import { formatRange, formatPrice, formatDayLabel, formatTime } from '../utils/format';
import { useSaved } from '../utils/saved';
import { colors, radius } from '../theme';

export default function EventDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const event = EVENTS.find((e) => e.id === id);
  const { isSaved, toggleSave } = useSaved();

  if (!event) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={{ padding: 24 }}>Event not found.</Text>
      </SafeAreaView>
    );
  }

  const saved = isSaved(event.id);

  const openSource = async () => {
    try {
      await Linking.openURL(event.sourceUrl);
    } catch (e) {
      Alert.alert('Could not open link', event.sourceUrl);
    }
  };

  const shareMap = async () => {
    const q = encodeURIComponent(`${event.venue}, ${event.city}`);
    try {
      await Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${q}`);
    } catch (e) {
      Alert.alert('Could not open Maps');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Hero */}
        <View style={[styles.hero, { backgroundColor: event.imageTone }]}>
          {event.image && (
            <Image source={{ uri: event.image }} style={StyleSheet.absoluteFill} resizeMode="cover" />
          )}
          <View style={styles.heroScrim} />
          <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.heroCategory}>{event.category.toUpperCase()}</Text>
          <Text style={styles.heroTitle}>{event.title}</Text>
          <Text style={styles.heroWhen}>
            🗓 {formatRange(event.startsAt, event.endsAt)}
          </Text>
        </View>

        <View style={styles.body}>
          {/* Price + save row */}
          <View style={styles.priceRow}>
            <View>
              <Text style={styles.priceLabel}>Ticket price</Text>
              <Text style={[styles.price, event.priceKES === 0 && { color: colors.free }]}>
                {formatPrice(event)}
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.saveBig, saved && styles.saveBigActive]}
              onPress={() => toggleSave(event.id)}
            >
              <Text style={[styles.saveBigText, saved && { color: '#fff' }]}>
                {saved ? '♥ Saved' : '♡ Save event'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Info rows */}
          <InfoRow icon="📍" title="Venue" value={`${event.venue} · ${event.area}, ${event.city}`} action={shareMap} actionLabel="Open in Maps ›" />
          <InfoRow icon="🕒" title="Doors & end" value={`${formatTime(event.startsAt)} – ${formatTime(event.endsAt)} · ${formatDayLabel(event.startsAt)}`} />
          <InfoRow icon="🔗" title="Listed on" value={event.source} />

          <Text style={styles.about}>About this event</Text>
          <Text style={styles.desc}>{event.description}</Text>

          <View style={styles.tags}>
            {event.tags.map((t) => (
              <View key={t} style={styles.tag}>
                <Text style={styles.tagText}>#{t}</Text>
              </View>
            ))}
          </View>

          {/* CTA to original listing / tickets */}
          <TouchableOpacity style={styles.cta} onPress={openSource}>
            <Text style={styles.ctaText}>
              {event.priceKES === 0 ? 'View original listing on ' + event.source : `Buy tickets on ${event.source} →`}
            </Text>
          </TouchableOpacity>
          <Text style={styles.ctaNote}>
            You’ll be taken to the organizer’s original listing for details and checkout.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ icon, title, value, action, actionLabel }) {
  return (
    <View style={infoStyles.row}>
      <Text style={infoStyles.icon}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={infoStyles.title}>{title}</Text>
        <Text style={infoStyles.value}>{value}</Text>
        {action && (
          <TouchableOpacity onPress={action}>
            <Text style={infoStyles.link}>{actionLabel}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const infoStyles = StyleSheet.create({
  row: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  icon: { fontSize: 18, marginRight: 12 },
  title: { fontSize: 12, fontWeight: '700', color: colors.inkSoft, textTransform: 'uppercase', letterSpacing: 0.4 },
  value: { fontSize: 15, color: colors.ink, marginTop: 2, fontWeight: '600' },
  link: { fontSize: 13, color: colors.primaryDark, fontWeight: '700', marginTop: 4 },
});

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  hero: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24, borderBottomLeftRadius: radius.lg, borderBottomRightRadius: radius.lg, overflow: 'hidden', minHeight: 170 },
  heroScrim: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(10,10,20,0.45)' },
  back: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start', marginBottom: 16,
  },
  backText: { color: '#fff', fontSize: 20, fontWeight: '800' },
  heroCategory: { color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  heroTitle: { color: '#fff', fontSize: 24, fontWeight: '900', marginTop: 6, lineHeight: 30 },
  heroWhen: { color: 'rgba(255,255,255,0.95)', fontSize: 14, marginTop: 10, fontWeight: '600' },
  body: { padding: 20 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  priceLabel: { fontSize: 12, color: colors.inkSoft, fontWeight: '700', textTransform: 'uppercase' },
  price: { fontSize: 24, fontWeight: '900', color: colors.primary, marginTop: 2 },
  saveBig: {
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: radius.pill,
    borderWidth: 1.5, borderColor: colors.ink, backgroundColor: colors.card,
  },
  saveBigActive: { backgroundColor: colors.primaryDark, borderColor: colors.primaryDark },
  saveBigText: { fontWeight: '800', color: colors.ink },
  about: { fontSize: 16, fontWeight: '800', color: colors.ink, marginTop: 16, marginBottom: 6 },
  desc: { fontSize: 15, lineHeight: 22, color: colors.inkSoft },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  tag: { backgroundColor: '#EFEAE4', borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 5 },
  tagText: { fontSize: 12, color: colors.inkSoft, fontWeight: '600' },
  cta: {
    marginTop: 24, backgroundColor: colors.primary, borderRadius: radius.md,
    paddingVertical: 16, alignItems: 'center',
  },
  ctaText: { color: '#fff', fontSize: 16, fontWeight: '900' },
  ctaNote: { textAlign: 'center', fontSize: 12, color: colors.inkSoft, marginTop: 8 },
});
