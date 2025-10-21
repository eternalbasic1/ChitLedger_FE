import React from "react";
import { StyleSheet } from "react-native";
import { Chip } from "react-native-paper";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { getPaymentStatusColor } from "../../utils/formatting";
import { PaymentStatus } from "../../types/api";
import { COLORS } from "../../utils/constants";

interface StatusBadgeProps {
  status: PaymentStatus;
  size?: "small" | "medium" | "large";
  variant?: "default" | "glass" | "gradient";
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = "medium",
  variant = "default",
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const handlePress = () => {
    scale.value = withSpring(0.95);
    opacity.value = withTiming(0.8, { duration: 100 });
    setTimeout(() => {
      scale.value = withSpring(1);
      opacity.value = withTiming(1, { duration: 100 });
    }, 100);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const getStatusLabel = (status: PaymentStatus): string => {
    switch (status) {
      case "paid":
        return "Paid";
      case "pending":
        return "Pending";
      case "late":
        return "Late";
      default:
        return status;
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return { height: 24, fontSize: 10 };
      case "large":
        return { height: 36, fontSize: 14 };
      default:
        return { height: 28, fontSize: 12 };
    }
  };

  const sizeStyles = getSizeStyles();
  const statusColor = getPaymentStatusColor(status);

  if (variant === "glass") {
    return (
      <Animated.View style={animatedStyle}>
        <LinearGradient
          colors={[statusColor, `${statusColor}80`]}
          style={[
            styles.gradientChip,
            { height: sizeStyles.height, borderRadius: sizeStyles.height / 2 },
          ]}
        >
          <Chip
            mode="flat"
            textStyle={{
              color: "#FFFFFF",
              fontSize: sizeStyles.fontSize,
              fontWeight: "700",
            }}
            style={[
              styles.chip,
              {
                height: sizeStyles.height,
                borderRadius: sizeStyles.height / 2,
              },
            ]}
            onPress={handlePress}
          >
            {getStatusLabel(status)}
          </Chip>
        </LinearGradient>
      </Animated.View>
    );
  }

  if (variant === "gradient") {
    return (
      <Animated.View style={animatedStyle}>
        <LinearGradient
          colors={[statusColor, `${statusColor}60`]}
          style={[
            styles.gradientChip,
            { height: sizeStyles.height, borderRadius: sizeStyles.height / 2 },
          ]}
        >
          <Chip
            mode="flat"
            textStyle={{
              color: "#FFFFFF",
              fontSize: sizeStyles.fontSize,
              fontWeight: "700",
            }}
            style={[
              styles.chip,
              {
                height: sizeStyles.height,
                borderRadius: sizeStyles.height / 2,
                backgroundColor: "transparent",
              },
            ]}
            onPress={handlePress}
          >
            {getStatusLabel(status)}
          </Chip>
        </LinearGradient>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={animatedStyle}>
      <Chip
        mode="outlined"
        textStyle={[
          styles.chipText,
          { color: statusColor, fontSize: sizeStyles.fontSize },
        ]}
        style={[
          styles.chip,
          {
            backgroundColor: `${statusColor}15`,
            height: sizeStyles.height,
            borderRadius: sizeStyles.height / 2,
          },
        ]}
        onPress={handlePress}
      >
        {getStatusLabel(status)}
      </Chip>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  chip: {
    borderRadius: 16,
    height: 28,
  },
  gradientChip: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "700",
  },
});
