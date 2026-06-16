"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteExercise = exports.updateExercise = exports.createExercise = exports.getExerciseById = exports.getAllExercises = exports.deleteWorkout = exports.updateWorkout = exports.createWorkout = exports.getWorkoutById = exports.getAllWorkouts = void 0;
const db_1 = require("../../src/shared/db");
const workouts = (0, db_1.createStore)('wl_workouts');
const exercises = (0, db_1.createStore)('wl_exercises');
// --- WORKOUTS ---
const getAllWorkouts = async (_req, res) => {
    res.json(workouts.getAll());
};
exports.getAllWorkouts = getAllWorkouts;
const getWorkoutById = async (req, res) => {
    res.json(workouts.getById(req.params.id));
};
exports.getWorkoutById = getWorkoutById;
const createWorkout = async (req, res) => {
    const { name, date, notes } = req.body;
    res.json(workouts.insert({ name, date, notes }));
};
exports.createWorkout = createWorkout;
const updateWorkout = async (req, res) => {
    const { name, date, notes } = req.body;
    res.json(workouts.update(req.params.id, { name, date, notes }));
};
exports.updateWorkout = updateWorkout;
const deleteWorkout = async (req, res) => {
    res.json(workouts.delete(req.params.id));
};
exports.deleteWorkout = deleteWorkout;
// --- EXERCISES ---
const getAllExercises = async (_req, res) => {
    res.json(exercises.getAll());
};
exports.getAllExercises = getAllExercises;
const getExerciseById = async (req, res) => {
    res.json(exercises.getById(req.params.id));
};
exports.getExerciseById = getExerciseById;
const createExercise = async (req, res) => {
    const { workoutId, name, sets, reps, weightLbs, muscleGroup } = req.body;
    res.json(exercises.insert({ workoutId, name, sets, reps, weightLbs, muscleGroup }));
};
exports.createExercise = createExercise;
const updateExercise = async (req, res) => {
    const { workoutId, name, sets, reps, weightLbs, muscleGroup } = req.body;
    res.json(exercises.update(req.params.id, { workoutId, name, sets, reps, weightLbs, muscleGroup }));
};
exports.updateExercise = updateExercise;
const deleteExercise = async (req, res) => {
    res.json(exercises.delete(req.params.id));
};
exports.deleteExercise = deleteExercise;
