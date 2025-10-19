import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS } from "../utils/constants";

// Import screens
import { DashboardScreen } from "../screens/main/DashboardScreen";
import { ChitsScreen } from "../screens/main/ChitsScreen";
import { PaymentsScreen } from "../screens/main/PaymentsScreen";
import { ProfileScreen } from "../screens/main/ProfileScreen";
import { CreateChitScreen } from "../screens/main/CreateChitScreen";
import { ChitDetailScreen } from "../screens/main/ChitDetailScreen";
import { UpdateMonthScreen } from "../screens/main/UpdateMonthScreen";
import { AssignLifterScreen } from "../screens/main/AssignLifterScreen";
import { RecordPaymentScreen } from "../screens/main/RecordPaymentScreen";

export type MainStackParamList = {
  MainTabs: undefined;
  ChitDetails: { chitId: number };
  PaymentDetails: { paymentId: number };
  CreateChit: undefined;
  EditChit: { chitId: number };
  UpdateMonth: {
    chitId: number;
    monthNumber: number;
    scheduleId: number;
    currentAmount: string;
  };
  AssignLifter: { chitId: number; monthNumber: number; scheduleId: number };
  RecordPayment: { chitId: number; monthNumber?: number };
  AddMember: { chitId: number };
  MemberDetails: { chitId: number; memberId: number; memberType: string };
  MonthlyReport: { chitId: number };
};

export type MainTabParamList = {
  Dashboard: undefined;
  Chits: undefined;
  Payments: undefined;
  Profile: undefined;
};

const Stack = createStackNavigator<MainStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: "Dashboard",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="view-dashboard"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Chits"
        component={ChitsScreen}
        options={{
          tabBarLabel: "Chits",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="account-group"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Payments"
        component={PaymentsScreen}
        options={{
          tabBarLabel: "Payments",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="credit-card"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: "Profile",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: COLORS.background },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen
        name="CreateChit"
        component={CreateChitScreen}
        options={{
          headerShown: true,
          title: "Create New Chit",
          headerBackTitle: "Back",
        }}
      />
      <Stack.Screen
        name="ChitDetails"
        component={ChitDetailScreen}
        options={{
          headerShown: true,
          title: "Chit Details",
          headerBackTitle: "Back",
        }}
      />
      <Stack.Screen
        name="UpdateMonth"
        component={UpdateMonthScreen}
        options={{
          headerShown: true,
          title: "Update Month Amount",
          headerBackTitle: "Back",
        }}
      />
      <Stack.Screen
        name="AssignLifter"
        component={AssignLifterScreen}
        options={{
          headerShown: true,
          title: "Assign Lifter",
          headerBackTitle: "Back",
        }}
      />
      <Stack.Screen
        name="RecordPayment"
        component={RecordPaymentScreen}
        options={{
          headerShown: true,
          title: "Record Payment",
          headerBackTitle: "Back",
        }}
      />
      {/* TODO: Add other screens as they are created */}
    </Stack.Navigator>
  );
};
