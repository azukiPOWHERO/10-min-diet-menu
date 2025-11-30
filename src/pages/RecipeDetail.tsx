import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/ui/Button';
import { ChevronLeft } from 'lucide-react';
import { Recipe } from '../types';

const RecipeDetail: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { weeklyMenu, startTimer } = useAppStore();

    // Find recipe by ID from the weekly menu
    const recipe = useMemo(() => {
        if (!weeklyMenu) return null;
        for (const day of weeklyMenu.menus) {
            if (day.breakfast?.id === id) return { ...day.breakfast, day: day.day } as Recipe & { day: string };
            if (day.lunch?.id === id) return { ...day.lunch, day: day.day } as Recipe & { day: string };
            if (day.dinner.id === id) return { ...day.dinner, day: day.day } as Recipe & { day: string };
        }
        return null;
    }, [weeklyMenu, id]);

    if (!recipe) {
        return <div className="p-6">Recipe not found</div>;
    }

    return (
        <div className="flex flex-col h-full min-h-screen bg-muji-bg relative">
            {/* Header */}
            <div className="p-4 flex items-center bg-muji-bg sticky top-0 z-10">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-muji-text">
                    <ChevronLeft size={24} />
                </button>
                <h1 className="text-sm font-bold text-muji-text truncate ml-2">
                    {recipe.day}曜：{recipe.name}
                </h1>
            </div>

            <div className="flex-1 p-6 pb-24 overflow-y-auto">
                {/* Info Card */}
                <div className="bg-muji-bg mb-6 space-y-2 text-sm text-muji-text">
                    <p>調理時間：{recipe.time}分 / カロリー：約{recipe.calories}kcal</p>
                    <p>
                        PFCバランス：P(タンパク質) {recipe.pfc.p}g /
                        F(脂質) {recipe.pfc.f}g /
                        C(炭水化物) {recipe.pfc.c}g
                    </p>
                </div>

                {/* Ingredients */}
                <div className="mb-6">
                    <h2 className="font-bold text-muji-text mb-2">材料（1人分）</h2>
                    <div className="bg-white rounded-lg p-4 shadow-sm space-y-2">
                        {recipe.ingredients.map((ing, idx) => (
                            <div key={idx} className="flex justify-between text-sm border-b border-gray-100 last:border-0 pb-1 last:pb-0">
                                <span>{ing.name}</span>
                                <span>{ing.amount}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Steps */}
                <div className="mb-6">
                    <h2 className="font-bold text-muji-text mb-2">作り方</h2>
                    <div className="bg-white rounded-lg p-4 shadow-sm space-y-4">
                        {recipe.steps.map((step, idx) => (
                            <div key={idx} className="text-sm leading-relaxed">
                                <span className="font-bold mr-1">{idx + 1}.</span> {step}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Timer Button */}
            <div className="absolute bottom-8 left-0 right-0 px-6">
                <Button
                    fullWidth
                    onClick={startTimer}
                    className="bg-white text-muji-text shadow-md py-4 rounded-full border border-muji-border"
                >
                    10分タイマー開始
                </Button>
            </div>
        </div>
    );
};

export default RecipeDetail;
