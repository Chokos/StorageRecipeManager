import {IngredientCategory,MeasurementUnit}   from "./common.ts";


export interface IIngredient {

    id: string;
    name: string;
    category:IngredientCategory;
}

export interface IRecipeIngredient{
    ingredientId:string;
    amount: number;
    unit:MeasurementUnit;
    preparation?:string;
}

export interface IRecipe {
    id: string;
    title: string;                    // "Classic Pancakes"
    description: string;              // Short description
    servings: number;                 // Original serving size - crucial for scaling!
    prepTime: number;                 // In minutes
    cookTime: number;                 // In minutes
    difficulty: 1 | 2 | 3 | 4 | 5;    // Union type - only these exact numbers
    ingredients: IRecipeIngredient[];   // Array of our RecipeIngredients
    instructions: string[];           // Array of step-by-step instructions
    tags: string[];                   // ["breakfast", "easy", "vegetarian"]
    createdAt: Date;                  // When recipe was added
}