# 4M — Fom Ni Gani? 🔥

An iPhone & Android app (built with Expo / React Native) that helps people discover
events near them in **Nairobi**, aggregating listings from sources like **HustleSasa**,
Giggalaxy, Buni.fm, Eventerella and Nairobi events pages on Instagram.

## Features
- **Discover feed** of upcoming Nairobi events, sorted by date
- **Filters**: date (Today / Tomorrow / This week / Weekend), location/area
  (Westlands, Kilimani, CBD, Karen, Nyali…), category (Music, Comedy, Food, Business…),
  price (Free / under KES 1,000 / 1,000–3,000 / above 3,000) and source (HustleSasa etc.)
- **Search** across titles, venues, descriptions and tags
- **Save events** (♥) — persisted locally with AsyncStorage, browsable in the *Saved* tab
- **Event detail** page with venue, times, price, tags, “Open in Maps”
- **Buy tickets / view original listing** — deep-links out to the organizer’s page
  (e.g. HustleSasa) via `Linking.openURL`

## Project structure
```
App.js                      # navigation (tabs: Discover, Saved + detail stack)
src/data/events.js          # seed catalogue (swap for a real HustleSasa API later)
src/utils/format.js         # date/price formatting + filter logic
src/utils/saved.js          # saved-events context (AsyncStorage)
src/components/EventCard.js # reusable card + filter chip
src/screens/                # DiscoverScreen, SavedScreen, EventDetailScreen
src/theme/index.js          # brand colors & type scale
```

## Run it
```bash
npm install
npx expo start        # scan QR with Expo Go on iPhone or Android
npm run android       # or
npm run ios
```

## Production notes
- Replace the seed data in `src/data/events.js` with a backend that pulls live
  listings (HustleSasa partnership/API, schedulers, etc.). Keep `sourceUrl` so the
  “Buy tickets” CTA always routes to the original listing.
- Add geolocation (`expo-location`) to sort by true distance from the user; v1 ships
  with Nairobi area filters instead.
- Build store binaries with EAS: `eas build -p ios && eas build -p android`.
