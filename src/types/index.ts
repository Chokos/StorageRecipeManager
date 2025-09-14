//export all common types from pantry,recipe,common
export * from "./common";
export * from "./recipe";
export * from "./pantry";
//reason  i did this file is i show that you can just import later only this staff and have it all together for single import ussage
//pretty nice trick index.cs is like a barrel that i save everything and re-export them where i need them in any component
// import { IngredientCategory, IRecipe, IPantryItem } from './types';