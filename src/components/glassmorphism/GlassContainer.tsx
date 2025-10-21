import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { COLORS } from "../../utils/constants";

interface GlassContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: "light" | "dark" | "gradient";
  intensity?: number;
  borderRadius?: number;
  padding?: number;
  margin?: number;
  shadow?: boolean;
  gradient?: string[];
}

export const GlassContainer: React.FC<GlassContainerProps> = ({
  children,
  style,
  variant = "light",
  intensity = 20,
  borderRadius = 20,
  padding = 20,
  margin = 0,
  shadow = true,
  gradient,
}) => {
  const isDark = variant === "dark";
  const isGradient = variant === "gradient";

  const containerStyle = {
    borderRadius,
    padding,
    margin,
    borderWidth: 1,
    borderColor: isDark ? COLORS.glassBorderDark : COLORS.glassBorder,
    backgroundColor: isDark ? COLORS.surfaceDark : COLORS.surface,
    ...(shadow && {
      shadowColor: isDark ? COLORS.glassShadowDark : COLORS.glassShadow,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.3,
      shadowRadius: 16,
      elevation: 8,
    }),
  };

  if (isGradient && gradient) {
    return (
      <View style={[containerStyle, style]}>
        <LinearGradient
          colors={gradient}
          style={StyleSheet.absoluteFillObject}
        />
        <BlurView
          intensity={intensity}
          tint={isDark ? "dark" : "light"}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.content}>{children}</View>
      </View>
    );
  }

  return (
    <View style={[containerStyle, style]}>
      <BlurView
        intensity={intensity}
        tint={isDark ? "dark" : "light"}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    zIndex: 1,
  },
});
