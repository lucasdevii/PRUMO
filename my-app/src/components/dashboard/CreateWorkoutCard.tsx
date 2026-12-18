import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";

type Props = {
  onPress: () => void;
};

export default function CreateWorkoutCard({ onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Criar nova atividade"
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.iconContainer}>
        <Ionicons name="add" size={26} color={theme.colors.primary} />
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>Criar nova atividade</Text>
        <Text style={styles.description}>
          Adicione sua atividade de hoje
        </Text>
      </View>

      <View style={styles.arrow}>
        <Ionicons
          name="arrow-forward"
          size={18}
          color={theme.colors.text}
        />
      </View>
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
    borderStyle: "dashed",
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
  arrow: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});
