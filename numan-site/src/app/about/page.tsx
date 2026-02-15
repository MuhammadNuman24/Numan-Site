"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";

export default function About() {
    return (
        <div className="min-h-screen bg-white transition-colors duration-300">
            <Navbar onSearch={() => { }} />
            <main className="pt-24 px-4 container mx-auto max-w-4xl">
                <h1 className="text-4xl font-bold mb-6 text-center text-gray-900">About Us</h1>
                <div className="prose mx-auto text-lg leading-relaxed text-gray-700">
                    <p className="mb-4">
                        Welcome to our curated collection of lifestyle inspiration. We are dedicated to bringing you the best in fashion, home decor, beauty, and more.
                    </p>
                    <p className="mb-4">
                        Our mission is to help you discover beautiful things that spark joy and creativity in your daily life. Whether you're looking for the perfect outfit, a cozy addition to your home, or the latest tech gadget, we've got you covered.
                    </p>
                    <p>
                        We participate in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for us to earn fees by linking to Amazon.com and affiliated sites.
                    </p>
                </div>
            </main>
        </div>
    );
}
