import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Text, Card, Button, FAB } from "react-native-paper";
import { EmptyState } from "../../components/common/EmptyState";
import { COLORS, SPACING } from "../../utils/constants";

export const ChitsScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text variant="headlineMedium" style={styles.title}>
            My Chits
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            Manage your chit fund groups
          </Text>
        </View>

        <EmptyState
          icon="people-outline"
          title="No Chits Yet"
          description="Create your first chit fund group to get started"
          actionText="Create Chit"
          onAction={() => {}}
        />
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
  title: {
    color: COLORS.text,
    fontWeight: "bold",
    marginBottom: SPACING.sm,
  },
  subtitle: {
    color: COLORS.textSecondary,
  },
  fab: {
    position: "absolute",
    margin: SPACING.lg,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.primary,
  },
});
