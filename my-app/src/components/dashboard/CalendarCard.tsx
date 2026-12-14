
import { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";

type Props = {
  workoutDays?: number[];
};

const weekDays = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"];

export default function CalendarCard({
  workoutDays = [2, 4, 7, 9, 12, 14, 16, 19, 21, 23, 26],
}: Props) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Converte domingo (0) para o final da semana.
  const offset = (firstDay + 6) % 7;

  const days = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const monthName = currentMonth.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  function changeMonth(amount: number) {
    setCurrentMonth(new Date(year, month + amount, 1));
  }

  function selectDay(day: number) {
    setSelectedDate(new Date(year, month, day));
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Calendário</Text>
          <Text style={styles.subtitle}>Acompanhe sua frequência</Text>
        </View>

        <View style={styles.navigation}>
          <Pressable onPress={() => changeMonth(-1)} hitSlop={10}>
            <Ionicons name="chevron-back" size={20} color={theme.colors.text} />
          </Pressable>

          <Pressable onPress={() => changeMonth(1)} hitSlop={10}>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.text} />
          </Pressable>
        </View>
      </View>

      <Text style={styles.month}>{monthName}</Text>

      <View style={styles.grid}>
        {weekDays.map((day) => (
          <Text key={day} style={styles.weekDay}>
            {day}
          </Text>
        ))}

        {days.map((day, index) => {
          if (day === null) {
            return <View key={`empty-${index}`} style={styles.dayCell} />;
          }

          const isSelected =
            selectedDate.getDate() === day &&
            selectedDate.getMonth() === month &&
            selectedDate.getFullYear() === year;

          const hasWorkout = workoutDays.includes(day);

          return (
            <Pressable
              key={day}
              onPress={() => selectDay(day)}
              style={[
                styles.dayCell,
                isSelected && styles.selectedDay,
              ]}
            >
              <Text
                style={[
                  styles.dayText,
                  isSelected && styles.selectedDayText,
                ]}
              >
                {day}
              </Text>

              {hasWorkout && (
                <View
                  style={[
                    styles.indicator,
                    isSelected && styles.selectedIndicator,
                  ]}
                />
              )}
            </Pressable>
          );
        })}
      </View>

      <View style={styles.legend}>
        <View style={styles.legendDot} />
        <Text style={styles.legendText}>Dia com treino</Text>
      </View>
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
  navigation: {
    flexDirection: "row",
    gap: 18,
  },
  month: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: "700",
    textTransform: "capitalize",
    marginTop: 24,
    marginBottom: 18,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  weekDay: {
    width: `${100 / 7}%`,
    textAlign: "center",
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: "700",
    marginBottom: 12,
  },
  dayCell: {
    width: `${100 / 7}%`,
    height: 43,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  selectedDay: {
    backgroundColor: theme.colors.primary,
  },
  dayText: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: "600",
  },
  selectedDayText: {
    color: "#FFFFFF",
  },
  indicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.primary,
    position: "absolute",
    bottom: 5,
  },
  selectedIndicator: {
    backgroundColor: "#FFFFFF",
  },
  legend: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 14,
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.primary,
  },
  legendText: {
    color: theme.colors.textSecondary,
    fontSize: 11,
  },
});
