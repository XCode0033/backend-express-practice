import { Router } from 'express';
import {
  getAllWorkouts,  getWorkoutById,  createWorkout,  updateWorkout,  deleteWorkout,
  getAllExercises, getExerciseById, createExercise, updateExercise, deleteExercise,
} from './controllers';

const router = Router();

// TODO Week 3: Add auth middleware here — router.use(authMiddleware)

router.get('/workouts',        getAllWorkouts);
router.get('/workouts/:id',    getWorkoutById);
router.post('/workouts',       createWorkout);
router.put('/workouts/:id',    updateWorkout);
router.delete('/workouts/:id', deleteWorkout);

router.get('/exercises',        getAllExercises);
router.get('/exercises/:id',    getExerciseById);
router.post('/exercises',       createExercise);
router.put('/exercises/:id',    updateExercise);
router.delete('/exercises/:id', deleteExercise);

export default router;
