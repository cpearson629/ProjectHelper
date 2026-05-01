import type { AppState } from '../types';

const STORAGE_KEY = 'projecthelper_v1';

function defaultState(): AppState {
  return { projects: [], schemaVersion: 1 };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as AppState;
    if (parsed.schemaVersion !== 1) return defaultState();
    return parsed;
  } catch {
    return defaultState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    if (e instanceof DOMException && e.name === 'QuotaExceededError') {
      alert('Storage is full. Try removing some images to free up space.');
    }
  }
}
