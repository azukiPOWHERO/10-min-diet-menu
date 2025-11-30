import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/ui/Button';
import { Check, ChevronLeft, Home } from 'lucide-react';

const ShoppingList: React.FC = () => {
    const navigate = useNavigate();
    const { shoppingList, toggleShoppingItem } = useAppStore();

    const categories = ['野菜', '肉・魚', 'その他'] as const;

    // Group items by category
    const groupedItems = categories.reduce((acc, category) => {
        acc[category] = shoppingList.filter(item => item.category === category);
        return acc;
    }, {} as Record<string, typeof shoppingList>);

    return (
        <div className="flex flex-col h-full min-h-screen bg-muji-bg relative">
            {/* Header */}
            <div className="p-4 flex items-center justify-between bg-muji-bg sticky top-0 z-10">
                <button onClick={() => navigate('/menu')} className="p-2 -ml-2 text-muji-text">
                    <ChevronLeft size={24} />
                </button>
                <h1 className="text-lg font-bold text-muji-text">買い物リスト（グラム指定）</h1>
                <button onClick={() => navigate('/')} className="flex flex-col items-center justify-center p-1 -mr-2 text-muji-text hover:bg-gray-100 rounded-lg transition-colors">
                    <Home size={20} />
                    <span className="text-[10px] font-bold leading-none mt-0.5">TOP</span>
                </button>
            </div>

            <div className="flex-1 p-4 pb-24 overflow-y-auto">
                <div className="bg-white rounded-xl shadow-sm p-6 space-y-8">
                    {categories.map(category => (
                        <div key={category}>
                            <h2 className="text-sm font-bold text-muji-text mb-3">【{category}】</h2>
                            <div className="space-y-3">
                                {groupedItems[category].map((item, index) => {
                                    // Find original index in the main list to toggle correctly
                                    const originalIndex = shoppingList.findIndex(i => i === item);

                                    return (
                                        <div
                                            key={`${item.name}-${index}`}
                                            className="flex items-center space-x-3 cursor-pointer"
                                            onClick={() => toggleShoppingItem(originalIndex)}
                                        >
                                            <div className={`
                        w-5 h-5 rounded border flex items-center justify-center transition-colors
                        ${item.checked
                                                    ? 'bg-muji-text border-muji-text'
                                                    : 'border-muji-gray bg-white'}
                      `}>
                                                {item.checked && <Check size={14} className="text-white" />}
                                            </div>
                                            <span className={`text-sm ${item.checked ? 'text-gray-400 line-through' : 'text-muji-text'}`}>
                                                {item.name} {item.amount}
                                            </span>
                                        </div>
                                    );
                                })}
                                {groupedItems[category].length === 0 && (
                                    <p className="text-xs text-gray-400">なし</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Navigation Button */}
            <div className="absolute bottom-8 left-0 right-0 px-6">
                <Button
                    fullWidth
                    variant="outline"
                    onClick={() => navigate('/menu')}
                    className="bg-white shadow-sm py-4 rounded-full"
                >
                    レシピ一覧を見る
                </Button>
            </div>
        </div>
    );
};

export default ShoppingList;
