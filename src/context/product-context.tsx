"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

export type ProductType = 'single' | 'pack';

export interface Product {
    id: string;
    title: string;
    price: string;
    priceNum: number;
    type: ProductType;
    image: string;
    videoUrl?: string;
    colors?: { name: string; hex: string }[];
    isNew?: boolean;
    description?: string;
    affiliateEnabled: boolean;
    salesCount?: number;
    showSalesCount?: boolean;
    isFreeShipping?: boolean;
}

export interface HeroSlide {
    id: string;
    image: string;
    title?: string;
}

type ProductContextType = {
    products: Product[]
    heroSlides: HeroSlide[]
    addProduct: (product: Product) => void
    updateSlider: (slides: HeroSlide[]) => void
    toggleAffiliate: (id: string) => void
    deleteProduct: (id: string) => void
}

const ProductContext = createContext<ProductContextType | undefined>(undefined)

// Initial Dummy Data Seeding
export const INITIAL_PRODUCTS: Product[] = [
    { id: '1', title: "Hijab Soie de Médine - Beige", price: "150 DH", priceNum: 150, type: 'single', image: "/id.jpg", isNew: true, affiliateEnabled: true, salesCount: 85, showSalesCount: true },
    { id: '2', title: "Hijab Crêpe Premium - Noir", price: "170 DH", priceNum: 170, type: 'single', image: "/id.jpg", isNew: true, affiliateEnabled: true, salesCount: 62, showSalesCount: true },
    { id: '3', title: "Hijab Soie de Médine - Taupe", price: "150 DH", priceNum: 150, type: 'single', image: "/id.jpg", isNew: false, affiliateEnabled: true, salesCount: 45 },
    { id: '4', title: "Hijab Crêpe Premium - Blanc", price: "170 DH", priceNum: 170, type: 'single', image: "/id.jpg", isNew: false, affiliateEnabled: true, salesCount: 30 },
    { id: '5', title: "Hijab Jersey Luxe - Chocolat", price: "140 DH", priceNum: 140, type: 'single', image: "/id.jpg", isNew: false, affiliateEnabled: true, salesCount: 78, showSalesCount: true },
    { id: '6', title: "Hijab Mousseline - Rose Poudré", price: "130 DH", priceNum: 130, type: 'single', image: "/id.jpg", isNew: false, affiliateEnabled: true, salesCount: 25 },
    { id: '7', title: "Pack Essentiel - 3 Pièces", price: "399 DH", priceNum: 399, type: 'pack', image: "/id.jpg", isNew: true, affiliateEnabled: false, salesCount: 88, showSalesCount: true, isFreeShipping: true },
    { id: '8', title: "Coffret Cadeau Prestige", price: "550 DH", priceNum: 550, type: 'pack', image: "/id.jpg", isNew: false, affiliateEnabled: false, salesCount: 50, isFreeShipping: true },
]

const INITIAL_SLIDES: HeroSlide[] = [
    { id: '1', image: "/id.jpg", title: "L'Élégance Modeste" },
    { id: '2', image: "/id.jpg", title: "Nouvelle Collection" },
]

export function ProductProvider({ children }: { children: React.ReactNode }) {
    // Start with empty to avoid hydration mismatch if we render list, 
    // but here we will fetch quickly.
    const [products, setProducts] = useState<Product[]>([])
    const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([])
    const [isLoaded, setIsLoaded] = useState(false) // Track if initial load is done

    // 1. Load from Storage (Mount only)
    useEffect(() => {
        const savedProducts = localStorage.getItem("products")
        const savedSlides = localStorage.getItem("hero-slides")

        if (savedProducts) {
            try {
                setProducts(JSON.parse(savedProducts))
            } catch (e) {
                console.error("Failed to parse products", e)
                setProducts(INITIAL_PRODUCTS)
            }
        } else {
            // Seed defaults
            setProducts(INITIAL_PRODUCTS)
            localStorage.setItem("products", JSON.stringify(INITIAL_PRODUCTS))
        }

        if (savedSlides) {
            try {
                setHeroSlides(JSON.parse(savedSlides))
            } catch (e) {
                setHeroSlides(INITIAL_SLIDES)
            }
        } else {
            setHeroSlides(INITIAL_SLIDES)
            localStorage.setItem("hero-slides", JSON.stringify(INITIAL_SLIDES))
        }

        setIsLoaded(true)
    }, [])

    // 2. Save to Storage on every change
    useEffect(() => {
        // Only save if we have actually loaded the data to avoid overwriting with empty [] on first render
        if (isLoaded && products.length > 0) {
            localStorage.setItem("products", JSON.stringify(products))
        }
    }, [products, isLoaded])

    useEffect(() => {
        if (isLoaded && heroSlides.length > 0) {
            localStorage.setItem("hero-slides", JSON.stringify(heroSlides))
        }
    }, [heroSlides, isLoaded])


    const addProduct = (product: Product) => {
        setProducts((prev) => [...prev, product])
    }

    const deleteProduct = (id: string) => {
        setProducts((prev) => prev.filter(p => p.id !== id))
    }

    const updateSlider = (slides: HeroSlide[]) => {
        setHeroSlides(slides)
    }

    const toggleAffiliate = (id: string) => {
        setProducts((prev) => prev.map(p =>
            p.id === id ? { ...p, affiliateEnabled: !p.affiliateEnabled } : p
        ))
    }

    return (
        <ProductContext.Provider value={{ products, heroSlides, addProduct, updateSlider, toggleAffiliate, deleteProduct }}>
            {children}
        </ProductContext.Provider>
    )
}

export const useProducts = () => {
    const context = useContext(ProductContext)
    if (!context) {
        throw new Error("useProducts must be used within a ProductProvider")
    }
    return context
}
