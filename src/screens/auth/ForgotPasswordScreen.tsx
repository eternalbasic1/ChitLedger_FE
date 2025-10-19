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
import { FormPhoneInputWithCountry } from "../../components/forms/FormPhoneInputWithCountry";
import { FormInput } from "../../components/forms/FormInput";
import { useAuthContext } from "../../context/AuthContext";
import { COLORS, SPACING } from "../../utils/constants";
import { firebaseAuthService } from "../../services/firebaseAuth";
import { ConfirmationResult } from "firebase/auth";
import { forgotPasswordWithOTPSchema } from "../../utils/validation";

type ForgotPasswordScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  "ForgotPassword"
>;

interface Props {
  navigation: ForgotPasswordScreenNavigationProp;
}

interface ForgotPasswordForm {
  phone_number: string;
  otp: string;
  newPassword: string;
}

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

export const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const { forgotPassword, forgotPasswordLoading } = useAuthContext();
  const [isSubmitted, setIsSubmitted] = useState(false);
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
    reset,
  } = useForm<ForgotPasswordForm>({
    resolver: yupResolver(forgotPasswordWithOTPSchema),
    defaultValues: {
      phone_number: "",
      otp: "",
      newPassword: "",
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
    if (!formData.phone_number) {
      Alert.alert("Error", "Please enter phone number");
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

  const verifyOTPAndResetPassword = async () => {
    const formData = getValues();
    if (!formData.otp || !formData.newPassword || !confirmationResult) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      const { idToken } = await firebaseAuthService.verifyOTP(
        confirmationResult,
        formData.otp
      );

      await forgotPassword({
        idToken,
        phoneNumber: `${selectedCountry.dialCode}${formData.phone_number}`,
        newPassword: formData.newPassword,
      });

      // Show success message and navigate to login
      Alert.alert(
        "Password Reset Successful! 🔐",
        "Your password has been reset successfully. Please login with your new password.",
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
        "Password Reset Failed",
        error.message || "Please check your information and try again."
      );
    }
  };

  if (isSubmitted) {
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
            </View>

            <Card style={styles.formCard} mode="outlined">
              <Card.Content>
                <Text variant="headlineSmall" style={styles.formTitle}>
                  Check Your Phone
                </Text>
                <Text variant="bodyMedium" style={styles.successText}>
                  We've sent a password reset link to your registered mobile
                  number. Please check your messages and follow the
                  instructions.
                </Text>

                <Button
                  mode="contained"
                  onPress={() => navigation.navigate("Login")}
                  style={styles.backButton}
                  contentStyle={styles.buttonContent}
                >
                  Back to Login
                </Button>
              </Card.Content>
            </Card>
          </ScrollView>
        </LinearGradient>
      </KeyboardAvoidingView>
    );
  }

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
              Reset your password
            </Text>
          </View>

          <Card style={styles.formCard} mode="outlined">
            <Card.Content>
              <Text variant="headlineSmall" style={styles.formTitle}>
                Forgot Password?
              </Text>
              <Text variant="bodyMedium" style={styles.description}>
                Enter your registered mobile number and we'll send you a
                password reset link.
              </Text>

              <View style={styles.form}>
                <FormPhoneInputWithCountry
                  name="phone_number"
                  control={control}
                  label="Mobile Number"
                  placeholder="Enter your registered mobile number"
                  onCountryChange={setSelectedCountry}
                  defaultCountry={selectedCountry}
                />

                {!otpSent ? (
                  <Button
                    mode="contained"
                    onPress={sendOTP}
                    loading={sendingOtp}
                    disabled={sendingOtp}
                    style={styles.submitButton}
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

                    <FormInput
                      name="newPassword"
                      control={control}
                      label="New Password"
                      placeholder="Enter new password"
                      secureTextEntry={true}
                    />

                    <Button
                      mode="contained"
                      onPress={verifyOTPAndResetPassword}
                      loading={forgotPasswordLoading}
                      disabled={forgotPasswordLoading}
                      style={styles.submitButton}
                      contentStyle={styles.buttonContent}
                    >
                      Verify OTP & Reset Password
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

                <Button
                  mode="text"
                  onPress={() => navigation.navigate("Login")}
                  style={styles.backButton}
                >
                  Back to Login
                </Button>
              </View>
            </Card.Content>
          </Card>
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
  description: {
    textAlign: "center",
    marginBottom: SPACING.lg,
    color: COLORS.textSecondary,
  },
  successText: {
    textAlign: "center",
    marginBottom: SPACING.lg,
    color: COLORS.text,
    lineHeight: 24,
  },
  form: {
    gap: SPACING.md,
  },
  submitButton: {
    marginTop: SPACING.lg,
    borderRadius: 12,
  },
  backButton: {
    marginTop: SPACING.sm,
  },
  resendButton: {
    marginTop: SPACING.sm,
  },
  buttonContent: {
    paddingVertical: SPACING.sm,
  },
});
