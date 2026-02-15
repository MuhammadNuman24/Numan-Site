"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";

export default function Contact() {
    return (
        <div className="min-h-screen bg-white transition-colors duration-300">
            <Navbar onSearch={() => { }} />
            <main className="pt-24 px-4 container mx-auto max-w-2xl">
                <h1 className="text-4xl font-bold mb-8 text-center text-gray-900">Contact Us</h1>
                <div className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100">
                    <form className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-700">Name</label>
                            <input type="text" id="name" className="w-full p-3 rounded-lg border border-gray-200 bg-white focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Your Name" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-700">Email</label>
                            <input type="email" id="email" className="w-full p-3 rounded-lg border border-gray-200 bg-white focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="your@email.com" />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium mb-2 text-gray-700">Message</label>
                            <textarea id="message" rows={5} className="w-full p-3 rounded-lg border border-gray-200 bg-white focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="How can we help?"></textarea>
                        </div>
                        <button type="button" className="w-full bg-primary text-white font-bold py-3 rounded-full hover:bg-primary-hover transition-colors">
                            Send Message
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
}
