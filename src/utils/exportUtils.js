export function generateCSS(tokens) {
  const { colors, typography, spacing, radius, shadows } = tokens;
  const lines = [':root {'];
  
  // Colors
  Object.entries(colors).forEach(([key, value]) => {
    lines.push(`  --color-${key}: ${value};`);
  });
  
  // Typography
  lines.push(`  --font-heading: '${typography.headingFont}', sans-serif;`);
  lines.push(`  --font-body: '${typography.bodyFont}', sans-serif;`);
  lines.push(`  --font-size-base: ${typography.baseSize}px;`);
  lines.push(`  --font-scale: ${typography.scale};`);
  lines.push(`  --line-height: ${typography.lineHeight};`);
  lines.push(`  --letter-spacing: ${typography.letterSpacing}em;`);
  lines.push(`  --font-weight-heading: ${typography.weights.heading};`);
  lines.push(`  --font-weight-body: ${typography.weights.body};`);
  
  // Spacing
  spacing.scale.forEach((value, index) => {
    lines.push(`  --space-${index + 1}: ${value}px;`);
  });
  
  // Radius
  Object.entries(radius).forEach(([key, value]) => {
    lines.push(`  --radius-${key}: ${value}px;`);
  });
  
  // Shadows
  Object.entries(shadows).forEach(([key, value]) => {
    lines.push(`  --shadow-${key}: ${value};`);
  });
  
  lines.push('}');
  return lines.join('\n');
}

export function generateTailwindConfig(tokens) {
  const { colors, typography, spacing, radius, shadows } = tokens;
  
  const config = {
    theme: {
      extend: {
        colors: {},
        fontFamily: {
          heading: [`'${typography.headingFont}'`, 'sans-serif'],
          body: [`'${typography.bodyFont}'`, 'sans-serif']
        },
        fontSize: {
          base: `${typography.baseSize}px`
        },
        spacing: {},
        borderRadius: {},
        boxShadow: {}
      }
    }
  };
  
  Object.entries(colors).forEach(([key, value]) => {
    const name = key.replace(/([A-Z])/g, '-$1').toLowerCase();
    config.theme.extend.colors[name] = value;
  });
  
  spacing.scale.forEach((value, index) => {
    config.theme.extend.spacing[`space-${index + 1}`] = `${value}px`;
  });
  
  Object.entries(radius).forEach(([key, value]) => {
    config.theme.extend.borderRadius[key] = `${value}px`;
  });
  
  Object.entries(shadows).forEach(([key, value]) => {
    config.theme.extend.boxShadow[key] = value;
  });
  
  return JSON.stringify(config, null, 2);
}

export function generateJSON(tokens) {
  return JSON.stringify(tokens, null, 2);
}

export function generateSCSS(tokens) {
  const { colors, typography, spacing, radius, shadows } = tokens;
  const lines = [];
  
  Object.entries(colors).forEach(([key, value]) => {
    lines.push(`$color-${key}: ${value};`);
  });
  
  lines.push(`$font-heading: '${typography.headingFont}', sans-serif;`);
  lines.push(`$font-body: '${typography.bodyFont}', sans-serif;`);
  lines.push(`$font-size-base: ${typography.baseSize}px;`);
  lines.push(`$font-scale: ${typography.scale};`);
  lines.push(`$line-height: ${typography.lineHeight};`);
  lines.push(`$letter-spacing: ${typography.letterSpacing}em;`);
  
  spacing.scale.forEach((value, index) => {
    lines.push(`$space-${index + 1}: ${value}px;`);
  });
  
  Object.entries(radius).forEach(([key, value]) => {
    lines.push(`$radius-${key}: ${value}px;`);
  });
  
  Object.entries(shadows).forEach(([key, value]) => {
    lines.push(`$shadow-${key}: ${value};`);
  });
  
  return lines.join('\n');
}

export function downloadFile(content, filename, mimeType = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}