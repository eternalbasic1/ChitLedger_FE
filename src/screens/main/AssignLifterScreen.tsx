import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
} from "react-native";
import {
  Text,
  Card,
  Button,
  RadioButton,
  ActivityIndicator,
} from "react-native-paper";
import { useAssignLifter } from "../../hooks/useSchedules";
import { useChitDashboard } from "../../hooks/useDashboard";
import { scheduleService } from "../../services/schedules";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";

interface AssignLifterScreenProps {
  route: {
    params: {
      chitId: number;
      monthNumber: number;
      scheduleId: number;
    };
  };
  navigation: any;
}

export const AssignLifterScreen: React.FC<AssignLifterScreenProps> = ({
  route,
  navigation,
}) => {
  const { chitId, monthNumber, scheduleId } = route.params;
  const [selectedMemberId, setSelectedMemberId] = useState<number | null>(null);
  const [selectedMemberType, setSelectedMemberType] = useState<
    "verified" | "external" | null
  >(null);
  const [eligibilityChecked, setEligibilityChecked] = useState<Set<number>>(
    new Set()
  );
  const [memberEligibility, setMemberEligibility] = useState<
    Record<number, { can_lift: boolean; reason: string }>
  >({});

  const { data: chitData, isLoading: chitLoading } = useChitDashboard(chitId);
  const assignLifterMutation = useAssignLifter();

  const checkEligibility = async (
    memberId: number,
    memberType: "verified" | "external"
  ) => {
    if (eligibilityChecked.has(memberId)) return;

    try {
      const response = await scheduleService.checkLiftEligibility(
        chitId,
        memberId,
        memberType
      );
      setMemberEligibility((prev) => ({
        ...prev,
        [memberId]: response || {
          can_lift: false,
          reason: "Unknown error",
        },
      }));
      setEligibilityChecked((prev) => new Set([...prev, memberId]));
    } catch (error) {
      console.error("Error checking eligibility:", error);
      setMemberEligibility((prev) => ({
        ...prev,
        [memberId]: { can_lift: false, reason: "Error checking eligibility" },
      }));
    }
  };

  useEffect(() => {
    // Check eligibility for all members when component mounts
    if (chitData?.members) {
      const checkAllEligibility = async () => {
        for (const member of chitData.members) {
          await checkEligibility(
            member.id,
            member.type as "verified" | "external"
          );
        }
      };
      checkAllEligibility();
    }
  }, [chitData]);

  const handleMemberSelect = (
    memberId: number,
    memberType: "verified" | "external"
  ) => {
    setSelectedMemberId(memberId);
    setSelectedMemberType(memberType);
  };

  const handleAssignLifter = async () => {
    if (!selectedMemberId || !selectedMemberType) {
      Alert.alert("Error", "Please select a member to assign as lifter");
      return;
    }

    const eligibility = memberEligibility[selectedMemberId];
    if (!eligibility?.can_lift) {
      Alert.alert(
        "Cannot Assign Lifter",
        eligibility?.reason || "This member is not eligible to lift"
      );
      return;
    }

    try {
      await assignLifterMutation.mutateAsync({
        scheduleId,
        data: {
          member_type: selectedMemberType,
          member_id: selectedMemberId,
        },
      });

      const member = chitData?.members.find((m) => m.id === selectedMemberId);
      Alert.alert(
        "Success! ✅",
        `${member?.name} has been assigned as the lifter for month ${monthNumber}`,
        [
          {
            text: "OK",
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      Alert.alert("Error", "Failed to assign lifter. Please try again.");
      console.error("Assign lifter error:", error);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  if (chitLoading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner />
        <Text style={styles.loadingText}>Loading members...</Text>
      </View>
    );
  }

  const members = chitData?.members || [];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={styles.headerCard}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.title}>
              Assign Lifter for Month {monthNumber}
            </Text>
            <Text variant="bodyMedium" style={styles.subtitle}>
              Select a member to lift the chit amount this month
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.membersCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              👥 Available Members
            </Text>

            {members.length === 0 ? (
              <Text variant="bodyMedium" style={styles.emptyText}>
                No members available
              </Text>
            ) : (
              members.map((member) => {
                const eligibility = memberEligibility[member.id];
                const isEligible = eligibility?.can_lift ?? false;
                const isSelected = selectedMemberId === member.id;
                const isCheckingEligibility = !eligibilityChecked.has(
                  member.id
                );

                return (
                  <Card
                    key={member.id}
                    style={[
                      styles.memberCard,
                      isSelected && styles.selectedMemberCard,
                      !isEligible && styles.disabledMemberCard,
                    ]}
                    onPress={() => {
                      if (isEligible) {
                        handleMemberSelect(
                          member.id,
                          member.type as "verified" | "external"
                        );
                      }
                    }}
                  >
                    <Card.Content>
                      <View style={styles.memberHeader}>
                        <View style={styles.memberInfo}>
                          <Text variant="titleSmall" style={styles.memberName}>
                            👤 {member.name}
                          </Text>
                          <Text variant="bodySmall" style={styles.memberDetail}>
                            📞 {member.phone_number}
                          </Text>
                          <Text variant="bodySmall" style={styles.memberDetail}>
                            🎫 {member.slot_count} slot
                            {member.slot_count > 1 ? "s" : ""}
                          </Text>
                        </View>

                        <View style={styles.memberActions}>
                          {isCheckingEligibility ? (
                            <ActivityIndicator size="small" color="#666" />
                          ) : (
                            <RadioButton
                              value={member.id.toString()}
                              status={isSelected ? "checked" : "unchecked"}
                              onPress={() => {
                                if (isEligible) {
                                  handleMemberSelect(
                                    member.id,
                                    member.type as "verified" | "external"
                                  );
                                }
                              }}
                              disabled={!isEligible}
                            />
                          )}
                        </View>
                      </View>

                      {eligibility && (
                        <View style={styles.eligibilityContainer}>
                          {isEligible ? (
                            <Text
                              variant="bodySmall"
                              style={styles.eligibleText}
                            >
                              ✅ Eligible to lift
                            </Text>
                          ) : (
                            <Text
                              variant="bodySmall"
                              style={styles.ineligibleText}
                            >
                              ❌ {eligibility.reason}
                            </Text>
                          )}
                        </View>
                      )}
                    </Card.Content>
                  </Card>
                );
              })
            )}
          </Card.Content>
        </Card>

        <View style={styles.infoContainer}>
          <Text variant="bodySmall" style={styles.infoText}>
            ℹ️ Only members who haven't lifted before can be assigned as
            lifters. The lifter will receive the chit amount minus the lift
            amount.
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            mode="outlined"
            onPress={handleCancel}
            style={styles.button}
            disabled={assignLifterMutation.isPending}
          >
            Cancel
          </Button>
          <Button
            mode="contained"
            onPress={handleAssignLifter}
            style={styles.button}
            loading={assignLifterMutation.isPending}
            disabled={!selectedMemberId || assignLifterMutation.isPending}
          >
            Assign Lifter
          </Button>
        </View>
      </ScrollView>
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
  title: {
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  subtitle: {
    color: "#666",
  },
  membersCard: {
    marginBottom: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontWeight: "600",
    color: "#333",
    marginBottom: 16,
  },
  emptyText: {
    textAlign: "center",
    color: "#666",
    fontStyle: "italic",
  },
  memberCard: {
    marginBottom: 8,
    elevation: 1,
  },
  selectedMemberCard: {
    borderColor: "#2196F3",
    borderWidth: 2,
  },
  disabledMemberCard: {
    opacity: 0.6,
  },
  memberHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontWeight: "600",
    marginBottom: 4,
  },
  memberDetail: {
    color: "#666",
    marginBottom: 2,
  },
  memberActions: {
    marginLeft: 12,
  },
  eligibilityContainer: {
    marginTop: 8,
    padding: 8,
    borderRadius: 4,
    backgroundColor: "#f5f5f5",
  },
  eligibleText: {
    color: "#4CAF50",
    fontWeight: "500",
  },
  ineligibleText: {
    color: "#F44336",
    fontWeight: "500",
  },
  infoContainer: {
    backgroundColor: "#E3F2FD",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  infoText: {
    color: "#1976D2",
    fontStyle: "italic",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    flex: 1,
    marginHorizontal: 8,
  },
});
