import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";
import type { Activity } from "@/types/activityTypes";

type Props = {
  visible: boolean;
  onClose: () => void;
  onCreate: (activity: Activity) => void;
};

export default function CreateWorkoutModal({
  visible,
  onClose,
  onCreate,
}: Props) {
  const [workoutName, setWorkoutName] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [error, setError] = useState("");

  function closeModal() {
    setError("");
    onClose();
  }

  function createWorkout() {
    if (!workoutName.trim()) {
      setError("Informe o nome do treino.");
      return;
    }

    onCreate({
      id: Date.now(),
      workoutName: workoutName.trim(),
      description: description.trim() || "Treino personalizado",
      duration: duration.trim() || "45 min",
    });

    setWorkoutName("");
    setDescription("");
    setDuration("");
    setError("");
    onClose();
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={closeModal}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Fechar criação de treino"
          style={styles.backdrop}
          onPress={closeModal}
        />

        <View style={styles.sheet}>
          <View style={styles.header}>
            <View>
              <Text style={styles.label}>NOVA ATIVIDADE</Text>
              <Text style={styles.title}>Criar treino</Text>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Fechar"
              onPress={closeModal}
              style={styles.closeButton}
              hitSlop={8}
            >
              <Ionicons name="close" size={20} color={theme.colors.text} />
            </Pressable>
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Nome do treino</Text>
            <TextInput
              value={workoutName}
              onChangeText={setWorkoutName}
              placeholder="Ex: Treino de força"
              placeholderTextColor={theme.colors.placeholder}
              style={styles.input}
              returnKeyType="next"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Descrição</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Ex: Pernas e glúteos"
              placeholderTextColor={theme.colors.placeholder}
              style={styles.input}
              returnKeyType="next"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Duração</Text>
            <TextInput
              value={duration}
              onChangeText={setDuration}
              placeholder="Ex: 60 min"
              placeholderTextColor={theme.colors.placeholder}
              style={styles.input}
              returnKeyType="done"
              onSubmitEditing={createWorkout}
            />
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable
            accessibilityRole="button"
            onPress={createWorkout}
            style={({ pressed }) => [
              styles.createButton,
              pressed && styles.createButtonPressed,
            ]}
          >
            <Text style={styles.createButtonText}>Criar treino</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0, 0, 0, 0.72)",
  },
  sheet: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderBottomWidth: 0,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 34,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  label: {
    color: theme.colors.primary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 5,
  },
  title: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: "900",
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: theme.colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  field: {
    gap: 8,
    marginBottom: 14,
  },
  fieldLabel: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: "700",
  },
  input: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.background,
    color: theme.colors.text,
    paddingHorizontal: 14,
  },
  error: {
    color: theme.colors.error,
    fontSize: 12,
    marginBottom: 10,
  },
  createButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  createButtonPressed: {
    backgroundColor: theme.colors.primaryDark,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});
