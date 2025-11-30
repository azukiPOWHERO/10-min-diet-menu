import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    className,
    variant = 'primary',
    fullWidth = false,
    children,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muji-gray disabled:pointer-events-none disabled:opacity-50";

    const variants = {
        primary: "bg-white text-muji-text shadow-sm hover:bg-gray-50 border border-muji-border", // 画像の「今週の献立を作成する」ボタンは白背景っぽい
        secondary: "bg-muji-text text-white hover:bg-opacity-90", // 濃い色のボタン用
        outline: "border border-muji-text bg-transparent hover:bg-gray-100 text-muji-text",
    };

    // 画像を見ると、「今週の献立を作成する」は白背景で少し影があるように見える、あるいは薄いベージュ？
    // 画像一番左のボタンは白っぽく見える。
    // 一方、選択肢（夕食のみ等）は選択されると濃い色になる。

    return (
        <button
            className={cn(
                baseStyles,
                variants[variant],
                fullWidth && "w-full",
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};
