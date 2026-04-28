export interface Workout {
    _id: string;
    date: string;
    type: 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';
    duration: number;
    calories: number;
    notes?: string;
    status: 'Completed' | 'Missed';
}

export interface HealthMetric {
    _id: string;
    date: string;
    weight: number;
    height: number;
    bmi: number;
    restingHeartRate: number;
    sleepHours: number;
}

export interface Goal {
    _id: string;
    name: string;
    type: 'Weight Loss' | 'Muscle Gain' | 'Endurance' | 'Other';
    targetValue: number;
    currentValue: number;
    deadline: string;
    status: 'In Progress' | 'Achieved' | 'Cancelled';
}

export interface Exercise {
    _id: string;
    name: string;
    muscleGroup: 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';
    difficulty: 'Easy' | 'Medium' | 'Hard';
    description: string;
    caloriesPerHour: number;
}
