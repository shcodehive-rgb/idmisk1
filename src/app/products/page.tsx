"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { useProducts } from "@/context/product-context"
import { ArrowLeft, SlidersHorizontal } from "lucide-react"
import { ProductFilters } from "@/components/shop/product-filters"
import { useSearchParams } from "next/navigation"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"

import { Suspense } from "react"

function ProductListContent() {
    const { products } = useProducts()
    const searchParams = useSearchParams()

    const [selectedFabric, setSelectedFabric] = useState<string | null>(null)
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

    // Sync state with URL params on mount/update
    useEffect(() => {
        const fabricParam = searchParams.get("fabric")
        const categoryParam = searchParams.get("category")
        if (fabricParam) setSelectedFabric(fabricParam)
        if (categoryParam) setSelectedCategory(categoryParam)
    }, [searchParams])

    // Filtering Logic
    const filteredProducts = products.filter((product) => {
        // Fabric Filter (Title-based heuristic since no explicit field)
        if (selectedFabric) {
            const fabric = selectedFabric.toLowerCase()
            const title = product.title.toLowerCase()

            if (fabric === 'soie') {
                if (!title.includes('soie') && !title.includes('médine')) return false
            } else if (fabric === 'crepe') {
                if (!title.includes('crêpe') && !title.includes('crepe')) return false
            } else if (fabric === 'lycra-degrade') {
                if (!title.includes('dégradé') && !title.includes('degrade')) return false
            } else if (!title.includes(fabric)) {
                return false
            }
        }

        // Category Filter
        if (selectedCategory) {
            const cat = selectedCategory.toLowerCase()
            const title = product.title.toLowerCase()

            if (cat === 'pack') {
                if (product.type !== 'pack') return false
            } else if (cat === 'hijab') {
                if (product.type === 'pack' || (!title.includes('hijab'))) return false
            } else if (cat === 'khimar') {
                if (!title.includes('khimar')) return false
            } else if (cat === 'accessoire') {
                if (!title.includes('bonnet') && !title.includes('accessoire') && !title.includes('épingle')) return false
            }
        }

        return true
    })

    const activeFiltersCount = (selectedFabric ? 1 : 0) + (selectedCategory ? 1 : 0)

    return (
        <div className="container mx-auto px-4 md:px-6">

            {/* Header */}
            <div className="flex flex-col md:flex-row items-baseline justify-between mb-8 border-b pb-6">
                <div>
                    <div className="flex items-center gap-2 mb-2 text-muted-foreground hover:text-primary transition-colors">
                        <Link href="/" className="flex items-center text-sm">
                            <ArrowLeft className="mr-1 h-4 w-4" />
                            Retour
                        </Link>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                        Toute la Collection
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Découvrez nos hijabs premium et coffrets exclusifs.
                    </p>
                </div>

                <div className="mt-4 md:mt-0 flex items-center gap-4">
                    {/* Filter Button (Sheet Trigger) */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" className="gap-2">
                                <SlidersHorizontal className="w-4 h-4" />
                                Filtrer {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                            <SheetHeader>
                                <SheetTitle className="text-left font-serif text-2xl">Filtres</SheetTitle>
                            </SheetHeader>
                            <div className="mt-8">
                                <ProductFilters
                                    selectedFabric={selectedFabric}
                                    setSelectedFabric={setSelectedFabric}
                                    selectedCategory={selectedCategory}
                                    setSelectedCategory={setSelectedCategory}
                                    inSheet={true}
                                />
                            </div>
                        </SheetContent>
                    </Sheet>
                    <div className="text-sm text-muted-foreground">
                        {filteredProducts.length} produits trouvés
                    </div>
                </div>
            </div>

            <div className="flex flex-col">
                {/* Grid (Full Width) */}
                <div className="flex-1">
                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-20 text-muted-foreground flex-1">
                            Aucun produit ne correspond à votre sélection.
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                            {filteredProducts.map((product) => (
                                <Link key={product.id} href={`/products/${product.id}`} className="group cursor-pointer block">
                                    <div className="relative aspect-[4/5] bg-muted/30 overflow-hidden mb-4 rounded-sm">
                                        {product.isNew && (
                                            <span className="absolute top-2 left-2 z-10 bg-white text-primary text-[10px] uppercase font-bold px-2 py-1 tracking-wider shadow-sm">
                                                Nouveau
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
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-base font-medium text-foreground group-hover:text-primary transition-colors leading-tight">
                                            {product.title}
                                        </h3>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-bold text-foreground">{product.price}</span>
                                        </div>
                                        <Button variant="outline" className="w-full mt-2 h-8 text-xs uppercase tracking-wide border-primary/30 text-foreground group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
                                            Voir
                                        </Button>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default function ProductsPage() {
    return (
        <main className="min-h-screen bg-background pt-24 pb-20">
            <Suspense fallback={<div className="container mx-auto px-4 py-10 text-center">Chargement des produits...</div>}>
                <ProductListContent />
            </Suspense>
        </main>
    )
}
