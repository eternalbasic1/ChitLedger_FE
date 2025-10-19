import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  SafeAreaView,
} from "react-native";
import { Text, FAB, ActivityIndicator } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { EmptyState } from "../../components/common/EmptyState";
import { ChitCard } from "../../components/cards/ChitCard";
import { useChits } from "../../hooks/useChits";
import { COLORS, SPACING } from "../../utils/constants";

export const ChitsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { chits, chitsLoading, chitsError, refetch } = useChits();

  const handleChitPress = (chitId: number) => {
    (navigation as any).navigate("ChitDetails", { chitId });
  };

  const handleCreateChit = () => {
    (navigation as any).navigate("CreateChit");
  };

  if (chitsLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading your chits...</Text>
      </View>
    );
  }

  if (chitsError) {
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
            icon="alert-circle-outline"
            title="Error Loading Chits"
            description="There was an error loading your chits. Please try again."
            actionText="Retry"
            onAction={() => refetch()}
          />
        </ScrollView>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={chitsLoading}
            onRefresh={refetch}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      >
        <View style={styles.header}>
          <Text variant="headlineMedium" style={styles.title}>
            My Chits
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            Manage your chit fund groups
          </Text>
        </View>

        {chits.length === 0 ? (
          <EmptyState
            icon="people-outline"
            title="No Chits Yet"
            description="Create your first chit fund group to get started"
            actionText="Create Chit"
            onAction={handleCreateChit}
          />
        ) : (
          <View style={styles.chitsList}>
            {chits.map((chit) => (
              <ChitCard
                key={chit.chit_id}
                chit={chit}
                onPress={() => handleChitPress(chit.chit_id)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={handleCreateChit}
        label="New Chit"
      />
    </SafeAreaView>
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: SPACING.md,
    color: COLORS.textSecondary,
  },
  chitsList: {
    flex: 1,
  },
  fab: {
    position: "absolute",
    margin: SPACING.lg,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.primary,
  },
});
