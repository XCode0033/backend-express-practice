"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("./controllers");
const router = (0, express_1.Router)();
// TODO Week 3: Add auth middleware here — router.use(authMiddleware)
router.get('/workouts', controllers_1.getAllWorkouts);
router.get('/workouts/:id', controllers_1.getWorkoutById);
router.post('/workouts', controllers_1.createWorkout);
router.put('/workouts/:id', controllers_1.updateWorkout);
router.delete('/workouts/:id', controllers_1.deleteWorkout);
router.get('/exercises', controllers_1.getAllExercises);
router.get('/exercises/:id', controllers_1.getExerciseById);
router.post('/exercises', controllers_1.createExercise);
router.put('/exercises/:id', controllers_1.updateExercise);
router.delete('/exercises/:id', controllers_1.deleteExercise);
exports.default = router;
