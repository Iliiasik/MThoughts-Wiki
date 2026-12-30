import { useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();
const choices = new Map<string, string>();

function readStored(group: string): string | null {
  try {
    return localStorage.getItem(`tabs-${group}`);
  } catch {
    return null;
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function storeTabChoice(group: string, label: string): void {
  choices.set(group, label);
  try {
    localStorage.setItem(`tabs-${group}`, label);
  } catch {}
  for (const listener of listeners) listener();
}

export function useTabChoice(group: string): string | null {
  return useSyncExternalStore(
    subscribe,
    () => choices.get(group) ?? readStored(group),
    () => null,
  );
}
