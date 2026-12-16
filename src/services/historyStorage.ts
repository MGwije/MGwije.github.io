import { MemeConfig } from '../types/meme';

const STORAGE_KEY = 'memeloop_saved_creations';

export interface SavedMemeItem {
  id: string;
  timestamp: number;
  name: string;
  config: MemeConfig;
}

export function getSavedMemes(): SavedMemeItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to load saved memes from localStorage', err);
    return [];
  }
}

export function saveMemeToStorage(config: MemeConfig, name?: string): SavedMemeItem {
  const current = getSavedMemes();
  const newItem: SavedMemeItem = {
    id: `saved-${Date.now()}`,
    timestamp: Date.now(),
    name: name || config.prompt || config.topCaption || 'Custom Meme',
    config: { ...config, id: `saved-${Date.now()}` },
  };

  // Keep latest 25 memes
  const updated = [newItem, ...current.filter((item) => item.id !== newItem.id)].slice(0, 25);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save meme to localStorage', err);
  }

  return newItem;
}

export function deleteMemeFromStorage(id: string): SavedMemeItem[] {
  const current = getSavedMemes();
  const updated = current.filter((item) => item.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to update localStorage', err);
  }
  return updated;
}
