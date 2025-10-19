import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
} from "react-native";
import { Text, Card, Button, TextInput, Chip, FAB } from "react-native-paper";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useChits } from "../../hooks/useChits";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";

interface ExternalMember {
  phone_number: string;
  name: string;
  slot_count: number;
  is_organizer: boolean;
}

interface CreateChitFormData {
  title: string;
  total_slots: number;
  total_amount: string;
  lift_amount: string;
  start_date: string;
  duration_months: number;
  external_members_data: ExternalMember[];
}

const createChitSchema = yup.object().shape({
  title: yup.string().required("Chit title is required"),
  total_slots: yup
    .number()
    .min(2, "Minimum 2 slots required")
    .required("Total slots is required"),
  total_amount: yup.string().required("Total amount is required"),
  lift_amount: yup.string().required("Lift amount is required"),
  start_date: yup.string().required("Start date is required"),
  duration_months: yup
    .number()
    .min(1, "Minimum 1 month required")
    .required("Duration is required"),
});

export const CreateChitScreen: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [members, setMembers] = useState<ExternalMember[]>([]);
  const [showAddMember, setShowAddMember] = useState(false);
  const { createChit, createLoading } = useChits();

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<CreateChitFormData>({
    resolver: yupResolver(createChitSchema) as any,
    defaultValues: {
      title: "",
      total_slots: 20,
      total_amount: "",
      lift_amount: "",
      start_date: "",
      duration_months: 20,
      external_members_data: [],
    },
  });

  const watchedValues = watch();

  const addMember = (member: ExternalMember) => {
    setMembers((prev) => [...prev, member]);
    setShowAddMember(false);
  };

  const removeMember = (index: number) => {
    setMembers((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: any) => {
    try {
      const payload = {
        ...data,
        external_members_data: members,
      };

      const result = await createChit(payload);
      Alert.alert("Success! 🎉", "Chit created successfully!", [
        {
          text: "View Chit",
          onPress: () => {
            // TODO: Navigate to chit detail
            console.log("Navigate to chit:", result.chit_id);
          },
        },
        {
          text: "OK",
          onPress: () => {
            // TODO: Navigate back to dashboard
            console.log("Navigate back to dashboard");
          },
        },
      ]);
    } catch (error) {
      Alert.alert("Error", "Failed to create chit. Please try again.");
      console.error("Create chit error:", error);
    }
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const totalSlotsUsed = members.reduce(
    (sum, member) => sum + member.slot_count,
    0
  );
  const remainingSlots = watchedValues.total_slots - totalSlotsUsed;

  const renderStep1 = () => (
    <Card style={styles.stepCard}>
      <Card.Content>
        <Text variant="titleLarge" style={styles.stepTitle}>
          Create New Chit (Step 1/3)
        </Text>
        <Text variant="bodyMedium" style={styles.stepSubtitle}>
          Chit Details
        </Text>

        <Controller
          control={control}
          name="title"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Chit Title"
              value={value}
              onChangeText={onChange}
              error={!!errors.title}
              style={styles.input}
            />
          )}
        />
        {errors.title && (
          <Text style={styles.errorText}>{errors.title.message}</Text>
        )}

        <Controller
          control={control}
          name="total_slots"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Total Slots"
              value={value?.toString()}
              onChangeText={(text) => onChange(parseInt(text) || 0)}
              keyboardType="numeric"
              error={!!errors.total_slots}
              style={styles.input}
            />
          )}
        />
        {errors.total_slots && (
          <Text style={styles.errorText}>{errors.total_slots.message}</Text>
        )}

        <Controller
          control={control}
          name="total_amount"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Total Amount (₹)"
              value={value}
              onChangeText={onChange}
              keyboardType="numeric"
              error={!!errors.total_amount}
              style={styles.input}
            />
          )}
        />
        {errors.total_amount && (
          <Text style={styles.errorText}>{errors.total_amount.message}</Text>
        )}

        <Controller
          control={control}
          name="lift_amount"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Lift Amount (₹)"
              value={value}
              onChangeText={onChange}
              keyboardType="numeric"
              error={!!errors.lift_amount}
              style={styles.input}
            />
          )}
        />
        {errors.lift_amount && (
          <Text style={styles.errorText}>{errors.lift_amount.message}</Text>
        )}

        <Controller
          control={control}
          name="start_date"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Start Date (YYYY-MM-DD)"
              value={value}
              onChangeText={onChange}
              placeholder="2025-11-01"
              error={!!errors.start_date}
              style={styles.input}
            />
          )}
        />
        {errors.start_date && (
          <Text style={styles.errorText}>{errors.start_date.message}</Text>
        )}

        <Controller
          control={control}
          name="duration_months"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Duration (Months)"
              value={value?.toString()}
              onChangeText={(text) => onChange(parseInt(text) || 0)}
              keyboardType="numeric"
              error={!!errors.duration_months}
              style={styles.input}
            />
          )}
        />
        {errors.duration_months && (
          <Text style={styles.errorText}>{errors.duration_months.message}</Text>
        )}
      </Card.Content>
    </Card>
  );

  const renderStep2 = () => (
    <Card style={styles.stepCard}>
      <Card.Content>
        <Text variant="titleLarge" style={styles.stepTitle}>
          Create New Chit (Step 2/3)
        </Text>
        <Text variant="bodyMedium" style={styles.stepSubtitle}>
          Add Members ({totalSlotsUsed}/{watchedValues.total_slots} slots)
        </Text>

        <Button
          mode="outlined"
          onPress={() => setShowAddMember(true)}
          style={styles.addMemberButton}
          disabled={remainingSlots <= 0}
        >
          + Add Member
        </Button>

        {members.length > 0 && (
          <View style={styles.membersList}>
            <Text variant="titleMedium" style={styles.membersTitle}>
              Added Members:
            </Text>
            {members.map((member, index) => (
              <Card key={index} style={styles.memberCard}>
                <Card.Content>
                  <View style={styles.memberHeader}>
                    <Text variant="titleSmall">👤 {member.name}</Text>
                    <View style={styles.memberActions}>
                      <Button
                        mode="text"
                        onPress={() => {
                          /* TODO: Edit member */
                        }}
                        compact
                      >
                        Edit
                      </Button>
                      <Button
                        mode="text"
                        onPress={() => removeMember(index)}
                        compact
                        textColor="red"
                      >
                        Remove
                      </Button>
                    </View>
                  </View>
                  <Text variant="bodySmall" style={styles.memberDetail}>
                    📞 {member.phone_number}
                  </Text>
                  <Text variant="bodySmall" style={styles.memberDetail}>
                    🎫 {member.slot_count} slot
                    {member.slot_count > 1 ? "s" : ""}
                  </Text>
                </Card.Content>
              </Card>
            ))}
          </View>
        )}

        {remainingSlots > 0 && (
          <Text variant="bodySmall" style={styles.remainingSlots}>
            {remainingSlots} slots remaining
          </Text>
        )}
      </Card.Content>
    </Card>
  );

  const renderStep3 = () => (
    <Card style={styles.stepCard}>
      <Card.Content>
        <Text variant="titleLarge" style={styles.stepTitle}>
          Create New Chit (Step 3/3)
        </Text>
        <Text variant="bodyMedium" style={styles.stepSubtitle}>
          Review Details
        </Text>

        <View style={styles.reviewSection}>
          <Text variant="titleMedium" style={styles.reviewTitle}>
            📋 Chit Information
          </Text>
          <Text variant="bodyMedium">Title: {watchedValues.title}</Text>
          <Text variant="bodyMedium">
            Amount: ₹
            {parseFloat(watchedValues.total_amount || "0").toLocaleString()}
          </Text>
          <Text variant="bodyMedium">Slots: {watchedValues.total_slots}</Text>
          <Text variant="bodyMedium">
            Duration: {watchedValues.duration_months} months
          </Text>
          <Text variant="bodyMedium">Start: {watchedValues.start_date}</Text>
          <Text variant="bodyMedium">
            Lift Amount: ₹
            {parseFloat(watchedValues.lift_amount || "0").toLocaleString()}
          </Text>
        </View>

        <View style={styles.reviewSection}>
          <Text variant="titleMedium" style={styles.reviewTitle}>
            👥 Members ({members.length})
          </Text>
          {members.map((member, index) => (
            <Text key={index} variant="bodyMedium">
              • {member.name} ({member.slot_count} slot
              {member.slot_count > 1 ? "s" : ""})
            </Text>
          ))}
        </View>

        <View style={styles.reviewSection}>
          <Text variant="titleMedium" style={styles.reviewTitle}>
            📊 Auto-Generated
          </Text>
          <Text variant="bodyMedium">
            • {watchedValues.duration_months} monthly schedules
          </Text>
          <Text variant="bodyMedium">• Default no-lift amount calculated</Text>
        </View>
      </Card.Content>
    </Card>
  );

  if (createLoading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner />
        <Text style={styles.loadingText}>Creating chit...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}

        <View style={styles.navigationButtons}>
          {currentStep > 1 && (
            <Button mode="outlined" onPress={prevStep} style={styles.navButton}>
              ← Back
            </Button>
          )}

          {currentStep < 3 ? (
            <Button
              mode="contained"
              onPress={nextStep}
              style={styles.navButton}
            >
              Next →
            </Button>
          ) : (
            <Button
              mode="contained"
              onPress={handleSubmit(onSubmit)}
              style={styles.navButton}
              loading={createLoading}
            >
              Create Chit 🎉
            </Button>
          )}
        </View>
      </ScrollView>

      {/* Add Member Modal would go here */}
      {showAddMember && (
        <AddMemberModal
          onAdd={addMember}
          onClose={() => setShowAddMember(false)}
          maxSlots={remainingSlots}
        />
      )}
    </SafeAreaView>
  );
};

// Add Member Modal Component
interface AddMemberModalProps {
  onAdd: (member: ExternalMember) => void;
  onClose: () => void;
  maxSlots: number;
}

const AddMemberModal: React.FC<AddMemberModalProps> = ({
  onAdd,
  onClose,
  maxSlots,
}) => {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [slotCount, setSlotCount] = useState(1);

  const handleAdd = () => {
    if (!phone || !name) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    onAdd({
      phone_number: phone,
      name,
      slot_count: slotCount,
      is_organizer: false,
    });
  };

  return (
    <View style={styles.modalOverlay}>
      <Card style={styles.modalCard}>
        <Card.Content>
          <Text variant="titleLarge" style={styles.modalTitle}>
            Add Member
          </Text>

          <TextInput
            label="Phone Number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
            placeholder="+919876543210"
          />

          <TextInput
            label="Name"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />

          <View style={styles.slotSelector}>
            <Text variant="bodyMedium">Slots:</Text>
            <View style={styles.slotControls}>
              <Button
                mode="outlined"
                onPress={() => setSlotCount(Math.max(1, slotCount - 1))}
                compact
              >
                -
              </Button>
              <Text variant="titleMedium" style={styles.slotCount}>
                {slotCount}
              </Text>
              <Button
                mode="outlined"
                onPress={() => setSlotCount(Math.min(maxSlots, slotCount + 1))}
                compact
                disabled={slotCount >= maxSlots}
              >
                +
              </Button>
            </View>
          </View>

          <View style={styles.modalButtons}>
            <Button
              mode="outlined"
              onPress={onClose}
              style={styles.modalButton}
            >
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handleAdd}
              style={styles.modalButton}
            >
              Add Member
            </Button>
          </View>
        </Card.Content>
      </Card>
    </View>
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
  stepCard: {
    marginBottom: 16,
    elevation: 2,
  },
  stepTitle: {
    marginBottom: 8,
    fontWeight: "bold",
    color: "#333",
  },
  stepSubtitle: {
    marginBottom: 16,
    color: "#666",
  },
  input: {
    marginBottom: 8,
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginBottom: 8,
  },
  addMemberButton: {
    marginBottom: 16,
  },
  membersList: {
    marginTop: 16,
  },
  membersTitle: {
    marginBottom: 12,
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
  memberActions: {
    flexDirection: "row",
  },
  memberDetail: {
    color: "#666",
    marginBottom: 2,
  },
  remainingSlots: {
    color: "#666",
    fontStyle: "italic",
    marginTop: 8,
  },
  reviewSection: {
    marginBottom: 16,
  },
  reviewTitle: {
    marginBottom: 8,
    fontWeight: "600",
    color: "#333",
  },
  navigationButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  navButton: {
    flex: 1,
    marginHorizontal: 8,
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
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalCard: {
    width: "100%",
    maxWidth: 400,
  },
  modalTitle: {
    marginBottom: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  slotSelector: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  slotControls: {
    flexDirection: "row",
    alignItems: "center",
  },
  slotCount: {
    marginHorizontal: 16,
    minWidth: 30,
    textAlign: "center",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 8,
  },
});
