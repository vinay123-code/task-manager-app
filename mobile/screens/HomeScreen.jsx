import React, { useEffect, useLayoutEffect, useState } from "react";
import { FlatList, Modal, Pressable, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import Input from "../components/Input";
import LoadingSpinner from "../components/LoadingSpinner";
import ProjectCard from "../components/ProjectCard";
import { logoutAction } from "../store/slices/authSlice";
import {
  createProject,
  deleteProject,
  fetchProjects,
} from "../store/slices/projectsSlice";
import styles from "./HomeScreen.styles";

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.projects);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          onPress={() => dispatch(logoutAction())}
          style={styles.headerButton}
        >
          <Text style={styles.headerButtonText}>Logout</Text>
        </Pressable>
      ),
    });
  }, [dispatch, navigation]);

  const getProjectId = (project) => project._id || project.id;

  const handleCreateProject = async () => {
    try {
      await dispatch(
        createProject({ title: title.trim(), description: description.trim() })
      ).unwrap();
      setTitle("");
      setDescription("");
      setModalVisible(false);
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
          keyExtractor={(item) => getProjectId(item)}
          ListEmptyComponent={<EmptyState message="No projects yet." />}
          ListHeaderComponent={error ? <Text style={styles.error}>{error}</Text> : null}
          renderItem={({ item }) => (
            <ProjectCard
              project={item}
              onDelete={() => dispatch(deleteProject(getProjectId(item)))}
              onPress={() =>
                navigation.navigate("ProjectDetail", {
                  projectId: getProjectId(item),
                  projectTitle: item.title,
                })
              }
            />
          )}
        />
      )}

      <Pressable onPress={() => setModalVisible(true)} style={styles.fab}>
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      <Modal animationType="slide" transparent visible={modalVisible}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>New Project</Text>
            <Input onChangeText={setTitle} placeholder="Title" value={title} />
            <Input
              multiline
              onChangeText={setDescription}
              placeholder="Description"
              value={description}
            />
            <View style={styles.modalActions}>
              <Button
                onPress={() => setModalVisible(false)}
                title="Cancel"
                variant="outline"
              />
              <Button
                disabled={loading}
                loading={loading}
                onPress={handleCreateProject}
                title="Create"
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
