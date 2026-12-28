// Saved events persisted with AsyncStorage.
import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@fomnigani/savedIds';

const SavedContext = createContext({
  savedIds: [],
  isSaved: () => false,
  toggleSave: () => {},
  ready: false,
});

export function SavedProvider({ children }) {
  const [savedIds, setSavedIds] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) setSavedIds(JSON.parse(raw));
      } catch (e) {
        // ignore corrupt storage; start fresh
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const persist = useCallback(async (ids) => {
    try {
      await AsyncStorage.setItem(KEY, JSON.stringify(ids));
    } catch (e) {
      // best effort
    }
  }, []);

  const toggleSave = useCallback(
    (id) => {
      setSavedIds((prev) => {
        const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const isSaved = useCallback((id) => savedIds.includes(id), [savedIds]);

  return (
    <SavedContext.Provider value={{ savedIds, isSaved, toggleSave, ready }}>
      {children}
    </SavedContext.Provider>
  );
}

export const useSaved = () => useContext(SavedContext);
