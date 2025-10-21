import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  SafeAreaView,
} from "react-native";
import { Text, FAB, Chip, ProgressBar } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../hooks/useAuth";
import { useDashboard } from "../../hooks/useDashboard";
import { ChitCard } from "../../components/cards/ChitCard";
import { EmptyState } from "../../components/common/EmptyState";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";
import {
  GlassCard,
  GlassButton,
  SimpleGlassCard,
} from "../../components/glassmorphism";
import { COLORS } from "../../utils/constants";

export const DashboardScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const { dashboard, dashboardLoading, dashboardError, refetch } =
    useDashboard();

  const handleCreateChit = () => {
    (navigation as any).navigate("CreateChit");
  };

  const handleChitPress = (chitId: number) => {
    (navigation as any).navigate("ChitDetails", { chitId });
  };

  const onRefresh = () => {
    refetch();
  };

  if (dashboardLoading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner />
        <Text style={styles.loadingText}>Loading your dashboard...</Text>
      </View>
    );
  }

  if (dashboardError) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="alert-circle-outline"
          title="Error Loading Dashboard"
          description="There was a problem loading your dashboard. Please try again."
          actionText="Retry"
          onAction={refetch}
        />
      </View>
    );
  }

  const totalChits = dashboard?.total_chits || 0;
  const activeChits =
    dashboard?.chits?.filter((chit) => chit.current_month !== null)?.length ||
    0;
  const pendingPayments =
    dashboard?.chits?.reduce(
      (sum, chit) => sum + chit.pending_payments_count,
      0
    ) || 0;

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, "#F1F5F9"]}
        style={StyleSheet.absoluteFillObject}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={dashboardLoading} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Header */}
        <SimpleGlassCard style={styles.welcomeCard} variant="light">
          <View style={styles.welcomeContent}>
            <View style={styles.welcomeTextContainer}>
              <Text variant="headlineMedium" style={styles.welcomeText}>
                👋 Welcome back!
              </Text>
              <Text variant="titleMedium" style={styles.userName}>
                {user?.name || "User"}
              </Text>
            </View>
            <View style={styles.welcomeIcon}>
              <Ionicons name="sparkles" size={32} color={COLORS.primary} />
            </View>
          </View>
        </SimpleGlassCard>

        {/* Quick Stats */}
        <SimpleGlassCard style={styles.statsCard} variant="light">
          <View style={styles.statsHeader}>
            <Text variant="titleLarge" style={styles.statsTitle}>
              📊 Quick Stats
            </Text>
            <Ionicons name="analytics" size={24} color={COLORS.primary} />
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: `${COLORS.primary}20` },
                ]}
              >
                <Ionicons name="wallet" size={20} color={COLORS.primary} />
              </View>
              <Text variant="headlineLarge" style={styles.statNumber}>
                {totalChits}
              </Text>
              <Text variant="bodyMedium" style={styles.statLabel}>
                Total Chits
              </Text>
            </View>
            <View style={styles.statItem}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: `${COLORS.success}20` },
                ]}
              >
                <Ionicons name="trending-up" size={20} color={COLORS.success} />
              </View>
              <Text variant="headlineLarge" style={styles.statNumber}>
                {activeChits}
              </Text>
              <Text variant="bodyMedium" style={styles.statLabel}>
                Active Month
              </Text>
            </View>
            <View style={styles.statItem}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: `${COLORS.warning}20` },
                ]}
              >
                <Ionicons name="time" size={20} color={COLORS.warning} />
              </View>
              <Text variant="headlineLarge" style={styles.statNumber}>
                ₹{pendingPayments}
              </Text>
              <Text variant="bodyMedium" style={styles.statLabel}>
                Pending Pay
              </Text>
            </View>
          </View>
        </SimpleGlassCard>

        {/* My Chits Section */}
        <View style={styles.sectionHeader}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            💰 My Chits
          </Text>
          <GlassButton
            title="View All"
            onPress={() => {}}
            variant="glass"
            size="small"
          />
        </View>

        {dashboard?.chits && dashboard.chits.length > 0 ? (
          dashboard.chits.map((chit) => (
            <ChitCard
              key={chit.chit_id}
              chit={chit}
              onPress={() => handleChitPress(chit.chit_id)}
            />
          ))
        ) : (
          <SimpleGlassCard style={styles.emptyStateCard} variant="light">
            <EmptyState
              icon="people-outline"
              title="No Chits Yet"
              description="You haven't created any chits yet. Create your first chit to get started!"
              actionText="Create Chit"
              onAction={handleCreateChit}
            />
          </SimpleGlassCard>
        )}
      </ScrollView>

      <GlassButton
        title="Create Chit"
        onPress={handleCreateChit}
        variant="primary"
        size="large"
        style={styles.fab}
        icon={<Ionicons name="add" size={20} color={COLORS.textLight} />}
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
    padding: 20,
    paddingBottom: 120,
  },
  welcomeCard: {
    marginBottom: 24,
  },
  welcomeContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  welcomeTextContainer: {
    flex: 1,
  },
  welcomeText: {
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 4,
  },
  userName: {
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
  welcomeIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: `${COLORS.primary}20`,
    justifyContent: "center",
    alignItems: "center",
  },
  statsCard: {
    marginBottom: 24,
  },
  statsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  statsTitle: {
    fontWeight: "700",
    color: COLORS.text,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  statNumber: {
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLabel: {
    color: COLORS.textSecondary,
    textAlign: "center",
    fontWeight: "500",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: "700",
    color: COLORS.text,
  },
  emptyStateCard: {
    marginTop: 20,
  },
  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    left: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
});
