import { useMemo, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { exerciseDatabase, muscleGroups } from "@/constants/exerciseDatabase";
import { theme } from "@/constants/theme";
import type {
  Exercise,
  PlannedExercise,
  WorkoutSession,
} from "@/types/activityTypes";

const weekDays = [
  { key: "SEG", label: "Segunda" },
  { key: "TER", label: "Terça" },
  { key: "QUA", label: "Quarta" },
  { key: "QUI", label: "Quinta" },
  { key: "SEX", label: "Sexta" },
  { key: "SAB", label: "Sábado" },
  { key: "DOM", label: "Domingo" },
];

export default function WorkoutsScreen() {
  const router = useRouter();
  const [selectedDay, setSelectedDay] = useState("SEG");
  const [workoutSession, setWorkoutSession] = useState<WorkoutSession>({});
  const [isPickerVisible, setIsPickerVisible] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState("Peito");
  const [search, setSearch] = useState("");

  const selectedExercises = workoutSession[selectedDay] ?? [];
  const selectedDayLabel =
    weekDays.find((day) => day.key === selectedDay)?.label ?? "Dia";

  const filteredExercises = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return exerciseDatabase.filter((exercise) => {
      const matchesGroup =
        selectedGroup === "Todos" || exercise.muscleGroup === selectedGroup;
      const matchesSearch =
        !normalizedSearch ||
        exercise.name.toLowerCase().includes(normalizedSearch) ||
        exercise.muscleGroup.toLowerCase().includes(normalizedSearch);

      return matchesGroup && matchesSearch;
    });
  }, [search, selectedGroup]);

  function addExercise(exercise: Exercise) {
    const plannedExercise: PlannedExercise = {
      id: `${selectedDay}-${exercise.id}-${Date.now()}`,
      exerciseId: exercise.id,
      name: exercise.name,
      muscleGroup: exercise.muscleGroup,
      equipment: exercise.equipment,
      sets: 3,
      reps: 12,
    };

    setWorkoutSession((currentSession) => ({
      ...currentSession,
      [selectedDay]: [...(currentSession[selectedDay] ?? []), plannedExercise],
    }));
  }

  function updateExercise(id: string, field: "sets" | "reps", amount: number) {
    setWorkoutSession((currentSession) => ({
      ...currentSession,
      [selectedDay]: (currentSession[selectedDay] ?? []).map((exercise) =>
        exercise.id === id
          ? {
              ...exercise,
              [field]: Math.max(field === "sets" ? 1 : 1, exercise[field] + amount),
            }
          : exercise
      ),
    }));
  }

  function removeExercise(id: string) {
    setWorkoutSession((currentSession) => ({
      ...currentSession,
      [selectedDay]: (currentSession[selectedDay] ?? []).filter(
        (exercise) => exercise.id !== id
      ),
    }));
  }

  function clearDay() {
    setWorkoutSession((currentSession) => ({
      ...currentSession,
      [selectedDay]: [],
    }));
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          onPress={() => router.back()}
          style={styles.backButton}
          hitSlop={8}
        >
          <Ionicons name="chevron-back" size={22} color={theme.colors.text} />
        </Pressable>

        <View style={styles.headerTitle}>
          <Text style={styles.eyebrow}>ACADEMIA</Text>
          <Text style={styles.title}>Meus treinos</Text>
        </View>

        {selectedExercises.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Limpar treino do dia"
            onPress={clearDay}
            style={styles.clearButton}
          >
            <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
          </Pressable>
        ) : (
          <View style={styles.headerSpacer} />
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.weekDays}
        >
          {weekDays.map((day) => {
            const exerciseCount = (workoutSession[day.key] ?? []).length;
            const isSelected = selectedDay === day.key;

            return (
              <Pressable
                key={day.key}
                accessibilityRole="button"
                onPress={() => setSelectedDay(day.key)}
                style={[styles.dayButton, isSelected && styles.selectedDay]}
              >
                <Text
                  style={[
                    styles.dayShort,
                    isSelected && styles.selectedDayText,
                  ]}
                >
                  {day.key}
                </Text>
                {exerciseCount > 0 ? (
                  <Text
                    style={[
                      styles.dayCount,
                      isSelected && styles.selectedDayCount,
                    ]}
                  >
                    {exerciseCount}
                  </Text>
                ) : null}
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.sessionHeader}>
          <View>
            <Text style={styles.sessionLabel}>SESSÃO DE TREINO</Text>
            <Text style={styles.sessionTitle}>{selectedDayLabel}</Text>
          </View>
          <Text style={styles.exerciseCount}>
            {selectedExercises.length}{" "}
            {selectedExercises.length === 1 ? "exercício" : "exercícios"}
          </Text>
        </View>

        {selectedExercises.length === 0 ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => setIsPickerVisible(true)}
            style={styles.emptyCard}
          >
            <View style={styles.emptyIcon}>
              <Ionicons name="barbell-outline" size={28} color={theme.colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>Monte este treino</Text>
            <Text style={styles.emptyDescription}>
              Escolha exercícios por grupo muscular
            </Text>
            <View style={styles.emptyButton}>
              <Ionicons name="add" size={18} color="#FFFFFF" />
              <Text style={styles.emptyButtonText}>Adicionar exercícios</Text>
            </View>
          </Pressable>
        ) : (
          <View style={styles.exerciseList}>
            {selectedExercises.map((exercise, index) => (
              <View key={exercise.id} style={styles.exerciseCard}>
                <View style={styles.exerciseHeader}>
                  <View style={styles.exerciseNumber}>
                    <Text style={styles.exerciseNumberText}>{index + 1}</Text>
                  </View>
                  <View style={styles.exerciseInfo}>
                    <Text style={styles.exerciseName}>{exercise.name}</Text>
                    <Text style={styles.exerciseMeta}>
                      {exercise.muscleGroup} • {exercise.equipment}
                    </Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Remover ${exercise.name}`}
                    onPress={() => removeExercise(exercise.id)}
                    hitSlop={8}
                  >
                    <Ionicons name="close-circle-outline" size={21} color={theme.colors.placeholder} />
                  </Pressable>
                </View>

                <View style={styles.counters}>
                  <View style={styles.counter}>
                    <Text style={styles.counterLabel}>SÉRIES</Text>
                    <View style={styles.counterControls}>
                      <Pressable
                        onPress={() => updateExercise(exercise.id, "sets", -1)}
                        style={styles.counterButton}
                      >
                        <Ionicons name="remove" size={16} color={theme.colors.text} />
                      </Pressable>
                      <Text style={styles.counterValue}>{exercise.sets}</Text>
                      <Pressable
                        onPress={() => updateExercise(exercise.id, "sets", 1)}
                        style={styles.counterButton}
                      >
                        <Ionicons name="add" size={16} color={theme.colors.text} />
                      </Pressable>
                    </View>
                  </View>

                  <View style={styles.counter}>
                    <Text style={styles.counterLabel}>REPETIÇÕES</Text>
                    <View style={styles.counterControls}>
                      <Pressable
                        onPress={() => updateExercise(exercise.id, "reps", -1)}
                        style={styles.counterButton}
                      >
                        <Ionicons name="remove" size={16} color={theme.colors.text} />
                      </Pressable>
                      <Text style={styles.counterValue}>{exercise.reps}</Text>
                      <Pressable
                        onPress={() => updateExercise(exercise.id, "reps", 1)}
                        style={styles.counterButton}
                      >
                        <Ionicons name="add" size={16} color={theme.colors.text} />
                      </Pressable>
                    </View>
                  </View>
                </View>
              </View>
            ))}

            <Pressable
              accessibilityRole="button"
              onPress={() => setIsPickerVisible(true)}
              style={styles.addMoreButton}
            >
              <Ionicons name="add" size={20} color={theme.colors.primary} />
              <Text style={styles.addMoreText}>Adicionar exercício</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={isPickerVisible}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={() => setIsPickerVisible(false)}
      >
        <SafeAreaView style={styles.pickerSafeArea} edges={["top"]}>
          <View style={styles.pickerHeader}>
            <View>
              <Text style={styles.eyebrow}>BANCO DE EXERCÍCIOS</Text>
              <Text style={styles.title}>Escolher exercícios</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Fechar biblioteca"
              onPress={() => setIsPickerVisible(false)}
              style={styles.closeButton}
            >
              <Ionicons name="close" size={20} color={theme.colors.text} />
            </Pressable>
          </View>

          <View style={styles.searchContainer}>
            <Ionicons name="search" size={19} color={theme.colors.placeholder} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Buscar exercício"
              placeholderTextColor={theme.colors.placeholder}
              style={styles.searchInput}
              autoCorrect={false}
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.groupFilters}
          >
            {["Todos", ...muscleGroups].map((group) => (
              <Pressable
                key={group}
                onPress={() => setSelectedGroup(group)}
                style={[
                  styles.groupChip,
                  selectedGroup === group && styles.selectedGroupChip,
                ]}
              >
                <Text
                  style={[
                    styles.groupChipText,
                    selectedGroup === group && styles.selectedGroupChipText,
                  ]}
                >
                  {group}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.exercisePickerList}
          >
            {filteredExercises.map((exercise) => {
              const alreadyAdded = selectedExercises.some(
                (selected) => selected.exerciseId === exercise.id
              );

              return (
                <Pressable
                  key={exercise.id}
                  accessibilityRole="button"
                  onPress={() => addExercise(exercise)}
                  disabled={alreadyAdded}
                  style={[
                    styles.pickerExercise,
                    alreadyAdded && styles.pickerExerciseAdded,
                  ]}
                >
                  <View style={styles.pickerIcon}>
                    <Ionicons
                      name={alreadyAdded ? "checkmark" : "fitness-outline"}
                      size={20}
                      color={alreadyAdded ? theme.colors.success : theme.colors.primary}
                    />
                  </View>
                  <View style={styles.pickerExerciseInfo}>
                    <Text style={styles.pickerExerciseName}>{exercise.name}</Text>
                    <Text style={styles.pickerExerciseMeta}>
                      {exercise.muscleGroup} • {exercise.equipment}
                    </Text>
                  </View>
                  <Ionicons
                    name={alreadyAdded ? "checkmark-circle" : "add-circle-outline"}
                    size={22}
                    color={alreadyAdded ? theme.colors.success : theme.colors.textSecondary}
                  />
                </Pressable>
              );
            })}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 40,
  },
  header: {
    height: 70,
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    flex: 1,
    alignItems: "center",
  },
  headerSpacer: {
    width: 40,
  },
  clearButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    color: theme.colors.primary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  title: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: "900",
    marginTop: 3,
  },
  weekDays: {
    gap: 8,
    paddingRight: 22,
  },
  dayButton: {
    width: 54,
    height: 58,
    borderRadius: 14,
    backgroundColor: theme.colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  selectedDay: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  dayShort: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    fontWeight: "800",
  },
  selectedDayText: {
    color: "#FFFFFF",
  },
  dayCount: {
    color: theme.colors.primary,
    fontSize: 10,
    fontWeight: "800",
    marginTop: 4,
  },
  selectedDayCount: {
    color: "#FFFFFF",
  },
  sessionHeader: {
    marginTop: 24,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  sessionLabel: {
    color: theme.colors.primary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  sessionTitle: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: "900",
    marginTop: 4,
  },
  exerciseCount: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    marginBottom: 2,
  },
  emptyCard: {
    minHeight: 220,
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: theme.colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    color: theme.colors.text,
    fontSize: 17,
    fontWeight: "800",
    marginTop: 14,
  },
  emptyDescription: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    marginTop: 5,
  },
  emptyButton: {
    height: 44,
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 16,
    marginTop: 18,
  },
  emptyButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  exerciseList: {
    gap: 10,
  },
  exerciseCard: {
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 14,
  },
  exerciseHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  exerciseNumber: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: theme.colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  exerciseNumberText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: "900",
  },
  exerciseInfo: {
    flex: 1,
    marginHorizontal: 10,
  },
  exerciseName: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: "800",
  },
  exerciseMeta: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    marginTop: 4,
  },
  counters: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  counter: {
    flex: 1,
  },
  counterLabel: {
    color: theme.colors.textSecondary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginBottom: 7,
  },
  counterControls: {
    height: 42,
    borderRadius: 12,
    backgroundColor: theme.colors.background,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  counterButton: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
  },
  counterValue: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: "900",
  },
  addMoreButton: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: theme.colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  addMoreText: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: "800",
  },
  pickerSafeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  pickerHeader: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: theme.colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  searchContainer: {
    height: 52,
    marginHorizontal: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
  },
  searchInput: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 14,
  },
  groupFilters: {
    gap: 8,
    paddingHorizontal: 22,
    paddingVertical: 14,
  },
  groupChip: {
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  selectedGroupChip: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  groupChipText: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    fontWeight: "700",
  },
  selectedGroupChipText: {
    color: "#FFFFFF",
  },
  exercisePickerList: {
    paddingHorizontal: 22,
    paddingBottom: 40,
    gap: 8,
  },
  pickerExercise: {
    minHeight: 68,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSecondary,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  pickerExerciseAdded: {
    opacity: 0.72,
  },
  pickerIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: theme.colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  pickerExerciseInfo: {
    flex: 1,
    marginHorizontal: 10,
  },
  pickerExerciseName: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: "800",
  },
  pickerExerciseMeta: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    marginTop: 4,
  },
});
