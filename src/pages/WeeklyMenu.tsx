
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/ui/Button';
import { ChevronRight, Home } from 'lucide-react';
import { generateMenuWithGemini } from '../lib/gemini';

const WeeklyMenu: React.FC = () => {
    const navigate = useNavigate();
    const { weeklyMenu, userInputs, setLoading } = useAppStore();

    const handleRegenerate = async () => {
        if (!window.confirm('現在のメニューを破棄して再生成しますか？')) return;

        setLoading(true);
        try {
            await generateMenuWithGemini(userInputs);
        } catch (error) {
            console.error(error);
            alert('再生成に失敗しました。');
        } finally {
            setLoading(false);
        }
    };

    if (!weeklyMenu) {
        return (
            <div className="p-6 text-center">
                <p className="mb-4">メニューがまだ作成されていません。</p>
                <Button onClick={() => navigate('/')}>ホームに戻る</Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full min-h-screen bg-muji-bg relative">
            {/* Header */}
            <div className="p-4 flex items-center justify-between bg-muji-bg sticky top-0 z-10">
                <div className="w-8" /> {/* Spacer */}
                <h1 className="text-lg font-bold text-muji-text">今週の夕食（月〜金）</h1>
                <button onClick={() => navigate('/')} className="flex flex-col items-center justify-center p-1 -mr-2 text-muji-text hover:bg-gray-100 rounded-lg transition-colors">
                    <Home size={20} />
                    <span className="text-[10px] font-bold leading-none mt-0.5">TOP</span>
                </button>
            </div>


            <div className="flex-1 p-4 pb-24 overflow-y-auto">
                <div className="bg-white rounded-xl shadow-sm divide-y divide-gray-100">
                    {weeklyMenu.menus.map((dailyMenu, index) => (
                        <div key={index} className="p-4">
                            <h2 className="text-sm font-bold text-muji-text mb-2">{dailyMenu.day}</h2>
                            <div className="space-y-2">
                                {/* Breakfast (if exists) */}
                                {dailyMenu.breakfast && (
                                    <div
                                        className="flex items-center justify-between group cursor-pointer"
                                        onClick={() => dailyMenu.breakfast && navigate(`/recipe/${dailyMenu.breakfast.id}`)}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <span className="text-xs text-muji-gray w-6">朝：</span>
                                            <span className="text-sm text-muji-text">{dailyMenu.breakfast.name}</span>
                                        </div>
                                        <ChevronRight size={16} className="text-gray-300" />
                                    </div>
                                )}

                                {/* Lunch (if exists) */}
                                {dailyMenu.lunch && (
                                    <div
                                        className="flex items-center justify-between group cursor-pointer"
                                        onClick={() => dailyMenu.lunch && navigate(`/recipe/${dailyMenu.lunch.id}`)}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <span className="text-xs text-muji-gray w-6">昼：</span>
                                            <span className="text-sm text-muji-text">{dailyMenu.lunch.name}</span>
                                        </div>
                                        <ChevronRight size={16} className="text-gray-300" />
                                    </div>
                                )}

                                {/* Dinner */}
                                <div
                                    className="flex items-center justify-between group cursor-pointer"
                                    onClick={() => navigate(`/recipe/${dailyMenu.dinner.id}`)}
                                >
                                    <div className="flex items-center space-x-2">
                                        <span className="text-xs text-muji-gray w-6">夕：</span>
                                        <span className="text-sm text-muji-text">{dailyMenu.dinner.name}</span>
                                    </div>
                                    <ChevronRight size={16} className="text-gray-300" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="absolute bottom-8 left-0 right-0 px-6 space-y-3">
                <Button
                    fullWidth
                    variant="outline"
                    onClick={() => navigate('/shopping-list')}
                    className="bg-white shadow-sm py-3 rounded-full border-none text-sm"
                >
                    買い物リストを見る
                </Button>
                <button
                    onClick={handleRegenerate}
                    className="w-full text-center text-xs text-muji-gray underline py-2"
                >
                    メニューを再生成する
                </button>
            </div>
        </div>
    );
};

export default WeeklyMenu;
