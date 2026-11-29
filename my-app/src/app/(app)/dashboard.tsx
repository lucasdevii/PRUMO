import { View, Text, StyleSheet } from "react-native";
import { theme } from "@/constants/theme";

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>PRUMO</Text>
      <Text style={styles.subtitle}>Dashboard</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: theme.colors.primary,
    fontSize: 32,
    fontWeight: "900",
  },
  subtitle: {
    color: theme.colors.text,
    fontSize: 18,
  },
});