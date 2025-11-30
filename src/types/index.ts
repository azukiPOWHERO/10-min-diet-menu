export interface Ingredient {
    name: string;
    amount: string; // e.g., "200g", "1/2個"
}

export interface Recipe {
    id: string;
    name: string;
    time: number; // minutes, usually 10
    calories: number;
    pfc: {
        p: number;
        f: number;
        c: number;
    };
    ingredients: Ingredient[];
    steps: string[];
}

export interface DailyMenu {
    day: string; // "月曜", "火曜", etc.
    breakfast?: Recipe;
    lunch?: Recipe;
    dinner: Recipe;
}

export interface WeeklyMenu {
    menus: DailyMenu[];
}

export interface ShoppingItem {
    name: string;
    amount: string;
    category: '野菜' | '肉・魚' | 'その他';
    checked: boolean;
}

export interface UserInputs {
    dislikedIngredients: string;
    fridgeLeftovers: string;
    mealsPerDay: 'dinner_only' | 'breakfast_dinner' | 'three_meals';
}
