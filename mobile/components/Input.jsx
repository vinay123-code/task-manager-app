import React from "react";
import { TextInput } from "react-native";

import styles from "./Input.styles";

export default function Input({ style, multiline, ...props }) {
  return (
    <TextInput
      multiline={multiline}
      placeholderTextColor="#6b7280"
      style={[styles.input, multiline && styles.multiline, style]}
      {...props}
    />
  );
}
