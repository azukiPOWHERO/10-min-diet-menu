import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { generateMenuWithGemini } from '../lib/gemini';

const Home: React.FC = () => {
    const navigate = useNavigate();
    const { userInputs, setUserInputs, setLoading } = useAppStore();

    const handleGenerate = async () => {
        setLoading(true);
        try {
            // API call (mock for now)
            await generateMenuWithGemini(userInputs);
            // Navigate to menu page after generation
            navigate('/menu');
        } catch (error) {
            console.error('Failed to generate menu:', error);
            alert('メニューの作成に失敗しました。もう一度お試しください。');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full min-h-screen p-6 relative">
            {/* Header */}
            <header className="mt-8 mb-8 text-center">
                <h1 className="text-2xl font-bold text-muji-text tracking-wide">
                    10分ダイエット献立
                </h1>
            </header>

            {/* Form */}
            <div className="flex-1 space-y-8">
                {/* Disliked Ingredients */}
                <Input
                    label="苦手な食材を入力（例：パクチー、レバー）"
                    placeholder=""
                    value={userInputs.dislikedIngredients}
                    onChange={(e) => setUserInputs({ ...userInputs, dislikedIngredients: e.target.value })}
                />

                {/* Fridge Leftovers */}
                <Textarea
                    label="冷蔵庫の残り物を入力（例：大根1/4本、卵2個）"
                    placeholder=""
                    value={userInputs.fridgeLeftovers}
                    onChange={(e) => setUserInputs({ ...userInputs, fridgeLeftovers: e.target.value })}
                />

                {/* Meals Selection */}
                <div className="space-y-2">
                    <label className="block text-sm font-bold text-muji-text mb-2">
                        食事の回数を選択
                    </label>
                    <div className="grid grid-cols-3 gap-0 bg-white rounded-full p-1 shadow-sm">
                        <button
                            className={`py-2 text-sm rounded-full transition-all ${userInputs.mealsPerDay === 'dinner_only'
                                ? 'bg-muji-text text-white shadow-md'
                                : 'text-muji-gray hover:bg-gray-50'
                                }`}
                            onClick={() => setUserInputs({ ...userInputs, mealsPerDay: 'dinner_only' })}
                        >
                            夕食のみ
                        </button>
                        <button
                            className={`py-2 text-sm rounded-full transition-all ${userInputs.mealsPerDay === 'breakfast_dinner'
                                ? 'bg-muji-text text-white shadow-md'
                                : 'text-muji-gray hover:bg-gray-50'
                                }`}
                            onClick={() => setUserInputs({ ...userInputs, mealsPerDay: 'breakfast_dinner' })}
                        >
                            朝・夕
                        </button>
                        <button
                            className={`py-2 text-sm rounded-full transition-all ${userInputs.mealsPerDay === 'three_meals'
                                ? 'bg-muji-text text-white shadow-md'
                                : 'text-muji-gray hover:bg-gray-50'
                                }`}
                            onClick={() => setUserInputs({ ...userInputs, mealsPerDay: 'three_meals' })}
                        >
                            3食
                        </button>
                    </div>
                </div>
            </div>

            {/* Generate Button */}
            <div className="mt-8 mb-8">
                <Button
                    fullWidth
                    onClick={handleGenerate}
                    className="bg-white text-muji-text shadow-md hover:bg-gray-50 py-4 text-base font-bold rounded-full border-none"
                >
                    今週の献立を作成する
                </Button>
            </div>

            {/* Loading Overlay */}
            {useAppStore.getState().isLoading && <LoadingOverlay />}
        </div>
    );
};

const LoadingOverlay = () => (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/90 backdrop-blur-sm">
        <div className="flex flex-col items-center space-y-6">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-muji-border border-t-muji-text rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl">🍳</span>
                </div>
            </div>
            <div className="text-center space-y-2">
                <p className="text-lg font-bold text-muji-text animate-pulse">AIシェフが献立を考えています...</p>
                <p className="text-sm text-muji-gray">冷蔵庫の中身を確認中...</p>
            </div>
        </div>
    </div>
);

export default Home;
