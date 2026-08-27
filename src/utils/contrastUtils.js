import { getContrastRatio, getWCAGCompliance, suggestAccessibleColor } from './colorUtils';

export function checkContrast(bg, text) {
  const ratio = getContrastRatio(bg, text);
  const aaNormal = getWCAGCompliance(ratio, 'AA', false);
  const aaLarge = getWCAGCompliance(ratio, 'AA', true);
  const aaaNormal = getWCAGCompliance(ratio, 'AAA', false);
  const aaaLarge = getWCAGCompliance(ratio, 'AAA', true);
  
  return {
    ratio: ratio.toFixed(2),
    aaNormal,
    aaLarge,
    aaaNormal,
    aaaLarge,
    suggestion: aaNormal ? null : suggestAccessibleColor(bg, text, 4.5)
  };
}