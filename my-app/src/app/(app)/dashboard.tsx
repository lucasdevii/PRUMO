import { useState } from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import CalendarCard from "@/components/dashboard/CalendarCard";
import WorkoutCard from "@/components/dashboard/WorkoutCard";
import CaloriesCard from "@/components/dashboard/CaloriesCard";
import MealCard from "@/components/dashboard/MealCard";
import CreateWorkoutCard from "@/components/dashboard/CreateWorkoutCard";
import CreateWorkoutModal from "@/components/dashboard/CreateWorkoutModal";
import WorkoutPlanCard from "@/components/dashboard/WorkoutPlanCard";

import { theme } from "@/constants/theme";

import type { Activity } from "@/types/activityTypes";

export default function DashboardScreen() {
  const router = useRouter();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isWorkoutModalVisible, setIsWorkoutModalVisible] = useState(false);

  function createWorkout(activity: Activity) {
    setActivities((currentActivities) => [activity, ...currentActivities]);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <DashboardHeader />

          <View style={styles.welcome}>
            <Text style={styles.greeting}>Olá, atleta.</Text>
            <Text style={styles.title}>
              Vamos continuar{"\n"}
              <Text style={styles.highlight}>sua evolução?</Text>
            </Text>
          </View>

          <View style={styles.section}>
            <CalendarCard />
          </View>
          

            <View style={styles.section}>

              <Text style={styles.sectionTitle}>Atividade</Text>

              {activities.length === 0 ? (
                <CreateWorkoutCard
                  onPress={() => setIsWorkoutModalVisible(true)}
                />
              ) : (
                <View style={styles.activitiesList}>
                  {activities.map((activity: Activity) => (
                    <WorkoutCard
                      key={activity.id}
                      id={activity.id}
                      workoutName={activity.workoutName}
                      description={activity.description}
                      duration={activity.duration}
                    />
                  ))}
                  <CreateWorkoutCard
                    onPress={() => setIsWorkoutModalVisible(true)}
                  />
                </View>
              )}
            </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Plano de treino</Text>
            <WorkoutPlanCard
              workoutWeek={{}}
              onPress={() => router.push("/workouts")}
            />
          </View>

          <View style={styles.section}>
            <CaloriesCard />
          </View>

          <View style={styles.section}>
            <View style={styles.mealsHeader}>
              <Text style={styles.sectionTitle}>Alimentação</Text>
              <Text style={styles.mealsSubtitle}>Hoje</Text>
            </View>

            <View style={styles.mealsList}>
              <MealCard
                name="Café da manhã"
                time="08:00"
                description="Ovos, pão e frutas"
                calories={450}
              />

              <MealCard
                name="Almoço"
                time="12:30"
                description="Arroz, feijão e frango"
                calories={700}
              />

              <MealCard
                name="Lanche"
                time="16:00"
                description="Iogurte e banana"
                calories={250}
              />
            </View>
          </View>

          <Text style={styles.footer}>
            PRUMO • SUA EVOLUÇÃO, NO SEU RITMO.
          </Text>
        </View>
      </ScrollView>

      <CreateWorkoutModal
        visible={isWorkoutModalVisible}
        onClose={() => setIsWorkoutModalVisible(false)}
        onCreate={createWorkout}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 40,
  },
  container: {
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
  },
  welcome: {
    marginBottom: 30,
  },
  greeting: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    marginBottom: 10,
  },
  title: {
    color: theme.colors.text,
    fontSize: 30,
    fontWeight: "900",
    lineHeight: 38,
    letterSpacing: -0.8,
  },
  highlight: {
    color: theme.colors.primary,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 14,
  },
  activitiesList: {
    gap: 10,
  },
  mealsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  mealsSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    marginBottom: 14,
  },
  mealsList: {
    gap: 10,
  },
  footer: {
    color: theme.colors.placeholder,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.5,
    textAlign: "center",
    marginTop: 12,
  },
});
