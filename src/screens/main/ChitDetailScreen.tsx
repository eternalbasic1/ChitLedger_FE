import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  SafeAreaView,
} from "react-native";
import {
  Text,
  Card,
  Button,
  Chip,
  ProgressBar,
  FAB,
  Menu,
  Divider,
} from "react-native-paper";
import { useChitDashboard } from "../../hooks/useDashboard";
import { useChits } from "../../hooks/useChits";
import { useChitSchedules } from "../../hooks/useSchedules";
import { usePayments } from "../../hooks/usePayments";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";
import { EmptyState } from "../../components/common/EmptyState";

interface ChitDetailScreenProps {
  route: {
    params: {
      chitId: number;
    };
  };
  navigation: any;
}

export const ChitDetailScreen: React.FC<ChitDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { chitId } = route.params;
  const [activeTab, setActiveTab] = useState("overview");
  const [menuVisible, setMenuVisible] = useState(false);

  const {
    data: chitData,
    isLoading: chitLoading,
    error: chitError,
    refetch: refetchChit,
  } = useChitDashboard(chitId);

  const {
    data: schedulesData,
    isLoading: schedulesLoading,
    error: schedulesError,
    refetch: refetchSchedules,
  } = useChitSchedules(chitId);

  const {
    payments: paymentsData,
    paymentsLoading,
    paymentsError,
    refetch: refetchPayments,
  } = usePayments();

  const isLoading = chitLoading || schedulesLoading || paymentsLoading;
  const error = chitError || schedulesError || paymentsError;

  const { addExternalMember, addMemberLoading } = useChits();

  const onRefresh = () => {
    refetchChit();
    refetchSchedules();
    refetchPayments();
  };

  const handleUpdateMonth = (schedule: any) => {
    navigation.navigate(
      "UpdateMonth" as never,
      {
        chitId,
        monthNumber: schedule.month_number,
        scheduleId: schedule.id,
        currentAmount: schedule.no_lift_amount,
      } as never
    );
  };

  const handleAssignLifter = (schedule: any) => {
    navigation.navigate(
      "AssignLifter" as never,
      {
        chitId,
        monthNumber: schedule.month_number,
        scheduleId: schedule.id,
      } as never
    );
  };

  const handleRecordPayment = (monthNumber?: number) => {
    navigation.navigate(
      "RecordPayment" as never,
      {
        chitId,
        monthNumber,
      } as never
    );
  };

  const handleAddMember = () => {
    // TODO: Navigate to add member screen
    console.log("Add member pressed");
  };

  const handleMemberPress = (memberId: number, memberType: string) => {
    // TODO: Navigate to member detail screen
    console.log("Member pressed:", memberId, memberType);
  };

  const handleSchedulePress = (scheduleId: number) => {
    // TODO: Navigate to schedule detail screen
    console.log("Schedule pressed:", scheduleId);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner />
        <Text style={styles.loadingText}>Loading chit details...</Text>
      </View>
    );
  }

  if (error || !chitData) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="alert-circle-outline"
          title="Error Loading Chit"
          description="There was a problem loading this chit. Please try again."
          actionText="Retry"
          onAction={onRefresh}
        />
      </View>
    );
  }

  const progress = chitData.used_slots / chitData.total_slots;
  const isOrganizer = true; // TODO: Check if current user is organizer

  const renderHeader = () => (
    <Card style={styles.headerCard}>
      <Card.Content>
        <View style={styles.headerTop}>
          <Text variant="headlineSmall" style={styles.chitTitle}>
            {chitData.title}
          </Text>
          <Menu
            visible={menuVisible}
            onDismiss={() => setMenuVisible(false)}
            anchor={
              <Button
                mode="text"
                onPress={() => setMenuVisible(true)}
                icon="dots-vertical"
              >
                ⋮
              </Button>
            }
          >
            <Menu.Item onPress={() => {}} title="Edit Chit" />
            <Menu.Item onPress={() => {}} title="Settings" />
            <Menu.Item onPress={() => {}} title="Delete" />
          </Menu>
        </View>

        <Text variant="bodyLarge" style={styles.chitAmount}>
          💰 ₹{parseFloat(chitData.total_amount).toLocaleString()} •{" "}
          {chitData.duration_months} Months
        </Text>

        <Text variant="bodyMedium" style={styles.chitDetails}>
          📅{" "}
          {chitData.current_month
            ? `Started: ${new Date(chitData.start_date).toLocaleDateString()}`
            : `Starts: ${new Date(chitData.start_date).toLocaleDateString()}`}
        </Text>

        <Text variant="bodyMedium" style={styles.chitDetails}>
          👤 Organizer: {chitData.organizer.name}
        </Text>

        <View style={styles.slotsContainer}>
          <Text variant="bodyMedium" style={styles.slotsText}>
            📊 Slots: {chitData.used_slots}/{chitData.total_slots} used (
            {chitData.available_slots} available)
          </Text>
          <ProgressBar progress={progress} style={styles.progressBar} />
        </View>
      </Card.Content>
    </Card>
  );

  const renderTabs = () => (
    <View style={styles.tabsContainer}>
      {[
        { key: "overview", label: "Overview", icon: "view-dashboard" },
        { key: "members", label: "Members", icon: "account-group" },
        { key: "schedules", label: "Schedules", icon: "calendar" },
        { key: "payments", label: "Payments", icon: "credit-card" },
      ].map((tab) => (
        <Button
          key={tab.key}
          mode={activeTab === tab.key ? "contained" : "outlined"}
          onPress={() => setActiveTab(tab.key)}
          style={styles.tabButton}
          icon={tab.icon}
          compact
        >
          {tab.label}
        </Button>
      ))}
    </View>
  );

  const renderOverviewTab = () => (
    <View style={styles.tabContent}>
      <Card style={styles.sectionCard}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            📅 Current Status
          </Text>
          <Text variant="bodyMedium">
            Month: {chitData.current_month || "Not started yet"}
          </Text>
          <Text variant="bodyMedium">
            Status: {chitData.current_month ? "Active" : "Upcoming"}
          </Text>
        </Card.Content>
      </Card>

      {isOrganizer && (
        <Card style={styles.sectionCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              ⚡ Quick Actions
            </Text>
            <View style={styles.actionsGrid}>
              <Button
                mode="outlined"
                onPress={handleUpdateMonth}
                style={styles.actionButton}
                icon="calendar-edit"
              >
                Update Month
              </Button>
              <Button
                mode="outlined"
                onPress={handleAssignLifter}
                style={styles.actionButton}
                icon="account-arrow-right"
              >
                Assign Lifter
              </Button>
              <Button
                mode="outlined"
                onPress={() => handleRecordPayment()}
                style={styles.actionButton}
                icon="cash"
              >
                Record Payment
              </Button>
              <Button
                mode="outlined"
                onPress={handleAddMember}
                style={styles.actionButton}
                icon="account-plus"
              >
                Add Member
              </Button>
            </View>
          </Card.Content>
        </Card>
      )}

      <Card style={styles.sectionCard}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            📊 Statistics
          </Text>
          <Text variant="bodyMedium">
            Total Members: {chitData.members.length}
          </Text>
          <Text variant="bodyMedium">
            Completed Months:{" "}
            {chitData.schedules.filter((s) => s.is_lifted).length}/
            {chitData.duration_months}
          </Text>
          <Text variant="bodyMedium">Pending Payments: 0</Text>
        </Card.Content>
      </Card>
    </View>
  );

  const renderMembersTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.tabHeader}>
        <Text variant="titleMedium" style={styles.tabTitle}>
          👥 Members ({chitData.members.length})
        </Text>
        {isOrganizer && (
          <Button mode="outlined" onPress={handleAddMember} icon="plus" compact>
            Add
          </Button>
        )}
      </View>

      {chitData.members.map((member) => (
        <Card
          key={member.id}
          style={styles.memberCard}
          onPress={() => handleMemberPress(member.id, member.type)}
        >
          <Card.Content>
            <View style={styles.memberHeader}>
              <Text variant="titleSmall" style={styles.memberName}>
                👤 {member.name}
              </Text>
              <Text variant="bodyLarge" style={styles.memberArrow}>
                {">"}
              </Text>
            </View>

            <Text variant="bodySmall" style={styles.memberDetail}>
              📞 {member.phone_number}
            </Text>

            <Text variant="bodySmall" style={styles.memberDetail}>
              🎫 {member.slot_count} slot{member.slot_count > 1 ? "s" : ""}
            </Text>

            <Text variant="bodySmall" style={styles.memberDetail}>
              📅 Joined: {new Date(member.joined_date).toLocaleDateString()}
            </Text>

            {member.is_organizer && (
              <Chip mode="outlined" style={styles.organizerChip}>
                Organizer
              </Chip>
            )}
          </Card.Content>
        </Card>
      ))}
    </View>
  );

  const renderSchedulesTab = () => {
    const schedules = schedulesData || [];

    return (
      <View style={styles.tabContent}>
        <Text variant="titleMedium" style={styles.tabTitle}>
          📆 Monthly Schedules
        </Text>

        {schedules.map((schedule) => (
          <Card key={schedule.month_number} style={styles.scheduleCard}>
            <Card.Content>
              <View style={styles.scheduleHeader}>
                <Text variant="titleSmall" style={styles.scheduleTitle}>
                  Month {schedule.month_number}
                </Text>
                <Chip
                  mode="outlined"
                  style={[
                    styles.statusChip,
                    schedule.lifted_by_name
                      ? styles.completedChip
                      : styles.pendingChip,
                  ]}
                >
                  {schedule.lifted_by_name ? "✅ Completed" : "⏳ Pending"}
                </Chip>
              </View>

              <Text variant="bodySmall" style={styles.scheduleDetail}>
                👤 Lifter: {schedule.lifted_by_name || "Not assigned"}
              </Text>

              <Text variant="bodySmall" style={styles.scheduleDetail}>
                💰 Lift: ₹{parseFloat(schedule.lift_amount).toLocaleString()} |
                No-Lift: ₹{parseFloat(schedule.no_lift_amount).toLocaleString()}
              </Text>

              {isOrganizer && (
                <View style={styles.scheduleActions}>
                  <Button
                    mode="outlined"
                    onPress={() => handleUpdateMonth(schedule)}
                    style={styles.scheduleActionButton}
                    icon="pencil"
                    compact
                  >
                    Edit Amount
                  </Button>
                  <Button
                    mode="outlined"
                    onPress={() => handleAssignLifter(schedule)}
                    style={styles.scheduleActionButton}
                    icon="account-arrow-right"
                    compact
                  >
                    Assign Lifter
                  </Button>
                  <Button
                    mode="outlined"
                    onPress={() => handleRecordPayment(schedule.month_number)}
                    style={styles.scheduleActionButton}
                    icon="cash"
                    compact
                  >
                    Record Payment
                  </Button>
                </View>
              )}
            </Card.Content>
          </Card>
        ))}
      </View>
    );
  };

  const renderPaymentsTab = () => {
    // Filter payments for this specific chit
    const chitPayments =
      paymentsData?.filter(
        (payment: any) =>
          payment.chit_schedule &&
          schedulesData?.some(
            (schedule: any) => schedule.id === payment.chit_schedule
          )
      ) || [];

    // Group payments by month
    const paymentsByMonth = chitPayments.reduce(
      (acc: Record<number, any[]>, payment: any) => {
        const month = payment.month_number;
        if (!acc[month]) {
          acc[month] = [];
        }
        acc[month].push(payment);
        return acc;
      },
      {} as Record<number, any[]>
    );

    return (
      <View style={styles.tabContent}>
        <Text variant="titleMedium" style={styles.tabTitle}>
          💳 Payments History
        </Text>

        {chitPayments.length === 0 ? (
          <EmptyState
            icon="card-outline"
            title="No Payments Yet"
            description="Payment records will appear here once members start making payments."
            actionText="Record Payment"
            onAction={handleRecordPayment}
          />
        ) : (
          <View style={styles.paymentsContainer}>
            {Object.keys(paymentsByMonth)
              .sort((a, b) => Number(a) - Number(b))
              .map((month) => {
                const monthNum = Number(month);
                return (
                  <Card key={month} style={styles.monthCard}>
                    <Card.Content>
                      <Text variant="titleSmall" style={styles.monthTitle}>
                        Month {month} Payments
                      </Text>
                      <Text variant="bodySmall" style={styles.monthSubtitle}>
                        {paymentsByMonth[monthNum].length} payment(s) recorded
                      </Text>

                      {paymentsByMonth[monthNum].map((payment: any) => (
                        <Card
                          key={payment.payment_id}
                          style={styles.paymentCard}
                          mode="outlined"
                        >
                          <Card.Content>
                            <View style={styles.paymentHeader}>
                              <Text
                                variant="titleSmall"
                                style={styles.paymentMember}
                              >
                                {payment.member_name}
                              </Text>
                              <Chip
                                mode="outlined"
                                style={[
                                  styles.paymentStatusChip,
                                  payment.status === "paid"
                                    ? styles.paidChip
                                    : payment.status === "late"
                                    ? styles.lateChip
                                    : styles.pendingChip,
                                ]}
                              >
                                {payment.status === "paid"
                                  ? "✅ Paid"
                                  : payment.status === "late"
                                  ? "⚠️ Late"
                                  : "⏳ Pending"}
                              </Chip>
                            </View>

                            <Text
                              variant="bodySmall"
                              style={styles.paymentDetail}
                            >
                              📱 {payment.member_phone}
                            </Text>

                            <Text
                              variant="bodySmall"
                              style={styles.paymentDetail}
                            >
                              💰 Amount: ₹
                              {parseFloat(payment.amount_paid).toLocaleString()}
                              {parseFloat(payment.amount_paid) < 0 && (
                                <Text style={styles.lifterText}>
                                  {" "}
                                  (Lifter - Received Money)
                                </Text>
                              )}
                            </Text>

                            <Text
                              variant="bodySmall"
                              style={styles.paymentDetail}
                            >
                              📅 Date:{" "}
                              {payment.payment_date
                                ? new Date(
                                    payment.payment_date
                                  ).toLocaleDateString()
                                : "Not set"}
                            </Text>
                          </Card.Content>
                        </Card>
                      ))}
                    </Card.Content>
                  </Card>
                );
              })}
          </View>
        )}
      </View>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return renderOverviewTab();
      case "members":
        return renderMembersTab();
      case "schedules":
        return renderSchedulesTab();
      case "payments":
        return renderPaymentsTab();
      default:
        return renderOverviewTab();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={onRefresh} />
        }
      >
        {renderHeader()}
        {renderTabs()}
        {renderTabContent()}
      </ScrollView>

      {isOrganizer && (
        <FAB
          icon="plus"
          style={styles.fab}
          onPress={handleAddMember}
          label="Add Member"
        />
      )}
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
  headerCard: {
    marginBottom: 16,
    elevation: 2,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  chitTitle: {
    fontWeight: "bold",
    flex: 1,
  },
  chitAmount: {
    color: "#2196F3",
    fontWeight: "500",
    marginBottom: 4,
  },
  chitDetails: {
    color: "#666",
    marginBottom: 4,
  },
  slotsContainer: {
    marginTop: 12,
  },
  slotsText: {
    marginBottom: 8,
    color: "#666",
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
  tabsContainer: {
    flexDirection: "row",
    marginBottom: 16,
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 4,
    elevation: 1,
  },
  tabButton: {
    flex: 1,
    marginHorizontal: 2,
  },
  tabContent: {
    flex: 1,
  },
  sectionCard: {
    marginBottom: 16,
    elevation: 2,
  },
  sectionTitle: {
    marginBottom: 12,
    fontWeight: "600",
    color: "#333",
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  actionButton: {
    flex: 1,
    minWidth: "45%",
  },
  tabHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  tabTitle: {
    fontWeight: "600",
    color: "#333",
  },
  memberCard: {
    marginBottom: 8,
    elevation: 1,
  },
  memberHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  memberName: {
    fontWeight: "600",
    flex: 1,
  },
  memberArrow: {
    color: "#666",
    fontSize: 16,
  },
  memberDetail: {
    color: "#666",
    marginBottom: 2,
  },
  organizerChip: {
    alignSelf: "flex-start",
    marginTop: 8,
    backgroundColor: "#E3F2FD",
  },
  scheduleCard: {
    marginBottom: 8,
    elevation: 1,
  },
  scheduleHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  scheduleTitle: {
    fontWeight: "600",
  },
  scheduleDetail: {
    color: "#666",
    marginBottom: 2,
  },
  statusChip: {
    alignSelf: "flex-start",
  },
  completedChip: {
    backgroundColor: "#E8F5E8",
  },
  pendingChip: {
    backgroundColor: "#FFF3E0",
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
  },
  scheduleActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 12,
    gap: 8,
  },
  scheduleActionButton: {
    flex: 1,
    minWidth: "30%",
  },
  paymentsContainer: {
    gap: 16,
  },
  monthCard: {
    marginBottom: 8,
  },
  monthTitle: {
    fontWeight: "bold",
    marginBottom: 4,
  },
  monthSubtitle: {
    color: "#666",
    marginBottom: 12,
  },
  paymentCard: {
    marginBottom: 8,
  },
  paymentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  paymentMember: {
    fontWeight: "bold",
    flex: 1,
  },
  paymentStatusChip: {
    marginLeft: 8,
  },
  paidChip: {
    backgroundColor: "#E8F5E8",
    borderColor: "#4CAF50",
  },
  lateChip: {
    backgroundColor: "#FFF3E0",
    borderColor: "#FF9800",
  },
  paymentDetail: {
    marginBottom: 4,
    color: "#666",
  },
  lifterText: {
    color: "#4CAF50",
    fontWeight: "bold",
  },
});
