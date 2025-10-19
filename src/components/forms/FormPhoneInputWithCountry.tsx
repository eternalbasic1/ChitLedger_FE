import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Text, TextInput, HelperText } from "react-native-paper";
import { Control, Controller, FieldError } from "react-hook-form";
import { CountryCodePicker } from "./CountryCodePicker";
import { COLORS, SPACING } from "../../utils/constants";

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

interface FormPhoneInputWithCountryProps {
  name: string;
  control: Control<any>;
  label: string;
  placeholder?: string;
  error?: FieldError;
  disabled?: boolean;
  onCountryChange?: (country: Country) => void;
  defaultCountry?: Country;
}

const defaultCountry: Country = {
  code: "IN",
  name: "India",
  dialCode: "+91",
  flag: "🇮🇳",
};

export const FormPhoneInputWithCountry: React.FC<
  FormPhoneInputWithCountryProps
> = ({
  name,
  control,
  label,
  placeholder = "Enter phone number",
  error,
  disabled = false,
  onCountryChange,
  defaultCountry: initialCountry = defaultCountry,
}) => {
  const [selectedCountry, setSelectedCountry] =
    useState<Country>(initialCountry);

  const handleCountryChange = (country: Country) => {
    setSelectedCountry(country);
    onCountryChange?.(country);
  };

  return (
    <View style={styles.container}>
      <Text variant="bodyMedium" style={styles.label}>
        {label}
      </Text>

      <View style={styles.inputContainer}>
        <CountryCodePicker
          selectedCountry={selectedCountry}
          onCountrySelect={handleCountryChange}
          disabled={disabled}
        />

        <Controller
          name={name}
          control={control}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.phoneInput}
              placeholder={placeholder}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              keyboardType="phone-pad"
              disabled={disabled}
              error={!!error}
              mode="outlined"
              outlineColor={error ? COLORS.error : COLORS.border}
              activeOutlineColor={error ? COLORS.error : COLORS.primary}
            />
          )}
        />
      </View>

      <HelperText type="error" visible={!!error}>
        {error?.message}
      </HelperText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  label: {
    color: COLORS.text,
    marginBottom: SPACING.xs,
    fontWeight: "500",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.sm,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
});
