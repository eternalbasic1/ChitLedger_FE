import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Text, Card, FAB } from "react-native-paper";
import { EmptyState } from "../../components/common/EmptyState";
import { COLORS, SPACING } from "../../utils/constants";

export const PaymentsScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text variant="headlineMedium" style={styles.title}>
            Payments
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            Track your payment history
          </Text>
        </View>

        <EmptyState
          icon="card-outline"
          title="No Payments Yet"
          description="Your payment history will appear here once you start making payments"
          actionText="View Chits"
          onAction={() => {}}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  header: {
    marginBottom: SPACING.xl,
  },
  title: {
    color: COLORS.text,
    fontWeight: "bold",
    marginBottom: SPACING.sm,
  },
  subtitle: {
    color: COLORS.textSecondary,
  },
});
