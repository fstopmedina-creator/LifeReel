// LifeReel Theme - Warm cinematic Moleskine-inspired

export const colors = {
  // Core colors
  background: '#1A1F36',      // deep navy
  surface: '#1E2233',         // card background
  primary: '#D4915E',         // warm amber
  primaryLight: '#E8A855',    // gold accent

  // Text colors
  text: '#EAEAEA',            // primary text
  textSecondary: '#B0B8C8',   // muted text
  textMuted: '#7A8498',       // very muted

  // Accent colors
  cream: '#F5F0EB',           // light mode accent
  teal: '#2E8B7A',            // positive/success
  error: '#C05050',           // error/delete

  // Border
  border: '#2A3045',

  // Recording
  recordingRed: '#E53935',
  recordingRedDark: '#B71C1C',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const fontSize = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 20,
  xxxl: 24,
  title: 28,
  hero: 32,
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
};

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 8,
  },
};

export default {
  colors,
  spacing,
  fontSize,
  fontWeight,
  borderRadius,
  shadows,
};
