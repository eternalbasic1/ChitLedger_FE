import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  SafeAreaView,
} from "react-native";
import { Text, Card, ActivityIndicator } from "react-native-paper";
import { EmptyState } from "../../components/common/EmptyState";
import { usePayments } from "../../hooks/usePayments";
import { COLORS, SPACING } from "../../utils/constants";

export const PaymentsScreen: React.FC = () => {
  const { payments, paymentsLoading, paymentsError, refetch } = usePayments();

  const handleViewChits = () => {
    // TODO: Navigate to chits screen
    console.log("Navigate to chits");
  };

  if (paymentsLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading payments...</Text>
      </View>
    );
  }

  if (paymentsError) {
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text variant="headlineMedium" style={styles.title}>
              Payments
            </Text>
            <Text variant="bodyLarge" style={styles.subtitle}>
              Track your payment history
            </Text>
          </View>

          <EmptyState
            icon="alert-circle-outline"
            title="Error Loading Payments"
            description="There was an error loading your payments. Please try again."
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
            refreshing={paymentsLoading}
            onRefresh={refetch}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      >
        <View style={styles.header}>
          <Text variant="headlineMedium" style={styles.title}>
            Payments
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            Track your payment history
          </Text>
        </View>

        {payments.length === 0 ? (
          <EmptyState
            icon="card-outline"
            title="No Payments Yet"
            description="Your payment history will appear here once you start making payments"
            actionText="View Chits"
            onAction={handleViewChits}
          />
        ) : (
          <View style={styles.paymentsList}>
            {payments.map((payment) => (
              <Card
                key={payment.payment_id}
                style={styles.paymentCard}
                mode="outlined"
              >
                <Card.Content>
                  <Text variant="titleMedium" style={styles.paymentTitle}>
                    Payment #{payment.payment_id}
                  </Text>
                  <Text variant="bodyMedium" style={styles.paymentAmount}>
                    Amount: ₹{parseFloat(payment.amount_paid).toLocaleString()}
                  </Text>
                  <Text variant="bodySmall" style={styles.paymentStatus}>
                    Status: {payment.status}
                  </Text>
                  <Text variant="bodySmall" style={styles.paymentDate}>
                    Date:{" "}
                    {payment.payment_date
                      ? new Date(payment.payment_date).toLocaleDateString()
                      : "Not set"}
                  </Text>
                  <Text variant="bodySmall" style={styles.paymentMember}>
                    Member: {payment.member_name} ({payment.member_type})
                  </Text>
                  <Text variant="bodySmall" style={styles.paymentChit}>
                    Chit: {payment.chit_title}
                  </Text>
                  <Text variant="bodySmall" style={styles.paymentMonth}>
                    Month: {payment.month_number}
                  </Text>
                </Card.Content>
              </Card>
            ))}
          </View>
        )}
      </ScrollView>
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
  paymentsList: {
    flex: 1,
  },
  paymentCard: {
    marginBottom: SPACING.md,
  },
  paymentTitle: {
    color: COLORS.text,
    fontWeight: "bold",
    marginBottom: SPACING.sm,
  },
  paymentAmount: {
    color: COLORS.primary,
    fontWeight: "600",
    marginBottom: SPACING.xs,
  },
  paymentStatus: {
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  paymentDate: {
    color: COLORS.textSecondary,
  },
  paymentMember: {
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  paymentChit: {
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  paymentMonth: {
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
});
