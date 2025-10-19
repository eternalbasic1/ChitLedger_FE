import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  SafeAreaView,
} from "react-native";
import { Text, Card, Button, FAB, Chip, ProgressBar } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../hooks/useAuth";
import { useDashboard } from "../../hooks/useDashboard";
import { ChitCard } from "../../components/cards/ChitCard";
import { EmptyState } from "../../components/common/EmptyState";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";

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
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={dashboardLoading} onRefresh={onRefresh} />
        }
      >
        <Text variant="headlineSmall" style={styles.welcomeText}>
          👋 Welcome back, {user?.name || "User"}!
        </Text>

        {/* Quick Stats */}
        <Card style={styles.statsCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.statsTitle}>
              📊 Quick Stats
            </Text>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text variant="headlineMedium" style={styles.statNumber}>
                  {totalChits}
                </Text>
                <Text variant="bodySmall" style={styles.statLabel}>
                  Total Chits
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text variant="headlineMedium" style={styles.statNumber}>
                  {activeChits}
                </Text>
                <Text variant="bodySmall" style={styles.statLabel}>
                  Active Month
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text variant="headlineMedium" style={styles.statNumber}>
                  ₹{pendingPayments}
                </Text>
                <Text variant="bodySmall" style={styles.statLabel}>
                  Pending Pay
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* My Chits Section */}
        <Text variant="titleMedium" style={styles.sectionTitle}>
          💰 My Chits
        </Text>

        {dashboard?.chits && dashboard.chits.length > 0 ? (
          dashboard.chits.map((chit) => (
            <Card
              key={chit.chit_id}
              style={styles.chitCard}
              onPress={() => handleChitPress(chit.chit_id)}
            >
              <Card.Content>
                <View style={styles.chitHeader}>
                  <Text variant="titleMedium" style={styles.chitTitle}>
                    {chit.title}
                  </Text>
                  <Text variant="bodyLarge" style={styles.chitArrow}>
                    {">"}
                  </Text>
                </View>

                <Text variant="bodyMedium" style={styles.chitAmount}>
                  ₹{parseFloat(chit.total_amount).toLocaleString()} •{" "}
                  {chit.duration_months} Months
                </Text>

                <View style={styles.chitDetails}>
                  <Text variant="bodySmall" style={styles.chitDetail}>
                    👥 {chit.total_members} Members
                  </Text>
                  <Text variant="bodySmall" style={styles.chitDetail}>
                    📅{" "}
                    {chit.current_month
                      ? `Started: ${new Date(
                          chit.start_date
                        ).toLocaleDateString()}`
                      : `Starts: ${new Date(
                          chit.start_date
                        ).toLocaleDateString()}`}
                  </Text>
                </View>

                {chit.current_month && (
                  <View style={styles.progressContainer}>
                    <View style={styles.progressInfo}>
                      <Text variant="bodySmall">
                        Month {chit.current_month} of {chit.duration_months}
                      </Text>
                      <Text variant="bodySmall">
                        {Math.round(
                          (chit.current_month / chit.duration_months) * 100
                        )}
                        %
                      </Text>
                    </View>
                    <ProgressBar
                      progress={chit.current_month / chit.duration_months}
                      style={styles.progressBar}
                    />
                  </View>
                )}

                {chit.pending_payments_count > 0 && (
                  <Chip
                    mode="outlined"
                    style={styles.pendingChip}
                    textStyle={styles.pendingChipText}
                  >
                    {chit.pending_payments_count} pending payments
                  </Chip>
                )}
              </Card.Content>
            </Card>
          ))
        ) : (
          <EmptyState
            icon="people-outline"
            title="No Chits Yet"
            description="You haven't created any chits yet. Create your first chit to get started!"
            actionText="Create Chit"
            onAction={handleCreateChit}
          />
        )}
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={handleCreateChit}
        label="Create Chit"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  welcomeText: {
    marginBottom: 24,
    fontWeight: "bold",
    color: "#333",
  },
  statsCard: {
    marginBottom: 24,
    elevation: 2,
  },
  statsTitle: {
    marginBottom: 16,
    fontWeight: "600",
    color: "#333",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontWeight: "bold",
    color: "#2196F3",
  },
  statLabel: {
    color: "#666",
    marginTop: 4,
  },
  sectionTitle: {
    marginBottom: 16,
    fontWeight: "600",
    color: "#666",
  },
  chitCard: {
    marginBottom: 12,
    elevation: 2,
  },
  chitHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  chitTitle: {
    fontWeight: "600",
    flex: 1,
  },
  chitArrow: {
    color: "#666",
    fontSize: 18,
  },
  chitAmount: {
    color: "#2196F3",
    fontWeight: "500",
    marginBottom: 8,
  },
  chitDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  chitDetail: {
    color: "#666",
  },
  progressContainer: {
    marginTop: 8,
  },
  progressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
  pendingChip: {
    alignSelf: "flex-start",
    marginTop: 8,
    backgroundColor: "#FFF3E0",
  },
  pendingChipText: {
    color: "#F57C00",
    fontSize: 12,
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#666",
  },
});
