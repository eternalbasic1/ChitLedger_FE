import React from "react";
import { View, StyleSheet, ScrollView, Alert } from "react-native";
import { Text, Card, Button, List, Divider } from "react-native-paper";
import { useAuthContext } from "../../context/AuthContext";
import { COLORS, SPACING } from "../../utils/constants";

export const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuthContext();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: logout },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text variant="headlineMedium" style={styles.title}>
            Profile
          </Text>
        </View>

        <Card style={styles.profileCard}>
          <Card.Content>
            <View style={styles.profileInfo}>
              <View style={styles.avatar}>
                <Text variant="headlineLarge" style={styles.avatarText}>
                  {user?.name?.charAt(0) || "U"}
                </Text>
              </View>
              <View style={styles.userInfo}>
                <Text variant="titleLarge" style={styles.userName}>
                  {user?.name || "User"}
                </Text>
                <Text variant="bodyMedium" style={styles.userPhone}>
                  {user?.phone_number || "No phone number"}
                </Text>
                <Text variant="bodySmall" style={styles.userStatus}>
                  {user?.is_verified ? "Verified" : "Not Verified"}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.menuCard}>
          <Card.Content>
            <List.Item
              title="Edit Profile"
              description="Update your personal information"
              left={(props) => <List.Icon {...props} icon="account-edit" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {}}
            />
            <Divider />
            <List.Item
              title="Settings"
              description="App preferences and notifications"
              left={(props) => <List.Icon {...props} icon="cog" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {}}
            />
            <Divider />
            <List.Item
              title="Help & Support"
              description="Get help and contact support"
              left={(props) => <List.Icon {...props} icon="help-circle" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {}}
            />
            <Divider />
            <List.Item
              title="About"
              description="App version and information"
              left={(props) => <List.Icon {...props} icon="information" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {}}
            />
          </Card.Content>
        </Card>

        <Button
          mode="outlined"
          onPress={handleLogout}
          style={styles.logoutButton}
          contentStyle={styles.buttonContent}
          textColor={COLORS.error}
        >
          Logout
        </Button>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  header: {
    marginBottom: SPACING.xl,
  },
  title: {
    color: COLORS.text,
    fontWeight: "bold",
  },
  profileCard: {
    marginBottom: SPACING.lg,
    elevation: 2,
  },
  profileInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  avatarText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: COLORS.text,
    fontWeight: "bold",
    marginBottom: SPACING.xs,
  },
  userPhone: {
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  userStatus: {
    color: COLORS.success,
    fontWeight: "500",
  },
  menuCard: {
    marginBottom: SPACING.xl,
    elevation: 2,
  },
  logoutButton: {
    borderColor: COLORS.error,
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: SPACING.sm,
  },
});
