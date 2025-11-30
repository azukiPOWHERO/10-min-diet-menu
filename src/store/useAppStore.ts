import { create } from 'zustand';
import { UserInputs, WeeklyMenu, ShoppingItem } from '../types';

interface AppState {
    userInputs: UserInputs;
    weeklyMenu: WeeklyMenu | null;
    shoppingList: ShoppingItem[];
    isLoading: boolean;
    timerRemaining: number;
    isTimerRunning: boolean;

    setUserInputs: (inputs: UserInputs) => void;
    setWeeklyMenu: (menu: WeeklyMenu) => void;
    setShoppingList: (list: ShoppingItem[]) => void;
    setLoading: (loading: boolean) => void;
    toggleShoppingItem: (index: number) => void;
    startTimer: () => void;
    stopTimer: () => void;
    tickTimer: () => void;
}

export const useAppStore = create<AppState>((set) => ({
    userInputs: {
        dislikedIngredients: '',
        fridgeLeftovers: '',
        mealsPerDay: 'dinner_only',
    },
    weeklyMenu: null,
    shoppingList: [],
    isLoading: false,
    timerRemaining: 600, // 10 minutes in seconds
    isTimerRunning: false,

    setUserInputs: (inputs) => set({ userInputs: inputs }),
    setWeeklyMenu: (menu) => set({ weeklyMenu: menu }),
    setShoppingList: (list) => set({ shoppingList: list }),
    setLoading: (loading) => set({ isLoading: loading }),
    toggleShoppingItem: (index) => set((state) => {
        const newList = [...state.shoppingList];
        newList[index].checked = !newList[index].checked;
        return { shoppingList: newList };
    }),
    startTimer: () => set({ isTimerRunning: true, timerRemaining: 600 }),
    stopTimer: () => set({ isTimerRunning: false }),
    tickTimer: () => set((state) => ({
        timerRemaining: state.timerRemaining > 0 ? state.timerRemaining - 1 : 0
    })),
}));
