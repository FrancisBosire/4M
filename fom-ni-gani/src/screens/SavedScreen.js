import React, { useMemo } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EVENTS } from '../data/events';
import { EventCard } from '../components/EventCard';
import { sortEvents } from '../utils/format';
import { useSaved } from '../utils/saved';
import { colors } from '../theme';

export default function SavedScreen({ navigation }) {
  const { savedIds, isSaved, toggleSave } = useSaved();

  const savedEvents = useMemo(
    () => sortEvents(EVENTS.filter((e) => savedIds.includes(e.id))),
    [savedIds]
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Saved events</Text>
        <Text style={styles.sub}>
          {savedEvents.length === 0 ? 'Form ni gani? Tap ♡ on any event to keep it here.' : `${savedEvents.length} plan${savedEvents.length === 1 ? '' : 's'} locked in ✅`}
        </Text>
      </View>

      <FlatList
        data={savedEvents}
        keyExtractor={(e) => e.id}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 24 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🫶</Text>
            <Text style={styles.emptyTitle}>Nothing saved yet</Text>
            <Text style={styles.emptyText}>
              Head to Discover and tap the heart on events you want to go to — they’ll wait for you here.
            </Text>
            <Text style={styles.hint}>Tip: HustleSasa listings update fast, so save early.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <EventCard
            event={item}
            saved={isSaved(item.id)}
            onToggleSave={() => toggleSave(item.id)}
            onPress={() => navigation.navigate('EventDetail', { id: item.id })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: 16, paddingTop: 12 },
  title: { fontSize: 24, fontWeight: '900', color: colors.ink },
  sub: { fontSize: 14, color: colors.inkSoft, marginTop: 4, marginBottom: 8 },
  empty: { alignItems: 'center', paddingVertical: 70, paddingHorizontal: 36 },
  emptyEmoji: { fontSize: 44 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: colors.ink, marginTop: 10 },
  emptyText: { fontSize: 14, color: colors.inkSoft, textAlign: 'center', marginTop: 6, lineHeight: 20 },
  hint: { fontSize: 12, color: colors.primaryDark, fontWeight: '700', marginTop: 14 },
});
