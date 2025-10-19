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
  TextInput,
  RadioButton,
  Chip,
} from "react-native-paper";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useChitDashboard } from "../../hooks/useDashboard";
import { useChitSchedules } from "../../hooks/useSchedules";
import { usePayments } from "../../hooks/usePayments";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";

interface RecordPaymentScreenProps {
  route: {
    params: {
      chitId: number;
      monthNumber?: number;
    };
  };
  navigation: any;
}

interface RecordPaymentFormData {
  external_member: number;
  chit_schedule: number;
  month_number: number;
  amount_paid: string;
  status: string;
}

const recordPaymentSchema = yup.object().shape({
  external_member: yup.number().required("Member is required"),
  chit_schedule: yup.number().required("Schedule is required"),
  month_number: yup.number().required("Month is required"),
  amount_paid: yup
    .string()
    .required("Amount is required")
    .matches(/^-?\d+(\.\d{1,2})?$/, "Please enter a valid amount"),
  status: yup.string().required("Status is required"),
});

export const RecordPaymentScreen: React.FC<RecordPaymentScreenProps> = ({
  route,
  navigation,
}) => {
  const { chitId, monthNumber: initialMonthNumber } = route.params;
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [selectedSchedule, setSelectedSchedule] = useState<any>(null);
  const [isLifter, setIsLifter] = useState(false);

  const { data: chitData, isLoading: chitLoading } = useChitDashboard(chitId);
  const { data: schedulesData, isLoading: schedulesLoading } =
    useChitSchedules(chitId);
  const { createPayment, createLoading } = usePayments();

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<RecordPaymentFormData>({
    resolver: yupResolver(recordPaymentSchema),
    defaultValues: {
      external_member: 0,
      chit_schedule: 0,
      month_number: initialMonthNumber || 1,
      amount_paid: "",
      status: "paid",
    },
  });

  const watchedValues = watch();

  useEffect(() => {
    if (schedulesData && schedulesData.length > 0) {
      const defaultSchedule = schedulesData.find(
        (s) => s.month_number === (initialMonthNumber || 1)
      );
      if (defaultSchedule) {
        setSelectedSchedule(defaultSchedule);
        setValue("chit_schedule", defaultSchedule.id);
        setValue("month_number", defaultSchedule.month_number);
      }
    }
  }, [schedulesData, initialMonthNumber, setValue]);

  const handleMemberSelect = (member: any) => {
    setSelectedMember(member);
    setValue("external_member", member.id);

    // Check if this member is the lifter for the selected month
    const isMemberLifter = selectedSchedule?.lifter_name === member.name;
    setIsLifter(isMemberLifter);

    // Auto-calculate amount based on member type
    if (isMemberLifter) {
      // Lifter receives money (negative amount)
      const liftAmount = parseFloat(selectedSchedule?.lift_amount || "0");
      const noLiftAmount = parseFloat(selectedSchedule?.no_lift_amount || "0");
      const totalMembers = chitData?.members.length || 0;
      const lifterAmount = noLiftAmount * (totalMembers - 1) - liftAmount;
      setValue("amount_paid", `-${lifterAmount.toFixed(2)}`);
    } else {
      // Non-lifter pays no-lift amount
      const noLiftAmount = parseFloat(selectedSchedule?.no_lift_amount || "0");
      const memberAmount = noLiftAmount * member.slot_count;
      setValue("amount_paid", memberAmount.toFixed(2));
    }
  };

  const handleScheduleSelect = (schedule: any) => {
    setSelectedSchedule(schedule);
    setValue("chit_schedule", schedule.id);
    setValue("month_number", schedule.month_number);

    // Reset member selection when schedule changes
    setSelectedMember(null);
    setValue("external_member", 0);
    setValue("amount_paid", "");
  };

  const onSubmit = async (data: RecordPaymentFormData) => {
    try {
      await createPayment({
        external_member: data.external_member,
        chit_schedule: data.chit_schedule,
        month_number: data.month_number,
        amount_paid: data.amount_paid,
        status: data.status as "paid" | "pending" | "late",
      });

      const member = chitData?.members.find(
        (m) => m.id === data.external_member
      );
      const amount = parseFloat(data.amount_paid);
      const isLifterPayment = amount < 0;

      Alert.alert(
        "Success! ✅",
        `Payment recorded for ${member?.name} in month ${data.month_number}\n${
          isLifterPayment
            ? `Received: ₹${Math.abs(amount).toLocaleString()}`
            : `Paid: ₹${amount.toLocaleString()}`
        }`,
        [
          {
            text: "OK",
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      Alert.alert("Error", "Failed to record payment. Please try again.");
      console.error("Record payment error:", error);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  if (chitLoading || schedulesLoading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner />
        <Text style={styles.loadingText}>Loading chit data...</Text>
      </View>
    );
  }

  const members = chitData?.members || [];
  const schedules = schedulesData || [];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={styles.headerCard}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.title}>
              Record Payment
            </Text>
            <Text variant="bodyMedium" style={styles.subtitle}>
              Record a payment for a member
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.formCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              📅 Select Month
            </Text>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.scheduleContainer}>
                {schedules.map((schedule) => (
                  <Card
                    key={schedule.month_number}
                    style={[
                      styles.scheduleCard,
                      selectedSchedule?.month_number ===
                        schedule.month_number && styles.selectedScheduleCard,
                    ]}
                    onPress={() => handleScheduleSelect(schedule)}
                  >
                    <Card.Content style={styles.scheduleContent}>
                      <Text variant="titleSmall" style={styles.scheduleTitle}>
                        Month {schedule.month_number}
                      </Text>
                      <Text variant="bodySmall" style={styles.scheduleAmount}>
                        Lift: ₹
                        {parseFloat(schedule.lift_amount).toLocaleString()}
                      </Text>
                      <Text variant="bodySmall" style={styles.scheduleAmount}>
                        No-Lift: ₹
                        {parseFloat(schedule.no_lift_amount).toLocaleString()}
                      </Text>
                      {schedule.lifted_by_name && (
                        <Chip mode="outlined" style={styles.liftedChip}>
                          Lifted
                        </Chip>
                      )}
                    </Card.Content>
                  </Card>
                ))}
              </View>
            </ScrollView>

            <Text variant="titleMedium" style={styles.sectionTitle}>
              👤 Select Member
            </Text>

            {members.map((member) => (
              <Card
                key={member.id}
                style={[
                  styles.memberCard,
                  selectedMember?.id === member.id && styles.selectedMemberCard,
                ]}
                onPress={() => handleMemberSelect(member)}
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
                    <RadioButton
                      value={member.id.toString()}
                      status={
                        selectedMember?.id === member.id
                          ? "checked"
                          : "unchecked"
                      }
                      onPress={() => handleMemberSelect(member)}
                    />
                  </View>
                </Card.Content>
              </Card>
            ))}

            {selectedMember && selectedSchedule && (
              <>
                <Text variant="titleMedium" style={styles.sectionTitle}>
                  💰 Payment Details
                </Text>

                <View style={styles.paymentInfo}>
                  <Text variant="bodyMedium" style={styles.paymentInfoText}>
                    Member: {selectedMember.name}
                  </Text>
                  <Text variant="bodyMedium" style={styles.paymentInfoText}>
                    Month: {selectedSchedule.month_number}
                  </Text>
                  <Text variant="bodyMedium" style={styles.paymentInfoText}>
                    Type:{" "}
                    {isLifter ? "Lifter (Receives money)" : "Non-Lifter (Pays)"}
                  </Text>
                </View>

                <Controller
                  control={control}
                  name="amount_paid"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      label="Amount (₹)"
                      value={value}
                      onChangeText={onChange}
                      keyboardType="numeric"
                      error={!!errors.amount_paid}
                      style={styles.input}
                      placeholder="Enter amount"
                    />
                  )}
                />
                {errors.amount_paid && (
                  <Text style={styles.errorText}>
                    {errors.amount_paid.message}
                  </Text>
                )}

                <Text variant="titleMedium" style={styles.sectionTitle}>
                  📊 Status
                </Text>

                <Controller
                  control={control}
                  name="status"
                  render={({ field: { onChange, value } }) => (
                    <View style={styles.statusContainer}>
                      <View style={styles.statusOption}>
                        <RadioButton
                          value="paid"
                          status={value === "paid" ? "checked" : "unchecked"}
                          onPress={() => onChange("paid")}
                        />
                        <Text variant="bodyMedium">Paid</Text>
                      </View>
                      <View style={styles.statusOption}>
                        <RadioButton
                          value="pending"
                          status={value === "pending" ? "checked" : "unchecked"}
                          onPress={() => onChange("pending")}
                        />
                        <Text variant="bodyMedium">Pending</Text>
                      </View>
                      <View style={styles.statusOption}>
                        <RadioButton
                          value="late"
                          status={value === "late" ? "checked" : "unchecked"}
                          onPress={() => onChange("late")}
                        />
                        <Text variant="bodyMedium">Late</Text>
                      </View>
                    </View>
                  )}
                />
              </>
            )}
          </Card.Content>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            mode="outlined"
            onPress={handleCancel}
            style={styles.button}
            disabled={createLoading}
          >
            Cancel
          </Button>
          <Button
            mode="contained"
            onPress={handleSubmit(onSubmit)}
            style={styles.button}
            loading={createLoading}
            disabled={!selectedMember || !selectedSchedule || createLoading}
          >
            Record Payment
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
  formCard: {
    marginBottom: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontWeight: "600",
    color: "#333",
    marginBottom: 12,
    marginTop: 16,
  },
  scheduleContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },
  scheduleCard: {
    marginRight: 8,
    minWidth: 120,
    elevation: 1,
  },
  selectedScheduleCard: {
    borderColor: "#2196F3",
    borderWidth: 2,
  },
  scheduleContent: {
    alignItems: "center",
  },
  scheduleTitle: {
    fontWeight: "600",
    marginBottom: 4,
  },
  scheduleAmount: {
    color: "#666",
    fontSize: 12,
    textAlign: "center",
  },
  liftedChip: {
    marginTop: 4,
    backgroundColor: "#E8F5E8",
  },
  memberCard: {
    marginBottom: 8,
    elevation: 1,
  },
  selectedMemberCard: {
    borderColor: "#2196F3",
    borderWidth: 2,
  },
  memberHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  paymentInfo: {
    backgroundColor: "#E3F2FD",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  paymentInfoText: {
    color: "#1976D2",
    marginBottom: 4,
  },
  input: {
    marginBottom: 8,
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
  },
  statusOption: {
    flexDirection: "row",
    alignItems: "center",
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
