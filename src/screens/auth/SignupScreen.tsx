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
import { signupWithOTPSchema } from "../../utils/validation";
import { SignupRequest } from "../../types/api";
import { COLORS, SPACING } from "../../utils/constants";
import { firebaseAuthService } from "../../services/firebaseAuth";
import { ConfirmationResult } from "firebase/auth";

type SignupScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  "Signup"
>;

interface Props {
  navigation: SignupScreenNavigationProp;
}

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

export const SignupScreen: React.FC<Props> = ({ navigation }) => {
  const { signup, signupLoading } = useAuthContext();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [confirmationResult, setConfirmationResult] =
    useState<ConfirmationResult | null>(null);
  const [sendingOtp, setSendingOtp] = useState(false);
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
    watch,
    reset,
  } = useForm<SignupRequest & { otp: string }>({
    resolver: yupResolver(signupWithOTPSchema),
    defaultValues: {
      name: "",
      phone_number: "",
      password: "",
      confirm_password: "",
      otp: "",
    },
  });

  const resetForm = () => {
    reset();
    setOtpSent(false);
    setConfirmationResult(null);
    setSelectedCountry({
      code: "IN",
      name: "India",
      dialCode: "+91",
      flag: "🇮🇳",
    });
  };

  const sendOTP = async () => {
    const formData = getValues();
    if (!formData.phone_number || !formData.name || !formData.password) {
      Alert.alert("Error", "Please fill in all fields first");
      return;
    }

    try {
      setSendingOtp(true);
      const phoneNumber = `${selectedCountry.dialCode}${formData.phone_number}`;

      const result = await firebaseAuthService.sendOTP(phoneNumber);
      setConfirmationResult(result.confirmationResult);
      setOtpSent(true);
      Alert.alert(
        "OTP Sent! 📱",
        `OTP has been sent to ${phoneNumber}\n\nPlease check your messages and enter the verification code.`
      );
    } catch (error: any) {
      Alert.alert(
        "Error",
        error.message || "Failed to send OTP. Please try again."
      );
    } finally {
      setSendingOtp(false);
    }
  };

  const verifyOTPAndSignup = async () => {
    const formData = getValues();
    if (!formData.otp || !confirmationResult) {
      Alert.alert("Error", "Please enter OTP");
      return;
    }

    try {
      const { idToken } = await firebaseAuthService.verifyOTP(
        confirmationResult,
        formData.otp
      );

      await signup({
        ...formData,
        phone_number: `${selectedCountry.dialCode}${formData.phone_number}`,
        idToken,
      });

      // Show success message and navigate to login
      Alert.alert(
        "Signup Successful! 🎉",
        "Your account has been created successfully. Please login to continue.",
        [
          {
            text: "Go to Login",
            onPress: () => {
              // Reset form and navigate to login
              resetForm();
              navigation.navigate("Login");
            },
          },
        ]
      );
    } catch (error: any) {
      Alert.alert(
        "Signup Failed",
        error.message || "Please check your information and try again."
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
              Create your account
            </Text>
          </View>

          <Card style={styles.formCard} mode="outlined">
            <Card.Content>
              <Text variant="headlineSmall" style={styles.formTitle}>
                Sign Up
              </Text>

              <View style={styles.form}>
                <FormInput
                  name="name"
                  control={control}
                  label="Full Name"
                  placeholder="Enter your full name"
                />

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

                <FormInput
                  name="confirm_password"
                  control={control}
                  label="Confirm Password"
                  placeholder="Confirm your password"
                  secureTextEntry={!showConfirmPassword}
                  rightIcon={showConfirmPassword ? "eye-off" : "eye"}
                  onRightIconPress={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                />

                {!otpSent ? (
                  <Button
                    mode="contained"
                    onPress={sendOTP}
                    loading={sendingOtp}
                    disabled={sendingOtp}
                    style={styles.signupButton}
                    contentStyle={styles.buttonContent}
                  >
                    Send OTP
                  </Button>
                ) : (
                  <>
                    <FormInput
                      name="otp"
                      control={control}
                      label="Enter OTP"
                      placeholder="Enter 6-digit OTP"
                      keyboardType="numeric"
                    />

                    <Button
                      mode="contained"
                      onPress={verifyOTPAndSignup}
                      loading={signupLoading}
                      disabled={signupLoading}
                      style={styles.signupButton}
                      contentStyle={styles.buttonContent}
                    >
                      Verify OTP & Create Account
                    </Button>

                    <Button
                      mode="text"
                      onPress={() => {
                        setOtpSent(false);
                        setConfirmationResult(null);
                      }}
                      style={styles.resendButton}
                    >
                      Resend OTP
                    </Button>
                  </>
                )}
              </View>
            </Card.Content>
          </Card>

          <View style={styles.footer}>
            <Text variant="bodyMedium" style={styles.footerText}>
              Already have an account?{" "}
              <Text
                variant="bodyMedium"
                style={styles.linkText}
                onPress={() => navigation.navigate("Login")}
              >
                Sign In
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
  signupButton: {
    marginTop: SPACING.lg,
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: SPACING.sm,
  },
  resendButton: {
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
