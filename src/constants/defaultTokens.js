export const defaultDesignTokens = {
  colors: {
    primary: '#7C3AED',
    secondary: '#6D28D9',
    accent: '#F59E0B',
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#111827',
    mutedText: '#6B7280',
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6'
  },
  typography: {
    headingFont: 'Space Grotesk',
    bodyFont: 'Inter',
    baseSize: 16,
    scale: 1.25,
    lineHeight: 1.6,
    letterSpacing: 0,
    weights: {
      heading: 700,
      body: 400
    }
  },
  spacing: {
    base: 4,
    scale: [0, 4, 8, 12, 16, 24, 32, 48, 64]
  },
  radius: {
    none: 0,
    small: 4,
    medium: 8,
    large: 12,
    full: 9999
  },
  shadows: {
    none: 'none',
    soft: '0 2px 8px rgba(0,0,0,0.08)',
    medium: '0 4px 16px rgba(0,0,0,0.12)',
    strong: '0 8px 32px rgba(0,0,0,0.18)'
  }
};