import { useState, useCallback } from 'react';

export function useUndo<T>(initialState: T, maxDepth = 50) {
  const [history, setHistory] = useState<T[]>([initialState]);
  const [pointer, setPointer] = useState(0);

  const state = history[pointer];

  const setState = useCallback((next: T) => {
    setHistory(prev => {
      const newHistory = prev.slice(0, pointer + 1);
      newHistory.push(next);
      if (newHistory.length > maxDepth) newHistory.shift();
      return newHistory;
    });
    setPointer(prev => Math.min(prev + 1, maxDepth - 1));
  }, [pointer, maxDepth]);

  // Returns the state after undoing so callers can persist it synchronously.
  const undo = useCallback((): T => {
    const newPointer = Math.max(pointer - 1, 0);
    setPointer(newPointer);
    return history[newPointer];
  }, [pointer, history]);

  const canUndo = pointer > 0;

  return { state, setState, undo, canUndo };
}
