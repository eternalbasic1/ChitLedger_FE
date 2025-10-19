import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Card, Text, ProgressBar, Chip } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { Chit } from "../../types/api";
import {
  formatCurrency,
  formatDate,
  calculateProgress,
} from "../../utils/formatting";
import { SPACING, COLORS } from "../../utils/constants";

interface ChitCardProps {
  chit: Chit;
  onPress: () => void;
}

export const ChitCard: React.FC<ChitCardProps> = ({ chit, onPress }) => {
  const currentMonth = chit.current_month || 1;
  const progress = calculateProgress(currentMonth, chit.duration_months);
  const status = chit.status || "active";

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
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Card style={styles.card} mode="outlined">
        <LinearGradient
          colors={[COLORS.primary, COLORS.primaryLight]}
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
              textStyle={{ color: getStatusColor(status), fontSize: 12 }}
              style={[
                styles.statusChip,
                { backgroundColor: `${getStatusColor(status)}20` },
              ]}
            >
              {status.toUpperCase()}
            </Chip>
          </View>
        </LinearGradient>

        <Card.Content style={styles.content}>
          <View style={styles.row}>
            <View style={styles.infoItem}>
              <Ionicons
                name="wallet-outline"
                size={20}
                color={COLORS.primary}
              />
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
              <Ionicons
                name="people-outline"
                size={20}
                color={COLORS.primary}
              />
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
            <ProgressBar
              progress={Number(progress) / 100}
              color={COLORS.primary}
              style={styles.progressBar}
            />
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  gradientHeader: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: SPACING.md,
  },
  headerContent: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  title: {
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 4,
  },
  subtitle: {
    color: "#FFFFFF",
    opacity: 0.9,
  },
  statusChip: {
    height: 28,
    borderRadius: 14,
  },
  content: {
    paddingTop: SPACING.md,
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
  infoText: {
    marginLeft: SPACING.sm,
  },
  label: {
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  value: {
    color: COLORS.text,
    fontWeight: "600",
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
    fontWeight: "500",
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
  },
});
