"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Bell, MessageCircle, Menu } from "lucide-react";

interface NavbarProps {
    onSearch: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearch }) => {
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
        onSearch(e.target.value);
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 dark:bg-[#121212]/80 dark:border-gray-800 transition-colors duration-300">
            <div className="max-w-[1920px] mx-auto px-4 py-4 flex items-center justify-between gap-4">
                {/* Logo */}
                <Link href="/" className="flex-shrink-0">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl hover:scale-105 transition-transform duration-200">
                        N
                    </div>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-6 font-medium text-base">
                    <Link href="/" className="hover:text-primary transition-colors">
                        Home
                    </Link>
                    <Link href="/about" className="hover:text-primary transition-colors">
                        About Us
                    </Link>
                    <Link href="/contact" className="hover:text-primary transition-colors">
                        Contact Us
                    </Link>
                    <Link href="/blogs" className="hover:text-primary transition-colors">
                        Blogs
                    </Link>
                    <Link href="/products" className="hover:text-primary transition-colors">
                        Products
                    </Link>
                    <Link href="/create" className="px-4 py-2 bg-black text-white rounded-full dark:bg-white dark:text-black hover:opacity-90 transition-opacity">
                        Create
                    </Link>
                </div>

                {/* Search Bar */}
                <div className="flex-1 max-w-2xl relative group hidden lg:block">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-primary transition-colors">
                        <Search size={20} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search for ideas..."
                        value={searchQuery}
                        onChange={handleSearchChange}
                        className="w-full bg-gray-100 dark:bg-[#1e1e1e] text-gray-900 dark:text-gray-100 rounded-full py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 placeholder:text-gray-400"
                    />
                </div>

                {/* Icons / Profile */}
                <div className="flex items-center gap-2 md:gap-4 flex-shrink-0 text-gray-500 dark:text-gray-400">
                    <button className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors relative">
                        <Bell size={24} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-[#121212]"></span>
                    </button>
                    <button className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors hidden sm:block">
                        <MessageCircle size={24} />
                    </button>
                    <button className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center font-bold text-gray-700 dark:text-gray-200 hover:scale-105 transition-transform">
                        U
                    </button>
                    <button className="p-2 md:hidden hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                        <Menu size={24} />
                    </button>
                </div>
            </div>
        </nav>
    );
};
