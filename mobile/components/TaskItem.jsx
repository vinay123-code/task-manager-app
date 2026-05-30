import React from "react";
import { Pressable, Text, View } from "react-native";

import Button from "./Button";
import styles from "./TaskItem.styles";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onToggle}
        style={[styles.checkbox, task.status === "complete" && styles.checkboxChecked]}
      >
        {task.status === "complete" ? <Text style={styles.checkmark}>X</Text> : null}
      </Pressable>
      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            task.status === "complete" && styles.completeTitle,
          ]}
        >
          {task.title}
        </Text>
        {task.dueDate ? (
          <Text style={styles.dueDate}>
            Due {new Date(task.dueDate).toLocaleDateString()}
          </Text>
        ) : null}
      </View>
      <Button title="Delete" onPress={onDelete} variant="danger" />
    </View>
  );
}
