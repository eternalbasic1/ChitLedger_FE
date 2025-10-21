import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text, ProgressBar, Chip } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Chit } from "../../types/api";
import {
  formatCurrency,
  formatDate,
  calculateProgress,
} from "../../utils/formatting";
import { SPACING, COLORS } from "../../utils/constants";
import { GlassCard, SimpleGlassCard } from "../glassmorphism";

interface ChitCardProps {
  chit: Chit;
  onPress: () => void;
}

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

export const ChitCard: React.FC<ChitCardProps> = ({ chit, onPress }) => {
  const currentMonth = chit.current_month || 1;
  const progress = calculateProgress(currentMonth, chit.duration_months);
  const status = chit.status || "active";

  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
    opacity.value = withTiming(0.9, { duration: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
    opacity.value = withTiming(1, { duration: 150 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return COLORS.success;
      case "completed":
        return COLORS.primary;
      case "cancelled":
        return COLORS.error;
      default:
        return COLORS.textSecondary;
    }
  };

  return (
    <AnimatedTouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.8}
      style={animatedStyle}
    >
      <SimpleGlassCard style={styles.card} variant="light" shadow={true}>
        <LinearGradient
          colors={COLORS.gradientPrimary}
          style={styles.gradientHeader}
        >
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <Text variant="headlineSmall" style={styles.title}>
                {chit.title}
              </Text>
              <Text variant="bodySmall" style={styles.subtitle}>
                Started: {formatDate(chit.start_date)}
              </Text>
            </View>
            <Chip
              mode="outlined"
              textStyle={{
                color: getStatusColor(status),
                fontSize: 12,
                fontWeight: "600",
              }}
              style={[
                styles.statusChip,
                { backgroundColor: `${getStatusColor(status)}20` },
              ]}
            >
              {status.toUpperCase()}
            </Chip>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.row}>
            <View style={styles.infoItem}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name="wallet-outline"
                  size={20}
                  color={COLORS.primary}
                />
              </View>
              <View style={styles.infoText}>
                <Text variant="bodySmall" style={styles.label}>
                  Total Amount
                </Text>
                <Text variant="titleMedium" style={styles.value}>
                  {formatCurrency(chit.total_amount)}
                </Text>
              </View>
            </View>

            <View style={styles.infoItem}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name="people-outline"
                  size={20}
                  color={COLORS.primary}
                />
              </View>
              <View style={styles.infoText}>
                <Text variant="bodySmall" style={styles.label}>
                  Total Slots
                </Text>
                <Text variant="titleMedium" style={styles.value}>
                  {chit.total_slots}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text variant="bodySmall" style={styles.label}>
                Progress
              </Text>
              <Text variant="bodySmall" style={styles.progressText}>
                Month {currentMonth} of {chit.duration_months}
              </Text>
            </View>
            <View style={styles.progressContainer}>
              <ProgressBar
                progress={Number(progress) / 100}
                color={COLORS.primary}
                style={styles.progressBar}
              />
            </View>
          </View>
        </View>
      </SimpleGlassCard>
    </AnimatedTouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
    borderRadius: 24,
    overflow: "hidden",
  },
  gradientHeader: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  headerContent: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  title: {
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 4,
    fontSize: 18,
  },
  subtitle: {
    color: "#FFFFFF",
    opacity: 0.9,
    fontSize: 12,
  },
  statusChip: {
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  content: {
    padding: SPACING.md,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.md,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(99, 102, 241, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.sm,
  },
  infoText: {
    flex: 1,
  },
  label: {
    color: COLORS.textSecondary,
    marginBottom: 2,
    fontSize: 12,
    fontWeight: "500",
  },
  value: {
    color: COLORS.text,
    fontWeight: "700",
    fontSize: 16,
  },
  progressSection: {
    marginTop: SPACING.sm,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  progressText: {
    color: COLORS.textSecondary,
    fontWeight: "600",
    fontSize: 12,
  },
  progressContainer: {
    backgroundColor: "rgba(99, 102, 241, 0.1)",
    borderRadius: 8,
    padding: 4,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "transparent",
  },
});
