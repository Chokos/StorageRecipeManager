import React from 'react';
import { RecipeCard } from './components/RecipeCard';
import { mockRecipe, mockIngredients } from './data/mockData';

const App: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
                    Recipe Scaler App
                </h1>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <RecipeCard
                        recipe={mockRecipe}
                        ingredients={mockIngredients}  // Now we pass both!
                    />
                </div>
            </div>
        </div>
    );
};

export default App;
