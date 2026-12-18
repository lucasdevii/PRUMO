export interface Activity {
    id: number;
    workoutName: string;
    description: string;
    duration: string;
}

export interface WorkoutDay {
    name: string;
    description: string;
    duration: string;
}

export type WorkoutWeek = Record<string, WorkoutDay>;

export interface Exercise {
    id: string;
    name: string;
    muscleGroup: string;
    equipment: string;
}

export interface PlannedExercise {
    id: string;
    exerciseId: string;
    name: string;
    muscleGroup: string;
    equipment: string;
    sets: number;
    reps: number;
}

export type WorkoutSession = Record<string, PlannedExercise[]>;