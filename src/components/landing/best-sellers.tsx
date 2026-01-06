"use client"

import { useProducts } from "@/context/product-context"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import { Flame } from "lucide-react"

export function BestSellers() {
    const { products } = useProducts()
    const { addItem } = useCart()

    // Sort by sales count (descending) and take top 4
    const bestSellers = [...products]
        .sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0))
        .slice(0, 4)

    return (
        <section className="container mx-auto px-4 md:px-6 py-16">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl md:text-4xl font-serif font-bold">Nos Best-Sellers</h2>
                <Link href="/products" className="text-sm font-medium hover:text-primary underline underline-offset-4">
                    Voir tout
                </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
                {bestSellers.map((product) => (
                    <div key={product.id} className="group relative block">
                        <Link href={`/products/${product.id}`} className="block">
                            <div className="relative aspect-[2/3] bg-muted/30 overflow-hidden mb-4 rounded-sm">
                                {/* Sales Badge */}
                                <div className="absolute top-2 left-2 z-20 flex items-center gap-1.5 bg-red-50 text-red-600 px-2 py-1 rounded-full shadow-sm border border-red-100">
                                    <Flame className="w-3 h-3 fill-red-600" />
                                    <span className="text-[10px] font-bold uppercase tracking-wide">
                                        {product.salesCount || 45} vendus
                                    </span>
                                </div>

                                <div className="relative w-full h-full">
                                    <Image
                                        src={product.image || "/id.jpg"}
                                        alt={product.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            </div>
                        </Link>

                        <div className="space-y-2">
                            <Link href={`/products/${product.id}`} className="block">
                                <h3 className="text-sm md:text-base font-medium text-foreground group-hover:text-primary transition-colors leading-tight line-clamp-2">
                                    {product.title}
                                </h3>
                            </Link>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-bold text-foreground">{product.price}</span>
                            </div>
                            <Button
                                onClick={(e) => {
                                    e.preventDefault()
                                    addItem({
                                        id: product.id,
                                        title: product.title,
                                        price: product.priceNum,
                                        image: product.image,
                                        quantity: 1,
                                        color: product.colors?.[0]?.name || "Default"
                                    })
                                }}
                                className="w-full h-9 text-xs uppercase tracking-wide bg-black text-white hover:bg-black/90 transition-colors"
                            >
                                Ajouter
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
