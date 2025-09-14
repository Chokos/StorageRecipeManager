

import React from 'react';
import type {IRecipe} from '../types';// using import type for interface it is much cleaner

interface RecipeCardProps {
    recipe: IRecipe;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
    return (
        <div className="border rounded-lg p-4 shadow-md">
            <h3 className="text-xl font-bold">{recipe.title}</h3>
            <p className="text-gray-600 mb-2">{recipe.description}</p>

            <div className="flex gap-4 text-sm text-gray-500 mb-3">
                <span>Serves: {recipe.servings}</span>
                <span>Prep: {recipe.prepTime}min</span>
                <span>Cook: {recipe.cookTime}min</span>
                <span>Difficulty: {recipe.difficulty}/5</span>
            </div>

            <div className="mb-3">
                <h4 className="font-semibold mb-1">Ingredients:</h4>
                <ul className="text-sm">
                    {recipe.ingredients.map((ingredient, index) => (
                        <li key={index}>
                            {ingredient.amount} {ingredient.unit} - Ingredient ID: {ingredient.ingredientId}
                            {ingredient.preparation && ` (${ingredient.preparation})`}
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <h4 className="font-semibold mb-1">Instructions:</h4>
                <ol className="text-sm list-decimal list-inside">
                    {recipe.instructions.map((step, index) => (
                        <li key={index} className="mb-1">{step}</li>
                    ))}
                </ol>
            </div>
        </div>
    );
};