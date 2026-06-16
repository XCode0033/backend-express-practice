import { Request, Response } from 'express';
import { createStore, BaseRecord } from '../../src/shared/db';

// TODO Week 1: Add try-catch to every controller
// TODO Week 2: Add input validation
// TODO Week 3: Add authentication checks

interface Recipe extends BaseRecord {
  title: string;
  cuisine: string;
  prepTime: number;
  cookTime: number;
  servings: number;
}

interface Ingredient extends BaseRecord {
  name: string;
  unit: string;
  recipeId: number;
}

const recipes     = createStore<Recipe>('rm_recipes');
const ingredients = createStore<Ingredient>('rm_ingredients');

// --- RECIPES ---

export const getAllRecipes = async (_req: Request, res: Response): Promise<void> => {
  res.json(recipes.getAll());
};

export const getRecipeById = async (req: Request, res: Response): Promise<void> => {
  res.json(recipes.getById(req.params.id));
};

export const createRecipe = async (req: Request, res: Response): Promise<void> => {
  const { title, cuisine, prepTime, cookTime, servings } = req.body as Recipe;
  res.json(recipes.insert({ title, cuisine, prepTime, cookTime, servings }));
};

export const updateRecipe = async (req: Request, res: Response): Promise<void> => {
  const { title, cuisine, prepTime, cookTime, servings } = req.body as Partial<Recipe>;
  res.json(recipes.update(req.params.id, { title, cuisine, prepTime, cookTime, servings }));
};

export const deleteRecipe = async (req: Request, res: Response): Promise<void> => {
  res.json(recipes.delete(req.params.id));
};

// --- INGREDIENTS ---

export const getAllIngredients = async (_req: Request, res: Response): Promise<void> => {
  res.json(ingredients.getAll());
};

export const getIngredientById = async (req: Request, res: Response): Promise<void> => {
  res.json(ingredients.getById(req.params.id));
};

export const createIngredient = async (req: Request, res: Response): Promise<void> => {
  const { name, unit, recipeId } = req.body as Ingredient;
  res.json(ingredients.insert({ name, unit, recipeId }));
};

export const updateIngredient = async (req: Request, res: Response): Promise<void> => {
  const { name, unit, recipeId } = req.body as Partial<Ingredient>;
  res.json(ingredients.update(req.params.id, { name, unit, recipeId }));
};

export const deleteIngredient = async (req: Request, res: Response): Promise<void> => {
  res.json(ingredients.delete(req.params.id));
};
