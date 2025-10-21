import React, { useState } from "react";
import { View, StyleSheet, ViewStyle, TextInput, Text } from "react-native";
import { BlurView } from "expo-blur";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { COLORS } from "../../utils/constants";

interface GlassInputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
  style?: ViewStyle;
  variant?: "light" | "dark";
  label?: string;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  multiline?: boolean;
  numberOfLines?: number;
}

export const GlassInput: React.FC<GlassInputProps> = ({
  placeholder,
  value,
  onChangeText,
  onBlur,
  style,
  variant = "light",
  label,
  error,
  secureTextEntry = false,
  keyboardType = "default",
  multiline = false,
  numberOfLines = 1,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const scale = useSharedValue(1);
  const borderColor = useSharedValue(COLORS.glassBorder);

  const handleFocus = () => {
    setIsFocused(true);
    scale.value = withSpring(1.02);
    borderColor.value = withTiming(COLORS.primary, { duration: 200 });
  };

  const handleBlur = () => {
    setIsFocused(false);
    scale.value = withSpring(1);
    borderColor.value = withTiming(COLORS.glassBorder, { duration: 200 });
    onBlur?.();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    borderColor: borderColor.value,
  }));

  const isDark = variant === "dark";

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text
          style={[
            styles.label,
            { color: isDark ? COLORS.textLight : COLORS.text },
          ]}
        >
          {label}
        </Text>
      )}

      <Animated.View style={[styles.inputContainer, animatedStyle]}>
        <BlurView
          intensity={20}
          tint={isDark ? "dark" : "light"}
          style={StyleSheet.absoluteFillObject}
        />
        <TextInput
          style={[
            styles.input,
            {
              color: isDark ? COLORS.textLight : COLORS.text,
              textAlignVertical: multiline ? "top" : "center",
            },
          ]}
          placeholder={placeholder}
          placeholderTextColor={
            isDark ? COLORS.textSecondary : COLORS.textSecondary
          }
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
        />
      </Animated.View>

      {error && (
        <Text style={[styles.errorText, { color: COLORS.error }]}>{error}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  inputContainer: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    backgroundColor: COLORS.surface,
    overflow: "hidden",
    shadowColor: COLORS.glassShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontWeight: "500",
    zIndex: 1,
  },
  errorText: {
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});
