import * as Yup from "yup";
import { PHONE_NUMBER_REGEX } from "./constants";

export const loginSchema = Yup.object({
  phone_number: Yup.string()
    .required("Phone number is required")
    .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export const signupSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),
  phone_number: Yup.string()
    .required("Phone number is required")
    .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
  confirm_password: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});

export const createChitSchema = Yup.object({
  title: Yup.string()
    .required("Chit title is required")
    .min(3, "Title must be at least 3 characters"),
  total_slots: Yup.number()
    .required("Total slots is required")
    .min(2, "Minimum 2 slots required")
    .max(100, "Maximum 100 slots allowed"),
  total_amount: Yup.string()
    .required("Total amount is required")
    .test("min-amount", "Minimum amount is ₹1000", (value) => {
      return parseFloat(value || "0") >= 1000;
    }),
  lift_amount: Yup.string()
    .required("Lift amount is required")
    .test("min-lift", "Minimum lift amount is ₹100", (value) => {
      return parseFloat(value || "0") >= 100;
    }),
  start_date: Yup.string().required("Start date is required"),
  duration_months: Yup.number()
    .required("Duration is required")
    .min(2, "Minimum 2 months duration")
    .max(100, "Maximum 100 months duration"),
});

export const externalMemberSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),
  phone_number: Yup.string()
    .required("Phone number is required")
    .matches(PHONE_NUMBER_REGEX, "Enter valid 10-digit mobile number"),
  slot_count: Yup.number()
    .required("Slot count is required")
    .min(1, "Minimum 1 slot required")
    .max(10, "Maximum 10 slots per member"),
});

export const paymentSchema = Yup.object({
  amount_paid: Yup.string()
    .required("Amount is required")
    .test("min-amount", "Amount must be greater than 0", (value) => {
      return parseFloat(value || "0") > 0;
    }),
  status: Yup.string()
    .required("Payment status is required")
    .oneOf(["paid", "pending", "late"], "Invalid payment status"),
});

export const otpSchema = Yup.object({
  otp: Yup.string()
    .required("OTP is required")
    .length(6, "OTP must be 6 digits")
    .matches(/^\d{6}$/, "OTP must contain only numbers"),
});

export const forgotPasswordWithOTPSchema = Yup.object({
  phone_number: Yup.string()
    .required("Phone number is required")
    .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number"),
  otp: Yup.string()
    .required("OTP is required")
    .length(6, "OTP must be 6 digits")
    .matches(/^\d{6}$/, "OTP must contain only numbers"),
  newPassword: Yup.string()
    .required("New password is required")
    .min(6, "Password must be at least 6 characters"),
});

export const signupWithOTPSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),
  phone_number: Yup.string()
    .required("Phone number is required")
    .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
  confirm_password: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("password")], "Passwords must match"),
  otp: Yup.string()
    .required("OTP is required")
    .length(6, "OTP must be 6 digits")
    .matches(/^\d{6}$/, "OTP must contain only numbers"),
});
