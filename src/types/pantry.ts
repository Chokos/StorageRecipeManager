import {MeasurementUnit}   from "./common.ts";



export interface IPantryItem{
    id: string;
    ingredientId: string;        //link
    amount: number;
    unit: MeasurementUnit;
    expirationDate?: Date;       // Optional(?) - not all items expire
    purchaseDate: Date;          // When we bought it
    location?: string;           // "fridge", "pantry", "freezer"(?)
}

export interface IShoppingListItem {
    id: string;
    ingredientId: string;
    amount: number;
    unit: MeasurementUnit;
    isCompleted: boolean;
    addedAt: Date;
}