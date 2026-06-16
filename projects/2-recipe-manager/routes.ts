import { Router } from 'express';
import {
  getAllRecipes,     getRecipeById,     createRecipe,     updateRecipe,     deleteRecipe,
  getAllIngredients, getIngredientById, createIngredient, updateIngredient, deleteIngredient,
} from './controllers';

const router = Router();

// TODO Week 3: Add auth middleware here — router.use(authMiddleware)

router.get('/recipes',        getAllRecipes);
router.get('/recipes/:id',    getRecipeById);
router.post('/recipes',       createRecipe);
router.put('/recipes/:id',    updateRecipe);
router.delete('/recipes/:id', deleteRecipe);

router.get('/ingredients',        getAllIngredients);
router.get('/ingredients/:id',    getIngredientById);
router.post('/ingredients',       createIngredient);
router.put('/ingredients/:id',    updateIngredient);
router.delete('/ingredients/:id', deleteIngredient);

export default router;
