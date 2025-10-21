import React from "react";
import { View, StyleSheet } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { SPACING, COLORS } from "../../utils/constants";
import { GlassCard, SimpleGlassCard } from "../glassmorphism";

interface LoadingSpinnerProps {
  message?: string;
  size?: "small" | "large";
  color?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = "Loading...",
  size = "large",
  color = COLORS.primary,
}) => {
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);

  React.useEffect(() => {
    // Scale animation
    scale.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 600 }),
        withTiming(1, { duration: 600 })
      ),
      -1,
      false
    );

    // Rotation animation
    rotation.value = withRepeat(withTiming(360, { duration: 2000 }), -1, false);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { rotate: `${rotation.value}deg` }],
  }));

  return (
    <View style={styles.container}>
      <SimpleGlassCard style={styles.spinnerCard} variant="light">
        <View style={styles.spinnerContainer}>
          <Animated.View style={[styles.spinner, animatedStyle]}>
            <LinearGradient
              colors={COLORS.gradientPrimary}
              style={styles.gradientSpinner}
            />
          </Animated.View>
          <ActivityIndicator size={size} color={color} />
          {message && <Text style={styles.message}>{message}</Text>}
        </View>
      </SimpleGlassCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xl,
  },
  spinnerCard: {
    padding: 40,
    alignItems: "center",
  },
  spinnerContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  spinner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 20,
  },
  gradientSpinner: {
    width: "100%",
    height: "100%",
    borderRadius: 30,
  },
  message: {
    marginTop: SPACING.md,
    textAlign: "center",
    opacity: 0.7,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
});
