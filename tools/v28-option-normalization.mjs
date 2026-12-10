// Exact normalized option comparison, not semantic equivalence or clinical QA.
// Preserve case, signs, decimals, slashes and other medically meaningful symbols.
export function normalizeOption(value) {
  return value.normalize('NFC').trim().replace(/\s+/gu, ' ').replace(/\u2212/g, '-');
}
export function hasDuplicateOptions(options) {
  return Array.isArray(options) && options.length === 4 && options.every(o => typeof o === 'string' && o.trim()) && new Set(options.map(normalizeOption)).size !== 4;
}
