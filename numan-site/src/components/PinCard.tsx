"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Share2, MoreHorizontal } from "lucide-react";
import { Pin } from "@/types";
import clsx from "clsx";
import { motion } from "framer-motion";

interface PinCardProps {
    pin: Pin;
}

export const PinCard: React.FC<PinCardProps> = ({ pin }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative group mb-6 break-inside-avoid rounded-2xl overflow-hidden cursor-zoom-in"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative w-full">
                <Image
                    src={pin.imageUrl}
                    alt={pin.title}
                    width={400} // Approximate width for masonry column
                    height={0} // Allows auto height
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="w-full h-auto object-cover rounded-2xl transition-transform duration-500 ease-in-out group-hover:scale-105"
                    style={{ height: "auto" }} // Maintain aspect ratio
                />

                {/* Overlay on Hover */}
                <div
                    className={clsx(
                        "absolute inset-0 bg-black/40 transition-opacity duration-300 flex flex-col justify-between p-4",
                        isHovered ? "opacity-100" : "opacity-0"
                    )}
                >
                    <div className="flex justify-end gap-2">
                        <button className="bg-red-600 text-white px-4 py-2 rounded-full font-bold hover:bg-red-700 transition-colors">
                            Save
                        </button>
                    </div>

                    <div className="flex justify-between items-center gap-2">
                        <Link
                            href={pin.affiliateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white/90 backdrop-blur-sm p-2 rounded-full text-black hover:bg-white transition-colors flex items-center gap-2 text-sm font-semibold px-4 truncate max-w-[80%]"
                        >
                            {/* <ExternalLink size={16} /> */}
                            <span className="truncate">
                                {pin.type === 'product' ? 'Buy on Amazon' : 'Read More'}
                            </span>
                        </Link>

                        <div className="flex gap-2">
                            <button className="bg-white/90 p-2 rounded-full text-black hover:bg-white transition-colors">
                                <Share2 size={16} />
                            </button>
                            <button className="bg-white/90 p-2 rounded-full text-black hover:bg-white transition-colors">
                                <MoreHorizontal size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Title only visible mostly on mobile or below image on some designs usually Pinterest puts it below */}
            <div className="mt-2 px-1">
                <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100 line-clamp-2 leading-tight">
                    {pin.title}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                    <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-medium">
                        {pin.author.charAt(0)}
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{pin.author}</span>
                </div>
            </div>

        </motion.div>
    );
};
