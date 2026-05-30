import React from "react";
import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

import styles from "./Button.styles";

export default function Button({
  title,
  onPress,
  loading,
  variant = "primary",
  disabled,
}) {
  return (
    <TouchableOpacity
      style={[styles.button, styles[variant], (disabled || loading) && styles.disabled]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color="#ffffff" />
      ) : (
        <Text
          style={[
            styles.text,
            variant === "outline" && styles.outlineText,
            variant === "danger" && styles.dangerText,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}
