import React from "react";
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { COLORS } from "../../utils/constants";

interface GlassButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  variant?: "primary" | "secondary" | "glass";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
}

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

export const GlassButton: React.FC<GlassButtonProps> = ({
  title,
  onPress,
  style,
  variant = "primary",
  size = "medium",
  disabled = false,
  loading = false,
  icon,
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
    opacity.value = withTiming(0.8, { duration: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
    opacity.value = withTiming(1, { duration: 150 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return { paddingHorizontal: 16, paddingVertical: 8, fontSize: 14 };
      case "large":
        return { paddingHorizontal: 32, paddingVertical: 16, fontSize: 18 };
      default:
        return { paddingHorizontal: 24, paddingVertical: 12, fontSize: 16 };
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return {
          gradient: COLORS.gradientPrimary,
          textColor: COLORS.textLight,
        };
      case "secondary":
        return {
          gradient: COLORS.gradientSecondary,
          textColor: COLORS.textLight,
        };
      case "glass":
        return {
          gradient: COLORS.gradientGlass,
          textColor: COLORS.text,
        };
      default:
        return {
          gradient: COLORS.gradientPrimary,
          textColor: COLORS.textLight,
        };
    }
  };

  const sizeStyles = getSizeStyles();
  const variantStyles = getVariantStyles();

  return (
    <AnimatedTouchableOpacity
      style={[animatedStyle, style]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      <View
        style={[styles.container, { borderRadius: sizeStyles.paddingVertical }]}
      >
        <BlurView
          intensity={variant === "glass" ? 20 : 0}
          tint="light"
          style={StyleSheet.absoluteFillObject}
        />
        <LinearGradient
          colors={
            variant === "glass" ? COLORS.gradientGlass : variantStyles.gradient
          }
          style={[
            styles.gradient,
            {
              borderRadius: sizeStyles.paddingVertical,
              paddingHorizontal: sizeStyles.paddingHorizontal,
              paddingVertical: sizeStyles.paddingVertical,
            },
          ]}
        >
          <View style={styles.content}>
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <Text
              style={[
                styles.text,
                {
                  color: variantStyles.textColor,
                  fontSize: sizeStyles.fontSize,
                },
              ]}
            >
              {loading ? "Loading..." : title}
            </Text>
          </View>
        </LinearGradient>
      </View>
    </AnimatedTouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  gradient: {
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    marginRight: 8,
  },
  text: {
    fontWeight: "600",
    textAlign: "center",
  },
});
