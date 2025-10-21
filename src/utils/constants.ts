export const COLORS = {
  // Modern Glassmorphism Color Palette
  primary: "#6366F1", // Indigo
  primaryLight: "#8B5CF6", // Violet
  primaryDark: "#4F46E5", // Deep Indigo
  secondary: "#F59E0B", // Amber
  accent: "#EC4899", // Pink
  success: "#10B981", // Emerald
  warning: "#F59E0B", // Amber
  error: "#EF4444", // Red
  info: "#3B82F6", // Blue

  // Glassmorphism Backgrounds
  background: "#F8FAFC", // Light Gray
  backgroundDark: "#0F172A", // Dark Slate
  surface: "rgba(255, 255, 255, 0.25)", // Glass White
  surfaceDark: "rgba(15, 23, 42, 0.8)", // Glass Dark

  // Text Colors
  text: "#1E293B", // Dark Slate
  textSecondary: "#64748B", // Slate
  textLight: "#F1F5F9", // Light Slate

  // Glass Effects
  glassBorder: "rgba(255, 255, 255, 0.18)",
  glassBorderDark: "rgba(255, 255, 255, 0.1)",
  glassShadow: "rgba(0, 0, 0, 0.1)",
  glassShadowDark: "rgba(0, 0, 0, 0.3)",

  // Gradients
  gradientPrimary: ["#6366F1", "#8B5CF6", "#EC4899"],
  gradientSecondary: ["#10B981", "#3B82F6", "#8B5CF6"],
  gradientGlass: ["rgba(255, 255, 255, 0.4)", "rgba(255, 255, 255, 0.1)"],
  gradientGlassDark: ["rgba(255, 255, 255, 0.1)", "rgba(255, 255, 255, 0.05)"],

  // Legacy colors for compatibility
  border: "#E2E8F0",
  disabled: "#94A3B8",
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
  // For React Native, use your computer's IP address instead of localhost
  BASE_URL: "http://192.168.1.8:8000/", // Your backend URL
  TIMEOUT: 10000,
};

export const PAYMENT_STATUSES = {
  paid: { color: COLORS.success, label: "Paid" },
  pending: { color: COLORS.warning, label: "Pending" },
  late: { color: COLORS.error, label: "Late" },
} as const;

export const PHONE_NUMBER_REGEX = /^[6-9]\d{9}$/;
