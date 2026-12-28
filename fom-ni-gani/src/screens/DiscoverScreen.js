import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EVENTS, CATEGORIES, AREAS, SOURCES } from '../data/events';
import { EventCard, Chip } from '../components/EventCard';
import { filterEvents, sortEvents, DATE_FILTERS, PRICE_FILTERS } from '../utils/format';
import { useSaved } from '../utils/saved';
import { colors, radius } from '../theme';

export default function DiscoverScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('any');
  const [category, setCategory] = useState('All');
  const [area, setArea] = useState('All areas');
  const [price, setPrice] = useState('any');
  const [source, setSource] = useState('All sources');
  const [picker, setPicker] = useState(null); // 'category' | 'area' | 'source' | null
  const { isSaved, toggleSave } = useSaved();

  const results = useMemo(
    () => sortEvents(filterEvents(EVENTS, { query, date, category, area, price, source })),
    [query, date, category, area, price, source]
  );

  const activeCount =
    (category !== 'All') + (area !== 'All areas') + (price !== 'any') + (source !== 'All sources') + (date !== 'any');

  const pickerData =
    picker === 'category'
      ? ['All', ...CATEGORIES]
      : picker === 'area'
      ? ['All areas', ...AREAS]
      : picker === 'source'
      ? ['All sources', ...SOURCES]
      : [];
  const pickerValue = picker === 'category' ? category : picker === 'area' ? area : source;
  const pickerTitle =
    picker === 'category' ? 'Filter by category' : picker === 'area' ? 'Filter by location' : 'Filter by source';

  const setPick = (v) => {
    if (picker === 'category') setCategory(v);
    else if (picker === 'area') setArea(v);
    else setSource(v);
    setPicker(null);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>4M · Fom Ni Gani?</Text>
          <Text style={styles.sub}>What’s happening in Nairobi 🇰🇪</Text>
        </View>
        <TouchableOpacity
          style={styles.savedShort}
          onPress={() => navigation.navigate('Saved')}
          accessibilityLabel="Go to saved events"
        >
          <Text style={styles.savedShortText}>♥ Saved</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search events, venues, vibes…"
          placeholderTextColor={colors.inkSoft}
          style={styles.searchInput}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} hitSlop={{ top: 10, bottom: 10 }}>
            <Text style={styles.clear}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Date chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow} contentContainerStyle={styles.chipRowContent}>
        {DATE_FILTERS.map((d) => (
          <Chip key={d.key} label={d.label} selected={date === d.key} onPress={() => setDate(d.key)} small />
        ))}
      </ScrollView>

      {/* Filter pills */}
      <View style={styles.filters}>
        <Chip label={`📂 ${category === 'All' ? 'Category' : category}`} onPress={() => setPicker('category')} small />
        <Chip label={`📍 ${area === 'All areas' ? 'Location' : area}`} onPress={() => setPicker('area')} small />
        <TouchableOpacity
          style={[styles.filterBtn, price !== 'any' && styles.filterActive]}
          onPress={() => setPrice(price === 'any' ? 'free' : price === 'free' ? 'under1000' : price === 'under1000' ? '1000to3000' : price === '1000to3000' ? 'over3000' : 'any')}
        >
          <Text style={[styles.filterText, price !== 'any' && { color: '#fff' }]}>
            💸 {PRICE_FILTERS.find((p) => p.key === price)?.label.replace('KES ', '').replace('Under ', '<').replace('Above ', '>')}
          </Text>
        </TouchableOpacity>
        <Chip label={`🔗 ${source === 'All sources' ? 'Source' : source}`} onPress={() => setPicker('source')} small />
        {activeCount > 0 && (
          <TouchableOpacity
            onPress={() => {
              setDate('any');
              setCategory('All');
              setArea('All areas');
              setPrice('any');
              setSource('All sources');
            }}
          >
            <Text style={styles.reset}>Reset</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.count}>
        {results.length} event{results.length === 1 ? '' : 's'} near you · live HustleSasa listings ✓
      </Text>

      <FlatList
        data={results}
        keyExtractor={(e) => e.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🧐</Text>
            <Text style={styles.emptyTitle}>Hakuna form?</Text>
            <Text style={styles.emptyText}>No events match these filters. Try widening the date or price.</Text>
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

      {/* Picker modal */}
      <Modal visible={!!picker} transparent animationType="slide" onRequestClose={() => setPicker(null)}>
        <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={() => setPicker(null)}>
          <View style={styles.sheet} onStartShouldSetResponder={() => true}>
            <Text style={styles.sheetTitle}>{pickerTitle}</Text>
            {pickerData.map((opt) => (
              <TouchableOpacity key={opt} style={styles.sheetRow} onPress={() => setPick(opt)}>
                <Text style={[styles.sheetRowText, pickerValue === opt && styles.sheetRowActive]}>
                  {opt} {pickerValue === opt ? '✓' : ''}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  brand: { fontSize: 22, fontWeight: '900', color: colors.ink },
  sub: { fontSize: 13, color: colors.inkSoft, marginTop: 2 },
  savedShort: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  savedShortText: { fontWeight: '700', color: colors.primaryDark, fontSize: 13 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    marginBottom: 10,
    paddingHorizontal: 12,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 15, color: colors.ink },
  clear: { color: colors.inkSoft, fontSize: 16, paddingLeft: 8 },
  chipRow: { marginBottom: 8 },
  chipRowContent: { paddingHorizontal: 16 },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 16,
    marginBottom: 8,
    alignItems: 'center',
  },
  filterBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  filterText: { fontSize: 13, fontWeight: '600', color: colors.ink },
  reset: { color: colors.danger, fontWeight: '700', fontSize: 13, marginLeft: 4 },
  count: { paddingHorizontal: 16, paddingBottom: 10, fontSize: 12, color: colors.inkSoft, fontWeight: '600' },
  empty: { alignItems: 'center', paddingVertical: 60, paddingHorizontal: 32 },
  emptyEmoji: { fontSize: 42 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: colors.ink, marginTop: 8 },
  emptyText: { fontSize: 14, color: colors.inkSoft, textAlign: 'center', marginTop: 4 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: 20,
    maxHeight: '70%',
  },
  sheetTitle: { fontSize: 17, fontWeight: '800', color: colors.ink, marginBottom: 8 },
  sheetRow: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  sheetRowText: { fontSize: 15, color: colors.inkSoft },
  sheetRowActive: { color: colors.primaryDark, fontWeight: '800' },
});
