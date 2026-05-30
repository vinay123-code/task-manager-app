import React from "react";
import { Pressable, Text, View } from "react-native";

import Button from "./Button";
import styles from "./ProjectCard.styles";

export default function ProjectCard({ project, onPress, onDelete }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.title}>{project.title}</Text>
        {project.description ? (
          <Text style={styles.description}>{project.description}</Text>
        ) : null}
      </View>
      <Button title="Delete" onPress={onDelete} variant="danger" />
    </Pressable>
  );
}
