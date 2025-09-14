// Common Types of  storage recipe Tracker
// i will probably use Enums for safety + autoComplete and to eliminate typos

export enum IngredientCategory{
    VEGETABLES ='vegetables',
    FRUITS ='fruits',
    DAIRY ='dairy',
    MEAT = 'meat',
    GRAINS ='grains',
    SPICES ='spices',
    BAKING = 'baking',
    CONDIMENTS = 'condiments',
    CANNED = 'canned',
    FROZEN = 'frozen',
    OTHER = 'other'
}

export enum MeasurementUnit {
    // Volume
    CUP = 'cup',
    TABLESPOON = 'tbsp',
    TEASPOON = 'tsp',
    FLUID_OUNCE = 'fl oz',

    // Weight
    GRAM = 'g',
    POUND = 'lb',
    OUNCE = 'oz',

    // Count
    PIECE = 'piece',
    CLOVE = 'clove',        // garlic cloves
    BUNCH = 'bunch',        // bunch of cilantro

    // Cooking-specific
    PINCH = 'pinch',        // pinch of salt
    TO_TASTE = 'to taste'   // salt to taste
}

// want to implement conversion logic since this is only front end i might as well implement it here and then when i introduce back-end remove it
