const PROVIDER_BADGE_CLASSES = {
  libre: 'badge badge-libre',
  google: 'badge badge-google',
  bing: 'badge badge-bing',
};

export function badgeClassName(providerKey) {
  return PROVIDER_BADGE_CLASSES[providerKey] ?? 'badge';
}
