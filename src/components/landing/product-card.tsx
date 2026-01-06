"use client"

import { useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useCurrency } from "@/context/currency-context"
import { useTranslation } from "react-i18next"
import { Product } from "@/context/product-context"
import { useCart } from "@/context/cart-context"

interface ProductCardProps {
    product: Product
}

export function ProductCard({ product }: ProductCardProps) {
    const { currency } = useCurrency()
    const { t } = useTranslation()

    const price = product.priceNum

    // Debug Log as requested
    console.log('Current Currency:', currency, 'Base Price:', price);

    // Explicit Calculation Logic as requested
    const displayPrice = useMemo(() => {
        if (currency === 'USD') return (price * 0.1).toFixed(2) + ' $';
        if (currency === 'EUR') return (price * 0.09).toFixed(2) + ' €';
        return price + ' DH';
    }, [currency, price]);

    const { addItem } = useCart()

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault() // Prevent navigation
        e.stopPropagation()
        addItem({
            id: product.id,
            title: product.title,
            price: product.priceNum,
            image: product.image || "/id.jpg",
            quantity: 1,
            color: product.colors?.[0]?.name // Default color if available
        })
    }

    return (
        <Link href={`/products/${product.id}`} className="group cursor-pointer block h-full p-2 rounded-lg bg-background border border-transparent hover:border-border/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="relative aspect-[2/3] bg-muted/30 overflow-hidden mb-3 rounded-sm">
                {product.isNew && (
                    <span className="absolute top-2 left-2 z-10 bg-white text-primary text-[10px] uppercase font-bold px-2 py-1 tracking-wider shadow-sm">
                        {t("common.new")}
                    </span>
                )}
                {product.type === 'pack' && (
                    <span className="absolute top-2 left-2 z-10 bg-black text-white text-[10px] uppercase font-bold px-2 py-1 tracking-wider shadow-sm">
                        Pack
                    </span>
                )}
                <div className="relative w-full h-full">
                    <Image
                        src={product.image || "/id.jpg"}
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>
                {/* Badges Container */}
                <div className="absolute bottom-2 left-2 flex flex-col gap-1 items-start z-10">
                    {product.isFreeShipping && (
                        <span className="bg-green-600/90 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded shadow-sm flex items-center gap-1 backdrop-blur-sm">
                            🚚 Livraison Gratuite
                        </span>
                    )}
                    {product.showSalesCount && (product.salesCount || 0) > 0 && (
                        <span className="bg-orange-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm flex items-center gap-1 backdrop-blur-sm">
                            🔥 {product.salesCount} vendus
                        </span>
                    )}
                </div>
            </div>
            <div className="px-1">
                <h3 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                    {product.title}
                </h3>
                <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-foreground text-sm">{displayPrice}</span>
                </div>
                <Button
                    variant="outline"
                    className="w-full mt-3 h-9 text-xs uppercase tracking-wide border-primary/30 text-foreground group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors"
                    onClick={handleAddToCart}
                >
                    Ajouter
                </Button>
            </div>
        </Link>
    )
}
