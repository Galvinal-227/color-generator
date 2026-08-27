// Color conversion utilities

export function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

export function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => {
    const hex = Math.round(x).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
}

export function hexToHsl(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: h = 0;
    }
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

export function hslToHex(h, s, l) {
  h /= 360;
  s /= 100;
  l /= 100;
  let r, g, b;
  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return rgbToHex(r * 255, g * 255, b * 255);
}

export function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: h = 0;
    }
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

export function generatePalette(baseColor, mode = 'analogous') {
  const hsl = hexToHsl(baseColor);
  if (!hsl) return null;

  const { h, s, l } = hsl;
  const shift = (degrees) => (h + degrees + 360) % 360;

  let secondary, accent, background, surface, text, muted, border;

  switch (mode) {
    // =====================
    // MONOCHROMATIC
    // =====================
    case 'monochromatic':
      secondary = hslToHex(h, Math.min(s, 65), Math.min(l + 15, 90));
      accent = hslToHex(h, Math.min(s, 85), Math.min(l + 25, 80));
      background = hslToHex(h, Math.min(s * 0.3, 25), 97);
      surface = '#FFFFFF';
      text = hslToHex(h, Math.min(s * 0.4, 35), Math.max(l - 35, 8));
      muted = hslToHex(h, Math.min(s * 0.2, 18), 45);
      border = hslToHex(h, Math.min(s * 0.25, 20), 90);
      break;

    // =====================
    // COMPLEMENTARY
    // =====================
    case 'complementary':
      secondary = hslToHex(shift(180), Math.min(s, 75), Math.min(l + 10, 82));
      accent = hslToHex(shift(180), Math.max(s, 80), 55);
      background = '#FFFFFF';
      surface = hslToHex(shift(180), Math.min(s * 0.2, 15), 97);
      text = hslToHex(shift(180), Math.min(s * 0.4, 35), 15);
      muted = hslToHex(shift(180), Math.min(s * 0.25, 20), 45);
      border = hslToHex(shift(180), Math.min(s * 0.2, 12), 88);
      break;

    // =====================
    // ANALOGOUS
    // =====================
    case 'analogous':
      secondary = hslToHex(shift(35), Math.min(s, 70), Math.min(l + 8, 85));
      accent = hslToHex(shift(70), Math.max(s, 85), 55);
      background = hslToHex(h, Math.min(s * 0.2, 20), 97);
      surface = '#FFFFFF';
      text = hslToHex(h, Math.min(s * 0.5, 40), 12);
      muted = hslToHex(h, Math.min(s * 0.3, 20), 40);
      border = hslToHex(h, Math.min(s * 0.25, 18), 88);
      break;

    // =====================
    // ANALOGOUS SOFT
    // =====================
    case 'analogous-soft':
      secondary = hslToHex(shift(25), Math.min(s, 50), 85);
      accent = hslToHex(shift(55), Math.min(s, 75), 70);
      background = hslToHex(h, 15, 97);
      surface = '#FFFFFF';
      text = hslToHex(h, 35, 18);
      muted = hslToHex(h, 20, 45);
      border = hslToHex(h, 18, 90);
      break;

    // =====================
    // SPLIT COMPLEMENTARY
    // =====================
    case 'split-complementary':
      secondary = hslToHex(shift(160), Math.min(s, 70), Math.min(l + 10, 80));
      accent = hslToHex(shift(200), Math.max(s, 85), 55);
      background = '#FFFFFF';
      surface = hslToHex(shift(160), 12, 97);
      text = hslToHex(shift(200), 40, 12);
      muted = hslToHex(shift(180), 20, 42);
      border = hslToHex(shift(160), 15, 88);
      break;

    // =====================
    // DOUBLE SPLIT
    // =====================
    case 'double-split':
      secondary = hslToHex(shift(130), Math.min(s, 65), 82);
      accent = hslToHex(shift(230), Math.max(s, 80), 58);
      background = hslToHex(h, 15, 96);
      surface = '#FFFFFF';
      text = hslToHex(h, 40, 14);
      muted = hslToHex(h, 22, 45);
      border = hslToHex(h, 18, 89);
      break;

    // =====================
    // TRIADIC
    // =====================
    case 'triadic':
      secondary = hslToHex(shift(120), Math.min(s, 70), 82);
      accent = hslToHex(shift(240), Math.max(s, 85), 55);
      background = '#FFFFFF';
      surface = hslToHex(h, 10, 97);
      text = hslToHex(h, 45, 12);
      muted = hslToHex(h, 25, 40);
      border = hslToHex(h, 15, 88);
      break;

    // =====================
    // RECTANGLE (TETRADIC)
    // =====================
    case 'rectangle':
      secondary = hslToHex(shift(100), Math.min(s, 70), 80);
      accent = hslToHex(shift(180), Math.max(s, 82), 58);
      background = hslToHex(h, 12, 97);
      surface = '#FFFFFF';
      text = hslToHex(h, 42, 12);
      muted = hslToHex(h, 22, 42);
      border = hslToHex(h, 16, 88);
      break;

    // =====================
    // SQUARE
    // =====================
    case 'square':
      secondary = hslToHex(shift(90), Math.min(s, 65), 80);
      accent = hslToHex(shift(270), Math.max(s, 80), 55);
      background = hslToHex(h, 10, 97);
      surface = '#FFFFFF';
      text = hslToHex(h, 40, 12);
      muted = hslToHex(h, 22, 42);
      border = hslToHex(h, 15, 88);
      break;

    // =====================
    // CUSTOM VIBRANT
    // =====================
    case 'custom-vibrant':
      secondary = hslToHex(shift(45), 85, 65);
      accent = hslToHex(shift(130), 90, 55);
      background = hslToHex(h, 20, 96);
      surface = '#FFFFFF';
      text = hslToHex(h, 50, 10);
      muted = hslToHex(h, 25, 38);
      border = hslToHex(h, 18, 88);
      break;

    // =====================
    // DEFAULT (analogous)
    // =====================
    default:
      secondary = hslToHex(shift(35), Math.min(s, 70), Math.min(l + 8, 85));
      accent = hslToHex(shift(70), Math.max(s, 85), 55);
      background = hslToHex(h, Math.min(s * 0.2, 20), 97);
      surface = '#FFFFFF';
      text = hslToHex(h, Math.min(s * 0.5, 40), 12);
      muted = hslToHex(h, Math.min(s * 0.3, 20), 40);
      border = hslToHex(h, Math.min(s * 0.25, 18), 88);
  }

  return {
    primary: baseColor,
    secondary,
    accent,
    background,
    surface,
    text,
    mutedText: muted,
    border,
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6'
  };
}

export function getContrastRatio(hex1, hex2) {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  if (!rgb1 || !rgb2) return 0;
  
  const luminance = (rgb) => {
    const a = [rgb.r, rgb.g, rgb.b].map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  };
  
  const l1 = luminance(rgb1);
  const l2 = luminance(rgb2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function getWCAGCompliance(ratio, level = 'AA', largeText = false) {
  const threshold = largeText ? (level === 'AAA' ? 4.5 : 3) : (level === 'AAA' ? 7 : 4.5);
  return ratio >= threshold;
}

export function suggestAccessibleColor(bg, text, targetRatio = 4.5) {
  const bgRgb = hexToRgb(bg);
  if (!bgRgb) return text;
  
  const textRgb = hexToRgb(text);
  if (!textRgb) return text;
  
  const currentRatio = getContrastRatio(bg, text);
  if (currentRatio >= targetRatio) return text;
  
  // Try to darken or lighten the text color
  const bgLum = (hexToRgb(bg).r * 0.2126 + hexToRgb(bg).g * 0.7152 + hexToRgb(bg).b * 0.0722) / 255;
  
  for (let i = 0; i < 20; i++) {
    const adjusted = bgLum > 0.5 ? 
      hslToHex(hexToHsl(text).h, hexToHsl(text).s, Math.max(hexToHsl(text).l - i * 2, 0)) :
      hslToHex(hexToHsl(text).h, hexToHsl(text).s, Math.min(hexToHsl(text).l + i * 2, 100));
    if (getContrastRatio(bg, adjusted) >= targetRatio) return adjusted;
  }
  return text;
}

export function hexToOklch(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  // Simplified OKLCH conversion (approximate)
  const r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255;
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
  const l_ = Math.cbrt(l), m_ = Math.cbrt(m), s_ = Math.cbrt(s);
  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
  const C = Math.sqrt(a * a + b_ * b_);
  const H = Math.atan2(b_, a) * 180 / Math.PI;
  return { L: L * 100, C: C * 100, H: H < 0 ? H + 360 : H };
}