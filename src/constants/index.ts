export const COLORS = {
  primary: '#4CAF50',
  secondary: '#2196F3',
  accent: '#ff6b6b',
  background: '#f5f5f5',
  surface: 'white',
  text: {
    primary: '#000',
    secondary: '#666',
  },
  success: '#4CAF50',
  error: '#f44336',
  warning: '#ff9800',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
} as const;

export const BLUETOOTH = {
  SCAN_DURATION: 10000,
  DEFAULT_RSSI: -100,
} as const;

export const STORAGE_KEYS = {
  BOOKMARKED_PLACES: 'bookmarkedPlaces',
  BOOKMARKED_DEVICES: 'bookmarkedDevices',
  APP_SETTINGS: 'appSettings',
} as const;
