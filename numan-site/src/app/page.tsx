"use client";

import React, { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Categories } from "@/components/Categories";
import { MasonryGrid } from "@/components/MasonryGrid";
import { mockPins } from "@/data/pins";
import { Category } from "@/types";

export default function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<Category | string>("All");

    const filteredPins = useMemo(() => {
        return mockPins.filter((pin) => {
            const matchesSearch = pin.title
                .toLowerCase()
                .includes(searchQuery.toLowerCase());
            const matchesCategory =
                selectedCategory === "All" || pin.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    return (
        <div className="min-h-screen bg-white transition-colors duration-300">
            <Navbar onSearch={setSearchQuery} />

            <main className="pt-24 px-4 container mx-auto">
                <div className="mb-8 sticky top-[72px] z-40 bg-white/95 backdrop-blur py-2 -mx-4 px-4 transition-colors duration-300 border-b border-gray-50">
                    <Categories
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                    />
                </div>

                {filteredPins.length > 0 ? (
                    <div className="mx-auto">
                        <MasonryGrid pins={filteredPins} />
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                        <h2 className="text-2xl font-bold text-gray-800">
                            No results found
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Try adjusting your search or category filter.
                        </p>
                    </div>
                )}
            </main>
        </div>
    );
}
