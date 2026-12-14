
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";

export default function DashboardHeader() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.brand}>PRUMO</Text>
        <Text style={styles.subtitle}>Seu progresso começa aqui.</Text>
      </View>

      <View style={styles.profile}>
        <Ionicons
          name="person-outline"
          size={22}
          color={theme.colors.text}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  brand: {
    color: theme.colors.text,
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: 2,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    marginTop: 5,
  },
  profile: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: theme.colors.surfaceSecondary,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
});
