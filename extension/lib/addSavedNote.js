import { enqueuePendingItem } from './pendingStore.js';

export async function addSavedNote(item, enqueuePending) {
  try {
    const response = await chrome.runtime.sendMessage({ type: 'add-note', payload: item });
    if (response?.ok) return { outcome: 'added' };
    if (response?.status === 409) return { outcome: 'duplicate' };
    if (response?.status === 0 || response?.status === 502) {
      await enqueuePending(item);
      return { outcome: 'queued' };
    }
    return { outcome: 'failed', error: response?.error };
  } catch {
    await enqueuePending(item);
    return { outcome: 'queued' };
  }
}
