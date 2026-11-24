export function normalizeAddStates(states = {}) {
  return Object.fromEntries(Object.entries(states).map(([key, value]) => {
    let status = value?.status;
    if (status === 'adding') status = 'loading';
    else if (status === 'retry') status = value?.message ? 'error' : 'queued';
    return [key, { ...value, status }];
  }));
}
