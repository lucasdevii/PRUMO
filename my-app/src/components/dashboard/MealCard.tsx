
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";

type Props = {
  name: string;
  time: string;
  description: string;
  calories: number;
};

export default function MealCard({
  name,
  time,
  description,
  calories,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="restaurant-outline" size={20} color={theme.colors.primary} />
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <View style={styles.details}>
        <Text style={styles.time}>{time}</Text>
        <Text style={styles.calories}>{calories} kcal</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: theme.colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
  },
  name: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: "700",
  },
  description: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    marginTop: 4,
  },
  details: {
    alignItems: "flex-end",
    gap: 5,
  },
  time: {
    color: theme.colors.textSecondary,
    fontSize: 10,
  },
  calories: {
    color: theme.colors.primary,
    fontSize: 11,
    fontWeight: "800",
  },
});
