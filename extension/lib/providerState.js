export function providerResult(status, result, error) {
  return { status, result, error };
}

export function toError(error) {
  return providerResult('error', null, error?.message || 'Translation failed.');
}
