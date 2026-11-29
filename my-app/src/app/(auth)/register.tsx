import { View, Text, StyleSheet } from "react-native";
import { theme } from "@/constants/theme";

export default function RegisterScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar conta</Text>
      <Text style={styles.subtitle}>
        Em breve você poderá criar sua conta no PRUMO.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    color: theme.colors.textSecondary,
    marginTop: 12,
    textAlign: "center",
  },
});