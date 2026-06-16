import { Request, Response } from 'express';
import { createStore, BaseRecord } from '../../src/shared/db';

// TODO Week 1: Add try-catch to every controller
// TODO Week 2: Add input validation
// TODO Week 3: Add authentication checks

interface Workout extends BaseRecord {
  name: string;
  date: string;
  notes: string;
}

interface Exercise extends BaseRecord {
  workoutId: number;
  name: string;
  sets: number;
  reps: number;
  weightLbs: number;
  muscleGroup: string;
}

const workouts  = createStore<Workout>('wl_workouts');
const exercises = createStore<Exercise>('wl_exercises');

// --- WORKOUTS ---

export const getAllWorkouts = async (_req: Request, res: Response): Promise<void> => {
  res.json(workouts.getAll());
};

export const getWorkoutById = async (req: Request, res: Response): Promise<void> => {
  res.json(workouts.getById(req.params.id));
};

export const createWorkout = async (req: Request, res: Response): Promise<void> => {
  const { name, date, notes } = req.body as Workout;
  res.json(workouts.insert({ name, date, notes }));
};

export const updateWorkout = async (req: Request, res: Response): Promise<void> => {
  const { name, date, notes } = req.body as Partial<Workout>;
  res.json(workouts.update(req.params.id, { name, date, notes }));
};

export const deleteWorkout = async (req: Request, res: Response): Promise<void> => {
  res.json(workouts.delete(req.params.id));
};

// --- EXERCISES ---

export const getAllExercises = async (_req: Request, res: Response): Promise<void> => {
  res.json(exercises.getAll());
};

export const getExerciseById = async (req: Request, res: Response): Promise<void> => {
  res.json(exercises.getById(req.params.id));
};

export const createExercise = async (req: Request, res: Response): Promise<void> => {
  const { workoutId, name, sets, reps, weightLbs, muscleGroup } = req.body as Exercise;
  res.json(exercises.insert({ workoutId, name, sets, reps, weightLbs, muscleGroup }));
};

export const updateExercise = async (req: Request, res: Response): Promise<void> => {
  const { workoutId, name, sets, reps, weightLbs, muscleGroup } = req.body as Partial<Exercise>;
  res.json(exercises.update(req.params.id, { workoutId, name, sets, reps, weightLbs, muscleGroup }));
};

export const deleteExercise = async (req: Request, res: Response): Promise<void> => {
  res.json(exercises.delete(req.params.id));
};
