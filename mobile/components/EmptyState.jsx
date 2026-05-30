import React from "react";
import { Text } from "react-native";

import styles from "./EmptyState.styles";

export default function EmptyState({ message }) {
  return <Text style={styles.text}>{message}</Text>;
}
