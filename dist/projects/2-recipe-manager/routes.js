"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("./controllers");
const router = (0, express_1.Router)();
// TODO Week 3: Add auth middleware here — router.use(authMiddleware)
router.get('/recipes', controllers_1.getAllRecipes);
router.get('/recipes/:id', controllers_1.getRecipeById);
router.post('/recipes', controllers_1.createRecipe);
router.put('/recipes/:id', controllers_1.updateRecipe);
router.delete('/recipes/:id', controllers_1.deleteRecipe);
router.get('/ingredients', controllers_1.getAllIngredients);
router.get('/ingredients/:id', controllers_1.getIngredientById);
router.post('/ingredients', controllers_1.createIngredient);
router.put('/ingredients/:id', controllers_1.updateIngredient);
router.delete('/ingredients/:id', controllers_1.deleteIngredient);
exports.default = router;
