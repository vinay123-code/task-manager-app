import React, { useEffect, useLayoutEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import Input from "../components/Input";
import LoadingSpinner from "../components/LoadingSpinner";
import TaskItem from "../components/TaskItem";
import {
  createTask,
  deleteTask,
  fetchTasks,
  updateTask,
} from "../store/slices/tasksSlice";
import styles from "./ProjectDetailScreen.styles";

export default function ProjectDetailScreen({ route, navigation }) {
  const dispatch = useDispatch();
  const { projectId, projectTitle } = route.params;
  const { list, loading, error } = useSelector((state) => state.tasks);
  const project = useSelector((state) =>
    state.projects.list.find((item) => item._id === projectId || item.id === projectId)
  );
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  const getTaskId = (task) => task._id || task.id;
  const headerTitle = project?.title || projectTitle || "Project";

  useEffect(() => {
    dispatch(fetchTasks(projectId));
  }, [dispatch, projectId]);

  useLayoutEffect(() => {
    navigation.setOptions({ title: headerTitle });
  }, [headerTitle, navigation]);

  const handleCreateTask = async () => {
    try {
      await dispatch(
        createTask({
          title: title.trim(),
          projectId,
          dueDate: dueDate.trim() || undefined,
        })
      ).unwrap();
      setTitle("");
      setDueDate("");
    } catch (createError) {
    }
  };

  return (
    <View style={styles.container}>
      {loading && list.length === 0 ? (
        <LoadingSpinner />
      ) : (
        <FlatList
          contentContainerStyle={list.length === 0 ? styles.emptyList : styles.list}
          data={list}
          keyExtractor={(item) => getTaskId(item)}
          ListEmptyComponent={<EmptyState message="No tasks yet." />}
          ListHeaderComponent={error ? <Text style={styles.error}>{error}</Text> : null}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onDelete={() => dispatch(deleteTask(getTaskId(item)))}
              onToggle={() =>
                dispatch(
                  updateTask({
                    id: getTaskId(item),
                    status: item.status === "complete" ? "pending" : "complete",
                  })
                )
              }
            />
          )}
        />
      )}

      <View style={styles.addBar}>
        <Input
          onChangeText={setTitle}
          placeholder="New task"
          style={styles.taskInput}
          value={title}
        />
        <Input
          onChangeText={setDueDate}
          placeholder="Due date"
          style={styles.dateInput}
          value={dueDate}
        />
        <Button
          disabled={loading}
          onPress={handleCreateTask}
          title="Add"
        />
      </View>
    </View>
  );
}
