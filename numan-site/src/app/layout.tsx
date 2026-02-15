import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import clsx from "clsx";

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-outfit",
});

export const metadata: Metadata = {
    title: "My Pinterest Clone",
    description: "A personal collection of blogs and affiliate products.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={clsx(
                    outfit.variable,
                    "antialiased font-sans bg-white text-gray-900"
                )}
            >
                {children}
            </body>
        </html>
    );
}
