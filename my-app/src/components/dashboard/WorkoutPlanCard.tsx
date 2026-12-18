import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";
import type { WorkoutWeek } from "@/types/activityTypes";

type Props = {
  workoutWeek: WorkoutWeek;
  onPress: () => void;
};

export default function WorkoutPlanCard({ workoutWeek, onPress }: Props) {
  const plannedDays = Object.values(workoutWeek).filter(
    (workout) => workout.name.trim().length > 0
  ).length;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Criar ou gerenciar plano de treino"
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.iconContainer}>
        <Ionicons name="calendar-outline" size={24} color={theme.colors.primary} />
      </View>

      <View style={styles.info}>
        <Text style={styles.label}>PLANO SEMANAL</Text>
        <Text style={styles.title}>
          {plannedDays > 0 ? "Gerenciar meus treinos" : "Montar plano de treino"}
        </Text>
        <Text style={styles.description}>
          {plannedDays > 0
            ? `${plannedDays} ${plannedDays === 1 ? "dia planejado" : "dias planejados"}`
            : "Organize os treinos da semana"}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 82,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 16,
    gap: 14,
  },
  pressed: {
    opacity: 0.72,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: theme.colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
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
    fontSize: 16,
    fontWeight: "800",
  },
  description: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    marginTop: 4,
  },
});
