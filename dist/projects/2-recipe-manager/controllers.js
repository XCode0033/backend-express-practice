"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteIngredient = exports.updateIngredient = exports.createIngredient = exports.getIngredientById = exports.getAllIngredients = exports.deleteRecipe = exports.updateRecipe = exports.createRecipe = exports.getRecipeById = exports.getAllRecipes = void 0;
const db_1 = require("../../src/shared/db");
const recipes = (0, db_1.createStore)('rm_recipes');
const ingredients = (0, db_1.createStore)('rm_ingredients');
// --- RECIPES ---
const getAllRecipes = async (_req, res) => {
    res.json(recipes.getAll());
};
exports.getAllRecipes = getAllRecipes;
const getRecipeById = async (req, res) => {
    res.json(recipes.getById(req.params.id));
};
exports.getRecipeById = getRecipeById;
const createRecipe = async (req, res) => {
    const { title, cuisine, prepTime, cookTime, servings } = req.body;
    res.json(recipes.insert({ title, cuisine, prepTime, cookTime, servings }));
};
exports.createRecipe = createRecipe;
const updateRecipe = async (req, res) => {
    const { title, cuisine, prepTime, cookTime, servings } = req.body;
    res.json(recipes.update(req.params.id, { title, cuisine, prepTime, cookTime, servings }));
};
exports.updateRecipe = updateRecipe;
const deleteRecipe = async (req, res) => {
    res.json(recipes.delete(req.params.id));
};
exports.deleteRecipe = deleteRecipe;
// --- INGREDIENTS ---
const getAllIngredients = async (_req, res) => {
    res.json(ingredients.getAll());
};
exports.getAllIngredients = getAllIngredients;
const getIngredientById = async (req, res) => {
    res.json(ingredients.getById(req.params.id));
};
exports.getIngredientById = getIngredientById;
const createIngredient = async (req, res) => {
    const { name, unit, recipeId } = req.body;
    res.json(ingredients.insert({ name, unit, recipeId }));
};
exports.createIngredient = createIngredient;
const updateIngredient = async (req, res) => {
    const { name, unit, recipeId } = req.body;
    res.json(ingredients.update(req.params.id, { name, unit, recipeId }));
};
exports.updateIngredient = updateIngredient;
const deleteIngredient = async (req, res) => {
    res.json(ingredients.delete(req.params.id));
};
exports.deleteIngredient = deleteIngredient;
