import type { IRecipe, IIngredient } from '../types';
import { IngredientCategory, MeasurementUnit } from '../types';

// basic ingredients
export const mockIngredients: IIngredient[] = [// imple
    {
        id: '1',
        name: 'All-Purpose Flour',
        category: IngredientCategory.BAKING
    },
    {
        id: '2',
        name: 'Large Eggs',
        category: IngredientCategory.DAIRY
    },
    {
        id: '3',
        name: 'Whole Milk',
        category: IngredientCategory.DAIRY
    }
];

// Now a sample recipe using those ingredients
export const mockRecipe: IRecipe = {
    id: 'recipe-1',
    title: 'Classic Pancakes',
    description: 'Fluffy homemade pancakes perfect for  breakfast',
    servings: 4,
    prepTime: 10,
    cookTime: 15,
    difficulty: 2,
    ingredients: [
        {
            ingredientId: '1',
            amount: 2,
            unit: MeasurementUnit.CUP
        },
        {
            ingredientId: '2',
            amount: 2,
            unit: MeasurementUnit.PIECE
        },
        {
            ingredientId: '3',
            amount: 1.5,
            unit: MeasurementUnit.CUP
        }
    ],
    instructions: [
        'Mix dry ingredients in a large bowl',
        'Whisk eggs and milk in separate bowl',
        'Combine wet and dry ingredients until just mixed',
        'Cook on hot griddle until golden brown'
    ],
    tags: ['breakfast', 'easy', 'family-friendly'],
    createdAt: new Date()
};