"use client";

import React, { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { MasonryGrid } from "@/components/MasonryGrid";
import { mockPins } from "@/data/pins";

export default function Blogs() {
    const [searchQuery, setSearchQuery] = useState("");

    const blogPins = useMemo(() => {
        return mockPins.filter((pin) => {
            const isBlog = pin.type === 'blog';
            const matchesSearch = pin.title.toLowerCase().includes(searchQuery.toLowerCase());
            return isBlog && matchesSearch;
        });
    }, [searchQuery]);

    return (
        <div className="min-h-screen bg-white transition-colors duration-300">
            <Navbar onSearch={setSearchQuery} />
            <main className="pt-24 px-4 container mx-auto">
                <h1 className="text-3xl font-bold mb-8 px-4 text-gray-900">Latest Blogs</h1>

                {blogPins.length > 0 ? (
                    <MasonryGrid pins={blogPins} />
                ) : (
                    <div className="text-center py-20 text-gray-500">
                        No blogs found matching your search.
                    </div>
                )}
            </main>
        </div>
    );
}
