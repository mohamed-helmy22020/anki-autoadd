// A storage adapter is the smallest surface both apps need: read, write and
// remove a single string value by key. Values are stored as strings so the same
// contract works for localStorage and chrome.storage.local; callers serialize
// JSON themselves. Implementations may be sync or async.

export function isStorageAdapter(value) {
  return (
    !!value &&
    typeof value.get === 'function' &&
    typeof value.set === 'function' &&
    typeof value.remove === 'function'
  );
}
