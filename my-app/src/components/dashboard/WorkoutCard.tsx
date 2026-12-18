
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";

type Props = {
  id: number;
  workoutName: string;
  description: string;
  duration: string;
};

export default function WorkoutCard({
  id,
  workoutName,
  description,
  duration,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="barbell-outline" size={24} color={theme.colors.primary} />
      </View>

      <View style={styles.info}>
        <Text style={styles.label}>TREINO DO DIA</Text>
        <Text style={styles.title}>{workoutName}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <View style={styles.duration}>
        <Ionicons name="time-outline" size={14} color={theme.colors.textSecondary} />
        <Text style={styles.durationText}>{duration}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: 14,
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
  duration: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  durationText: {
    color: theme.colors.textSecondary,
    fontSize: 11,
  },
});
