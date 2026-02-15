"use client";

import React from "react";
import { Pin } from "@/types";
import { PinCard } from "./PinCard";

interface MasonryGridProps {
    pins: Pin[];
}

export const MasonryGrid: React.FC<MasonryGridProps> = ({ pins }) => {
    return (
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4 mx-auto max-w-[1920px] px-4 pb-20">
            {pins.map((pin) => (
                <div key={pin.id} className="break-inside-avoid">
                    <PinCard pin={pin} />
                </div>
            ))}
        </div>
    );
};
