import { GoogleGenerativeAI } from '@google/generative-ai';
import { UserInputs } from '../types';
import { useAppStore } from '../store/useAppStore';

// Access API key from environment variable
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY?.trim();

if (!API_KEY) {
    console.error('CRITICAL ERROR: VITE_GEMINI_API_KEY is missing or empty.');
    console.error('Please create a .env file in the project root and add VITE_GEMINI_API_KEY=your_key_here');
} else if (/[^\x00-\x7F]/.test(API_KEY)) {
    console.error('CRITICAL ERROR: VITE_GEMINI_API_KEY contains non-ASCII characters.');
    console.error('Please check your .env file. The API key should only contain letters, numbers, and hyphens. Make sure there are no full-width characters (全角文字) or hidden spaces.');
}

const genAI = new GoogleGenerativeAI(API_KEY || '');

export const generateMenuWithGemini = async (inputs: UserInputs): Promise<void> => {
    if (!API_KEY) {
        throw new Error("API Key is missing. Please check your .env file.");
    }

    if (/[^\x00-\x7F]/.test(API_KEY)) {
        throw new Error("API Key contains invalid characters (non-ASCII). Please check your .env file for full-width characters.");
    }

    console.log("Starting menu generation with inputs:", inputs);

    // Debug: List available models to console
    try {
        // Note: listModels might not be available on the helper, so we use the generic client if possible,
        // but for now let's just try a different model or catch the error to show available models if possible.
        // Since we can't easily list models with the simple client in the browser without extra setup,
        // we will try a sequence of likely models.
    } catch (e) {
        console.error("Failed to list models", e);
    }

    let model;
    // Use the current stable model for late 2025
    model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Dynamically construct schema based on mealsPerDay to ensure compliance
    let schemaExample = "";
    if (inputs.mealsPerDay === 'three_meals') {
        schemaExample = `
            "breakfast": { "id": "bf_1", "name": "朝食", ... },
            "lunch": { "id": "ln_1", "name": "昼食", ... },
            "dinner": { "id": "dn_1", "name": "夕食", ... }
        `;
    } else if (inputs.mealsPerDay === 'breakfast_dinner') {
        schemaExample = `
            "breakfast": { "id": "bf_1", "name": "朝食", ... },
            "dinner": { "id": "dn_1", "name": "夕食", ... }
        `;
    } else {
        schemaExample = `
            "dinner": { "id": "dn_1", "name": "夕食", ... }
        `;
    }

    const prompt = `
    あなたは忙しい一人暮らし社会人のための、ダイエットメニュー専門の優秀なシェフです。
    以下のユーザー入力と制約条件に基づき、月曜～金曜（5日間）の献立と買い物リストを作成し、指定されたJSON形式で出力してください。

    【ユーザー入力】
    - 苦手な食材: ${inputs.dislikedIngredients || 'なし'}
    - 冷蔵庫の残り物: ${inputs.fridgeLeftovers || 'なし'}
    - 食事の回数: ${inputs.mealsPerDay} (dinner_only=夕食のみ, breakfast_dinner=朝・夕, three_meals=3食)

    【絶対遵守の制約条件】
    1. **時間:** 全メニュー、準備から完成まで10分以内。ワンパンまたはレンジ調理のみ。
    2. **食材:** 週末にまとめ買いして金曜日まで持つ「長持ち食材」を主役にすること。足が早い食材は避ける。
    3. **目的:** 低糖質・高タンパクなダイエットメニューであること。
       - **1日の総摂取カロリー目安は1500kcal（1食あたり約500kcal）。**
       - **満足感を出すため、必ず「主食（ご飯、オートミール、パンなど）」をメニューに含めること。** おかず単品はNG。
    4. **栄養バランス:** 野菜、きのこ類、海藻類を積極的に取り入れ、ビタミン・ミネラル不足を防ぐ。PFCバランスを考慮する。
    5. **食材の選定:**
       - **「こんにゃく米」などの特殊なダイエット食品や、定義が曖昧な食材は使用しないこと。**
       - どこのスーパーでも売っている一般的な食材（白米、玄米、食パン、オートミールなど）を使用すること。
    6. **入力の反映:**
       - 「苦手な食材」は絶対に使わない。
       - **「冷蔵庫の残り物」を最優先で使い切るメニュー構成にする。**
       - **食事回数の厳守:** ユーザーが選択した回数分のメニューを必ず生成すること。

    6. **買い物リストの計算ロジック:**
       - 生成した全メニューに必要な食材の総量を計算する。
       - そこから「冷蔵庫の残り物」を差し引く。
       - **最終的に「買い足す必要がある量」だけをリストアップする。**

    【出力JSONフォーマット】
    以下のJSONスキーマに従ってください。Markdownのコードブロックは含めず、純粋なJSONのみを返してください。
    
    IMPORTANT: Based on the user's selection (${inputs.mealsPerDay}), your output MUST follow this structure for each day:
    
    {
      "weeklyMenu": {
        "menus": [
          {
            "day": "月曜",
            ${schemaExample}
          }
          // ... 火曜〜金曜
        ]
      },
      "shoppingList": [
        {
          "name": "キャベツ",
          "amount": "1/2個",
          "category": "野菜",
          "checked": false
        }
      ]
    }

    ※ Recipeオブジェクトの構造（各食事共通）:
    {
      "id": string,
      "name": string,
      "time": number,
      "calories": number,
      "pfc": { "p": number, "f": number, "c": number },
      "ingredients": [{ "name": string, "amount": string }],
      "steps": string[]
    }
    
    ※ shoppingListのcategoryは "野菜", "肉・魚", "その他" のいずれか。
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Remove markdown code blocks if present
        const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();

        const data = JSON.parse(jsonString);

        // Validation: Ensure lunch exists if three_meals was requested
        if (inputs.mealsPerDay === 'three_meals') {
            const missingLunch = data.weeklyMenu.menus.some((m: any) => !m.lunch);
            if (missingLunch) {
                console.warn("AI failed to generate lunch for some days. Retrying or warning...");
                // Ideally we would retry here, but for now let's just log it and maybe throw to trigger a retry by user?
                // Or we can manually patch it? No, let's throw to ensure quality.
                throw new Error("AIが昼食メニューの生成に失敗しました。もう一度お試しください。");
            }
        }

        // Update store
        useAppStore.getState().setWeeklyMenu(data.weeklyMenu);
        useAppStore.getState().setShoppingList(data.shoppingList);

    } catch (error) {
        console.error("Gemini API Error:", error);
        throw error;
    }
};
