import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { Text, Button, Card } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { StackNavigationProp } from "@react-navigation/stack";
import { AuthStackParamList } from "../../navigation/AuthNavigator";
import { FormInput } from "../../components/forms/FormInput";
import { FormPhoneInputWithCountry } from "../../components/forms/FormPhoneInputWithCountry";
import { useAuthContext } from "../../context/AuthContext";
import { loginSchema } from "../../utils/validation";
import { LoginRequest } from "../../types/api";
import { COLORS, SPACING } from "../../utils/constants";

type LoginScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  "Login"
>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { login, loginLoading } = useAuthContext();
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country>({
    code: "IN",
    name: "India",
    dialCode: "+91",
    flag: "🇮🇳",
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<LoginRequest>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      phone_number: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginRequest) => {
    try {
      // Format phone number with country code
      const formattedData = {
        ...data,
        phone_number: `${selectedCountry.dialCode}${data.phone_number}`,
      };
      await login(formattedData);
    } catch (error: any) {
      Alert.alert(
        "Login Failed",
        error.message || "Please check your credentials and try again."
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryLight]}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text variant="headlineLarge" style={styles.title}>
              ChitLedger
            </Text>
            <Text variant="bodyLarge" style={styles.subtitle}>
              Manage your chit funds with ease
            </Text>
          </View>

          <Card style={styles.formCard} mode="outlined">
            <Card.Content>
              <Text variant="headlineSmall" style={styles.formTitle}>
                Welcome Back
              </Text>

              <View style={styles.form}>
                <FormPhoneInputWithCountry
                  name="phone_number"
                  control={control}
                  label="Mobile Number"
                  placeholder="Enter your mobile number"
                  onCountryChange={setSelectedCountry}
                  defaultCountry={selectedCountry}
                />

                <FormInput
                  name="password"
                  control={control}
                  label="Password"
                  placeholder="Enter your password"
                  secureTextEntry={!showPassword}
                  rightIcon={showPassword ? "eye-off" : "eye"}
                  onRightIconPress={() => setShowPassword(!showPassword)}
                />

                <Button
                  mode="contained"
                  onPress={handleSubmit(onSubmit)}
                  loading={loginLoading}
                  disabled={loginLoading}
                  style={styles.loginButton}
                  contentStyle={styles.buttonContent}
                >
                  Sign In
                </Button>

                <Button
                  mode="text"
                  onPress={() => navigation.navigate("ForgotPassword")}
                  style={styles.forgotButton}
                >
                  Forgot Password?
                </Button>
              </View>
            </Card.Content>
          </Card>

          <View style={styles.footer}>
            <Text variant="bodyMedium" style={styles.footerText}>
              Don't have an account?{" "}
              <Text
                variant="bodyMedium"
                style={styles.linkText}
                onPress={() => navigation.navigate("Signup")}
              >
                Sign Up
              </Text>
            </Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: SPACING.lg,
  },
  header: {
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  title: {
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: SPACING.sm,
  },
  subtitle: {
    color: "#FFFFFF",
    textAlign: "center",
    opacity: 0.9,
  },
  formCard: {
    borderRadius: 20,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  formTitle: {
    textAlign: "center",
    marginBottom: SPACING.lg,
    color: COLORS.text,
    fontWeight: "bold",
  },
  form: {
    gap: SPACING.md,
  },
  loginButton: {
    marginTop: SPACING.lg,
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: SPACING.sm,
  },
  forgotButton: {
    marginTop: SPACING.sm,
  },
  footer: {
    alignItems: "center",
    marginTop: SPACING.xl,
  },
  footerText: {
    color: "#FFFFFF",
    opacity: 0.9,
  },
  linkText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});
