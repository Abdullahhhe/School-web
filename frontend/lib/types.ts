export type Track = 'intro' | 'html' | 'css' | 'javascript' | 'project';
export type ExerciseLanguage = 'html' | 'css' | 'javascript';

export interface Exercise {
  exerciseId: string;
  title: string;
  instructions: string;
  language: ExerciseLanguage;
  starterCode: string;
  checkPattern: string;
  checkFlags?: string;
  successMessage: string;
  hint?: string;
}

export interface BadgeInfo {
  id: string;
  title: string;
  icon?: string;
}

export interface Course {
  _id: string;
  title: string;
  level: 0 | 1 | 2 | 3 | 4;
  track: Track;
  order: number;
  description: string;
  videoUrl?: string;
  content: string;
  estimatedMinutes: number;
  badgeOnComplete?: BadgeInfo;
  exercises: Exercise[];
}

export interface Badge {
  id: string;
  title: string;
  icon: string;
  earnedAt?: string;
}

export interface UserProgress {
  html: number;
  css: number;
  js: number;
  project: number;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  avatar: string;
  parentEmail?: string;
  role: 'child' | 'parent' | 'admin';
  progress: UserProgress;
  completedLessons: string[];
  completedExercises: string[];
  badges: Badge[];
  points: number;
  overallProgress?: number;
}

export interface RoadmapStep {
  _id: string;
  title: string;
  description: string;
  track: Track;
  order: number;
  icon: string;
  nextStep: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
