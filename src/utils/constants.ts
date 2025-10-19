export const COLORS = {
  primary: "#2E7D32",
  primaryLight: "#4CAF50",
  primaryDark: "#1B5E20",
  secondary: "#FFC107",
  success: "#4CAF50",
  warning: "#FF9800",
  error: "#F44336",
  info: "#2196F3",
  background: "#FAFAFA",
  surface: "#FFFFFF",
  text: "#212121",
  textSecondary: "#757575",
  border: "#E0E0E0",
  disabled: "#BDBDBD",
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
};

export const API_CONFIG = {
  BASE_URL: "http://192.168.1.100:8000/api/", // Change to your backend IP
  TIMEOUT: 10000,
};

export const PAYMENT_STATUSES = {
  paid: { color: COLORS.success, label: "Paid" },
  pending: { color: COLORS.warning, label: "Pending" },
  late: { color: COLORS.error, label: "Late" },
} as const;

export const PHONE_NUMBER_REGEX = /^[6-9]\d{9}$/;
