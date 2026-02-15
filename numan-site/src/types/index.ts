export interface Pin {
    id: string;
    title: string;
    imageUrl: string; // URL
    category: string;
    affiliateUrl: string; // Affiliate link or blog post URL
    author: string;
    type: 'product' | 'blog';
}

export type Category = "All" | "Fashion" | "Beauty" | "Pet" | "Jewelry" | "Home Decor";
