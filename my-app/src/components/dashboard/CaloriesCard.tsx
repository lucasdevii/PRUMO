
import { View, Text, StyleSheet } from "react-native";
import { theme } from "@/constants/theme";

type MacroProps = {
  name: string;
  consumed: number;
  goal: number;
};

function MacroItem({ name, consumed, goal }: MacroProps) {
  const progress = Math.min(consumed / goal, 1);

  return (
    <View style={styles.macro}>
      <View style={styles.macroHeader}>
        <Text style={styles.macroName}>{name}</Text>
        <Text style={styles.macroValue}>
          {consumed}/{goal}g
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress * 100}%` },
          ]}
        />
      </View>
    </View>
  );
}

export default function CaloriesCard() {
  const consumed = 1650;
  const goal = 2400;
  const progress = Math.min(consumed / goal, 1);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Nutrição</Text>
          <Text style={styles.subtitle}>Consumo diário</Text>
        </View>

        <Text style={styles.percentage}>
          {Math.round(progress * 100)}%
        </Text>
      </View>

      <View style={styles.calories}>
        <Text style={styles.consumed}>{consumed.toLocaleString("pt-BR")}</Text>
        <Text style={styles.goal}>
          / {goal.toLocaleString("pt-BR")} kcal
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress * 100}%` },
          ]}
        />
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionLabel}>MACRONUTRIENTES</Text>

      <MacroItem name="Proteínas" consumed={110} goal={150} />
      <MacroItem name="Carboidratos" consumed={180} goal={250} />
      <MacroItem name="Gorduras" consumed={45} goal={70} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surfaceSecondary,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "800",
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },
  percentage: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: "800",
  },
  calories: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: 24,
    marginBottom: 14,
  },
  consumed: {
    color: theme.colors.text,
    fontSize: 30,
    fontWeight: "900",
  },
  goal: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    marginLeft: 6,
  },
  progressBackground: {
    height: 7,
    backgroundColor: theme.colors.background,
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: theme.colors.primary,
    borderRadius: 10,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 22,
  },
  sectionLabel: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 18,
  },
  macro: {
    marginBottom: 16,
  },
  macroHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  macroName: {
    color: theme.colors.text,
    fontSize: 12,
    fontWeight: "600",
  },
  macroValue: {
    color: theme.colors.textSecondary,
    fontSize: 11,
  },
});
