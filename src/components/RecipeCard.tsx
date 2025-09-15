

import React,{useState} from 'react';
import type { IRecipe, IIngredient } from '../types';


interface RecipeCardProps {
    recipe: IRecipe;
    ingredients: IIngredient[];  // Now we pass the full ingredients list
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, ingredients }) => {
    // Helper function to look up ingredient name by ID
    const getIngredientName = (ingredientId: string): string => {
        const ingredient = ingredients.find(ing => ing.id === ingredientId);
        return ingredient?.name || 'Unknown ingredient';
    };

    const [targetServings, setTargetServings] = useState<number>(recipe.servings);
    const scalingFactor = targetServings / recipe.servings;


    const formatScaledAmount = (amount: number): string => {
        const scaledAmount = amount * scalingFactor;

        // If it's a whole number, don't show decimals
        if (scaledAmount === Math.floor(scaledAmount)) {
            return scaledAmount.toString();
        }

        // Otherwise, show up to 2 decimal places
        return scaledAmount.toFixed(2);
    };

    const formatCookingAmount = (amount: number, unit: string): string => {
        const scaledAmount = amount * scalingFactor;

        // For cooking measurements, try to show fractions
        if (unit === 'cup' || unit === 'tbsp' || unit === 'tsp') {
            return formatAsFraction(scaledAmount);
        }

        // For other units, use regular formatting
        if (scaledAmount === Math.floor(scaledAmount)) {
            return scaledAmount.toString();
        }

        return scaledAmount.toFixed(2);
    };

    const formatAsFraction = (decimal: number): string => {
        const whole = Math.floor(decimal);
        const remainder = decimal - whole;

        if (remainder < 0.1) return whole.toString(); // Close to whole number

        // Common cooking fractions
        if (Math.abs(remainder - 0.25) < 0.05) {
            return whole > 0 ? `${whole} ¼` : '¼';
        }
        if (Math.abs(remainder - 0.33) < 0.05) {
            return whole > 0 ? `${whole} ⅓` : '⅓';
        }
        if (Math.abs(remainder - 0.5) < 0.05) {
            return whole > 0 ? `${whole} ½` : '½';
        }
        if (Math.abs(remainder - 0.67) < 0.05) {
            return whole > 0 ? `${whole} ⅔` : '⅔';
        }
        if (Math.abs(remainder - 0.75) < 0.05) {
            return whole > 0 ? `${whole} ¾` : '¾';
        }

        // If no close fraction match, use decimal
        return decimal.toFixed(2);
    };




    return (
        <div className="border rounded-lg p-4 shadow-md bg-white">

            <h3 className="text-xl font-bold mb-2">{recipe.title}</h3>
            <p className="text-gray-600 mb-3">{recipe.description}</p>

            <div className="mb-4 p-3 bg-blue-50 rounded">
                <label className="block text-sm font-medium mb-2">
                    Scale to how many servings?
                </label>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        min="1"
                        value={targetServings}
                        onChange={(e) => setTargetServings(Number(e.target.value))}
                        className="w-20 px-2 py-1 border rounded"
                    />
                    <span className="text-sm text-gray-600">
                        (×{scalingFactor.toFixed(2)} scaling factor)
                    </span>
                </div>
            </div>

            <div className="flex gap-4 text-sm text-gray-500 mb-4">
                <span>Serves: {recipe.servings}</span>
                <span>Prep: {recipe.prepTime}min</span>
                <span>Cook: {recipe.cookTime}min</span>
                <span>Difficulty: {recipe.difficulty}/5</span>
            </div>

            <h4 className="font-semibold mb-2">
                Ingredients {targetServings !== recipe.servings && `(scaled for ${targetServings})`}:
            </h4>
            <ul className="text-sm space-y-1">
                {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex justify-between">
                      <span>
                        <strong>{formatCookingAmount(ingredient.amount, ingredient.unit)} {ingredient.unit}</strong> {getIngredientName(ingredient.ingredientId)}
                          {ingredient.preparation && ` (${ingredient.preparation})`}
                      </span>
                    </li>
                ))}
            </ul>


            <div>
                <h4 className="font-semibold mb-2">Instructions:</h4>
                <ol className="text-sm list-decimal list-inside space-y-1">
                    {recipe.instructions.map((step, index) => (
                        <li key={index}>{step}</li>
                    ))}
                </ol>
            </div>
        </div>
    );
};