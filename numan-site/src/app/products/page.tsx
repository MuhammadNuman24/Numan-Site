"use client";

import React, { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { MasonryGrid } from "@/components/MasonryGrid";
import { mockPins } from "@/data/pins";
import { Category } from "@/types";

export default function Products() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<Category | string>("All");

    const productCategories = ["All", "Fashion", "Beauty", "Pet", "Jewelry", "Home Decor"];

    const productPins = useMemo(() => {
        return mockPins.filter((pin) => {
            const isProduct = pin.type === 'product';
            const matchesSearch = pin.title.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === "All" || pin.category === selectedCategory;

            return isProduct && matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    return (
        <div className="min-h-screen bg-white transition-colors duration-300">
            <Navbar onSearch={setSearchQuery} />
            <main className="pt-24 px-4 container mx-auto">
                <h1 className="text-3xl font-bold mb-4 px-4 text-gray-900">Shop Products</h1>

                <div className="mb-8 sticky top-[72px] z-40 bg-white/95 backdrop-blur py-2 -mx-4 px-4 transition-colors duration-300 border-b border-gray-50">
                    <div className="flex items-center gap-2 overflow-x-auto px-4 py-4 no-scrollbar mx-auto max-w-[1920px]">
                        {productCategories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all duration-300 ${selectedCategory === category
                                        ? "bg-black text-white shadow-md scale-105"
                                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {productPins.length > 0 ? (
                    <MasonryGrid pins={productPins} />
                ) : (
                    <div className="text-center py-20 text-gray-500">
                        No products found matching your search.
                    </div>
                )}
            </main>
        </div>
    );
}
