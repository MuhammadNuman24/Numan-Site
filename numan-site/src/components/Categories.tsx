"use client";

import React from "react";
import { categories } from "@/data/pins";
import { Category } from "@/types";
import clsx from "clsx";

interface CategoriesProps {
    selectedCategory: Category | string;
    onSelectCategory: (category: Category | string) => void;
}

export const Categories: React.FC<CategoriesProps> = ({
    selectedCategory,
    onSelectCategory,
}) => {
    return (
        <div className="flex items-center gap-2 overflow-x-auto px-4 py-4 no-scrollbar mx-auto max-w-[1920px]">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelectCategory(category)}
                    className={clsx(
                        "px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all duration-300",
                        selectedCategory === category
                            ? "bg-black text-white dark:bg-white dark:text-black shadow-md scale-105"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-[#1e1e1e] dark:text-gray-300 dark:hover:bg-[#2a2a2a]"
                    )}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};
