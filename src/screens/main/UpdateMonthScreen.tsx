import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
} from "react-native";
import { Text, Card, Button, TextInput } from "react-native-paper";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useUpdateMonth } from "../../hooks/useSchedules";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";

interface UpdateMonthScreenProps {
  route: {
    params: {
      chitId: number;
      monthNumber: number;
      scheduleId: number;
      currentAmount: string;
    };
  };
  navigation: any;
}

interface UpdateMonthFormData {
  no_lift_amount: string;
}

const updateMonthSchema = yup.object().shape({
  no_lift_amount: yup
    .string()
    .required("No-lift amount is required")
    .matches(/^\d+(\.\d{1,2})?$/, "Please enter a valid amount"),
});

export const UpdateMonthScreen: React.FC<UpdateMonthScreenProps> = ({
  route,
  navigation,
}) => {
  const { chitId, monthNumber, scheduleId, currentAmount } = route.params;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateMonthMutation = useUpdateMonth();

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<UpdateMonthFormData>({
    resolver: yupResolver(updateMonthSchema),
    defaultValues: {
      no_lift_amount: currentAmount,
    },
  });

  const watchedAmount = watch("no_lift_amount");

  const onSubmit = async (data: UpdateMonthFormData) => {
    try {
      setIsSubmitting(true);
      await updateMonthMutation.mutateAsync({
        scheduleId,
        data: { no_lift_amount: data.no_lift_amount },
      });

      Alert.alert(
        "Success! ✅",
        `Month ${monthNumber} no-lift amount updated to ₹${parseFloat(
          data.no_lift_amount
        ).toLocaleString()}`,
        [
          {
            text: "OK",
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      Alert.alert("Error", "Failed to update month amount. Please try again.");
      console.error("Update month error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  if (updateMonthMutation.isPending || isSubmitting) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner />
        <Text style={styles.loadingText}>Updating month amount...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={styles.headerCard}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.title}>
              Update Month {monthNumber} Amount
            </Text>
            <Text variant="bodyMedium" style={styles.subtitle}>
              Adjust the no-lift amount for this month
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.formCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              💰 Current Amount
            </Text>
            <Text variant="bodyLarge" style={styles.currentAmount}>
              ₹{parseFloat(currentAmount).toLocaleString()}
            </Text>

            <Text variant="titleMedium" style={styles.sectionTitle}>
              📝 New Amount
            </Text>

            <Controller
              control={control}
              name="no_lift_amount"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  label="No-Lift Amount (₹)"
                  value={value}
                  onChangeText={onChange}
                  keyboardType="numeric"
                  error={!!errors.no_lift_amount}
                  style={styles.input}
                  placeholder="Enter new amount"
                />
              )}
            />
            {errors.no_lift_amount && (
              <Text style={styles.errorText}>
                {errors.no_lift_amount.message}
              </Text>
            )}

            {watchedAmount && watchedAmount !== currentAmount && (
              <View style={styles.previewContainer}>
                <Text variant="bodyMedium" style={styles.previewTitle}>
                  Preview:
                </Text>
                <Text variant="bodyMedium" style={styles.previewText}>
                  Current: ₹{parseFloat(currentAmount).toLocaleString()}
                </Text>
                <Text variant="bodyMedium" style={styles.previewText}>
                  New: ₹{parseFloat(watchedAmount).toLocaleString()}
                </Text>
                <Text variant="bodyMedium" style={styles.previewText}>
                  Difference: ₹
                  {parseFloat(watchedAmount) - parseFloat(currentAmount) > 0
                    ? "+"
                    : ""}
                  {(
                    parseFloat(watchedAmount) - parseFloat(currentAmount)
                  ).toLocaleString()}
                </Text>
              </View>
            )}

            <View style={styles.infoContainer}>
              <Text variant="bodySmall" style={styles.infoText}>
                ℹ️ This will update the no-lift amount for all members who don't
                lift in month {monthNumber}.
              </Text>
            </View>
          </Card.Content>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            mode="outlined"
            onPress={handleCancel}
            style={styles.button}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            mode="contained"
            onPress={handleSubmit(onSubmit)}
            style={styles.button}
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            Update Amount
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
  },
  currentAmount: {
    color: "#2196F3",
    fontWeight: "bold",
    marginBottom: 16,
    fontSize: 18,
  },
  input: {
    marginBottom: 8,
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginBottom: 8,
  },
  previewContainer: {
    backgroundColor: "#E3F2FD",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  previewTitle: {
    fontWeight: "600",
    color: "#1976D2",
    marginBottom: 4,
  },
  previewText: {
    color: "#1976D2",
    marginBottom: 2,
  },
  infoContainer: {
    backgroundColor: "#FFF3E0",
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  infoText: {
    color: "#F57C00",
    fontStyle: "italic",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  button: {
    flex: 1,
    marginHorizontal: 8,
  },
});
