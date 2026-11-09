export function ensureOption(options, code) {
  if (!code || options.some((option) => option.code === code)) return options;
  return [...options, { code, name: code }];
}
