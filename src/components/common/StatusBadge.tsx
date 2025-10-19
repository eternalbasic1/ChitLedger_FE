import React from "react";
import { StyleSheet } from "react-native";
import { Chip } from "react-native-paper";
import { getPaymentStatusColor } from "../../utils/formatting";
import { PaymentStatus } from "../../types/api";

interface StatusBadgeProps {
  status: PaymentStatus;
  size?: "small" | "medium";
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = "medium",
}) => {
  const getStatusLabel = (status: PaymentStatus): string => {
    switch (status) {
      case "paid":
        return "Paid";
      case "pending":
        return "Pending";
      case "late":
        return "Late";
      default:
        return status;
    }
  };

  return (
    <Chip
      mode="outlined"
      textStyle={[
        styles.chipText,
        { color: getPaymentStatusColor(status) },
        size === "small" && styles.smallText,
      ]}
      style={[
        styles.chip,
        { backgroundColor: `${getPaymentStatusColor(status)}15` },
        size === "small" && styles.smallChip,
      ]}
    >
      {getStatusLabel(status)}
    </Chip>
  );
};

const styles = StyleSheet.create({
  chip: {
    borderRadius: 16,
    height: 28,
  },
  smallChip: {
    height: 24,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600",
  },
  smallText: {
    fontSize: 10,
  },
});
