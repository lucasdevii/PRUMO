import { useEffect, useState } from "react";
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
import type { WorkoutDay, WorkoutWeek } from "@/types/activityTypes";

type Props = {
  visible: boolean;
  workoutWeek: WorkoutWeek;
  onClose: () => void;
  onSaveDay: (day: string, workout: WorkoutDay) => void;
  onClearDay: (day: string) => void;
};

const weekDays = [
  { key: "SEG", short: "SEG" },
  { key: "TER", short: "TER" },
  { key: "QUA", short: "QUA" },
  { key: "QUI", short: "QUI" },
  { key: "SEX", short: "SEX" },
  { key: "SAB", short: "SAB" },
  { key: "DOM", short: "DOM" },
];

export default function WorkoutPlanModal({
  visible,
  workoutWeek,
  onClose,
  onSaveDay,
  onClearDay,
}: Props) {
  const [selectedDay, setSelectedDay] = useState("SEG");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const workout = workoutWeek[selectedDay];
    setName(workout?.name ?? "");
    setDescription(workout?.description ?? "");
    setDuration(workout?.duration ?? "");
    setError("");
  }, [selectedDay, workoutWeek, visible]);

  function saveWorkout() {
    if (!name.trim()) {
      setError("Informe o nome do treino deste dia.");
      return;
    }

    onSaveDay(selectedDay, {
      name: name.trim(),
      description: description.trim() || "Treino personalizado",
      duration: duration.trim() || "45 min",
    });
    setError("");
  }

  function clearWorkout() {
    onClearDay(selectedDay);
    setName("");
    setDescription("");
    setDuration("");
    setError("");
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Fechar plano de treino"
          style={styles.backdrop}
          onPress={onClose}
        />

        <View style={styles.sheet}>
          <View style={styles.header}>
            <View>
              <Text style={styles.label}>PLANO SEMANAL</Text>
              <Text style={styles.title}>Gerenciar treinos</Text>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Fechar"
              onPress={onClose}
              style={styles.closeButton}
              hitSlop={8}
            >
              <Ionicons name="close" size={20} color={theme.colors.text} />
            </Pressable>
          </View>

          <View style={styles.weekDays}>
            {weekDays.map((day) => {
              const hasWorkout = Boolean(workoutWeek[day.key]?.name);
              const isSelected = selectedDay === day.key;

              return (
                <Pressable
                  key={day.key}
                  accessibilityRole="button"
                  onPress={() => setSelectedDay(day.key)}
                  style={[
                    styles.dayButton,
                    isSelected && styles.selectedDay,
                    hasWorkout && styles.plannedDay,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayText,
                      isSelected && styles.selectedDayText,
                    ]}
                  >
                    {day.short}
                  </Text>
                  {hasWorkout ? <View style={styles.dayIndicator} /> : null}
                </Pressable>
              );
            })}
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Treino de {selectedDay}</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Ex: Peito e tríceps"
              placeholderTextColor={theme.colors.placeholder}
              style={styles.input}
              returnKeyType="next"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Foco ou exercícios</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Ex: Supino, crucifixo e tríceps"
              placeholderTextColor={theme.colors.placeholder}
              style={styles.input}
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
              onSubmitEditing={saveWorkout}
            />
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <View style={styles.actions}>
            {workoutWeek[selectedDay]?.name ? (
              <Pressable
                accessibilityRole="button"
                onPress={clearWorkout}
                style={styles.clearButton}
              >
                <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
                <Text style={styles.clearButtonText}>Remover</Text>
              </Pressable>
            ) : null}

            <Pressable
              accessibilityRole="button"
              onPress={saveWorkout}
              style={({ pressed }) => [
                styles.saveButton,
                pressed && styles.saveButtonPressed,
              ]}
            >
              <Text style={styles.saveButtonText}>Salvar dia</Text>
              <Ionicons name="checkmark" size={19} color="#FFFFFF" />
            </Pressable>
          </View>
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
    marginBottom: 18,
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
  weekDays: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  dayButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  plannedDay: {
    borderColor: theme.colors.primary,
  },
  selectedDay: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  dayText: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: "800",
  },
  selectedDayText: {
    color: "#FFFFFF",
  },
  dayIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.primary,
    position: "absolute",
    bottom: 5,
  },
  field: {
    gap: 8,
    marginBottom: 12,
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
    marginBottom: 8,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  clearButton: {
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 7,
    paddingHorizontal: 14,
  },
  clearButtonText: {
    color: theme.colors.error,
    fontSize: 13,
    fontWeight: "800",
  },
  saveButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    gap: 8,
  },
  saveButtonPressed: {
    backgroundColor: theme.colors.primaryDark,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});
