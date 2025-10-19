import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Text, Card, Button, FAB } from "react-native-paper";
import { useAuthContext } from "../../context/AuthContext";
import { COLORS, SPACING } from "../../utils/constants";

export const DashboardScreen: React.FC = () => {
  const { user, logout } = useAuthContext();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text variant="headlineMedium" style={styles.welcomeText}>
            Welcome back, {user?.name || "User"}!
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            Manage your chit funds efficiently
          </Text>
        </View>

        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text variant="titleLarge" style={styles.statNumber}>
                0
              </Text>
              <Text variant="bodyMedium" style={styles.statLabel}>
                Active Chits
              </Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content>
              <Text variant="titleLarge" style={styles.statNumber}>
                ₹0
              </Text>
              <Text variant="bodyMedium" style={styles.statLabel}>
                Total Value
              </Text>
            </Card.Content>
          </Card>
        </View>

        <View style={styles.actionsContainer}>
          <Button
            mode="contained"
            onPress={() => {}}
            style={styles.actionButton}
            contentStyle={styles.buttonContent}
          >
            Create New Chit
          </Button>

          <Button
            mode="outlined"
            onPress={() => {}}
            style={styles.actionButton}
            contentStyle={styles.buttonContent}
          >
            View All Chits
          </Button>
        </View>

        <Card style={styles.recentCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.cardTitle}>
              Recent Activity
            </Text>
            <Text variant="bodyMedium" style={styles.emptyText}>
              No recent activity to show
            </Text>
          </Card.Content>
        </Card>
      </ScrollView>

      <FAB icon="plus" style={styles.fab} onPress={() => {}} label="New Chit" />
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
  welcomeText: {
    color: COLORS.text,
    fontWeight: "bold",
    marginBottom: SPACING.sm,
  },
  subtitle: {
    color: COLORS.textSecondary,
  },
  statsContainer: {
    flexDirection: "row",
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  statCard: {
    flex: 1,
    elevation: 2,
  },
  statNumber: {
    color: COLORS.primary,
    fontWeight: "bold",
    textAlign: "center",
  },
  statLabel: {
    color: COLORS.textSecondary,
    textAlign: "center",
    marginTop: SPACING.xs,
  },
  actionsContainer: {
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  actionButton: {
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: SPACING.sm,
  },
  recentCard: {
    elevation: 2,
  },
  cardTitle: {
    color: COLORS.text,
    fontWeight: "bold",
    marginBottom: SPACING.md,
  },
  emptyText: {
    color: COLORS.textSecondary,
    textAlign: "center",
    fontStyle: "italic",
  },
  fab: {
    position: "absolute",
    margin: SPACING.lg,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.primary,
  },
});
