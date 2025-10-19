import React from "react";
import { View, StyleSheet } from "react-native";
import { TextInput, HelperText } from "react-native-paper";
import { Controller, Control } from "react-hook-form";
import { SPACING } from "../../utils/constants";

interface FormPhoneInputProps {
  name: string;
  control: Control<any>;
  label: string;
  placeholder?: string;
  disabled?: boolean;
}

export const FormPhoneInput: React.FC<FormPhoneInputProps> = ({
  name,
  control,
  label,
  placeholder = "Enter 10-digit mobile number",
  disabled = false,
}) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({
        field: { onChange, onBlur, value },
        fieldState: { error },
      }) => (
        <View style={styles.container}>
          <TextInput
            label={label}
            placeholder={placeholder}
            value={value}
            onChangeText={(text) => {
              // Only allow digits and limit to 10 characters
              const cleanText = text.replace(/\D/g, "").slice(0, 10);
              onChange(cleanText);
            }}
            onBlur={onBlur}
            keyboardType="phone-pad"
            disabled={disabled}
            error={!!error}
            mode="outlined"
            left={<TextInput.Icon icon="phone" />}
            style={styles.input}
            maxLength={10}
          />
          {error && (
            <HelperText type="error" visible={!!error}>
              {error.message}
            </HelperText>
          )}
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.sm,
  },
  input: {
    backgroundColor: "transparent",
  },
});
