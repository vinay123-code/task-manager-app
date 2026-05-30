import React from "react";
import { ActivityIndicator, View } from "react-native";

import styles from "./LoadingSpinner.styles";

export default function LoadingSpinner() {
  return (
    <View style={styles.container}>
      <ActivityIndicator color="#2563eb" size="large" />
    </View>
  );
}
