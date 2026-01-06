"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { ChevronRight, Heart, Star, Truck, ShieldCheck, PlayCircle, Minus, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
// Import Hooks
import { useCart } from "@/context/cart-context"
import { useProducts } from "@/context/product-context"

import { useCurrency } from "@/context/currency-context"

// Related Products Dummy Data (Dynamic Currency)
const relatedProducts = [
    { id: '2', name: "Hijab Crêpe Premium - Noir", priceNum: 170, image: "/id.jpg" },
    { id: '3', name: "Hijab Soie de Médine - Taupe", priceNum: 150, image: "/id.jpg" },
    { id: '4', name: "Hijab Crêpe Premium - Blanc", priceNum: 170, image: "/id.jpg" },
    { id: '5', name: "Hijab Jersey Luxe - Chocolat", priceNum: 140, image: "/id.jpg" },
]

export default function ProductPage() {
    const params = useParams()
    const id = params.id as string
    const router = useRouter()

    // Global State
    const { products } = useProducts()
    const { addItem } = useCart()
    const { formatPrice } = useCurrency()

    // Find Product from Global State
    // Note: We need to handle the case where products might be loading or empty on first render if purely client-side
    // But since we seed with localStorage/initial, it should be fine.
    const product = products.find(p => p.id === id)

    // Local State
    const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined)
    const [selectedMediaIndex, setSelectedMediaIndex] = useState(0)
    const [quantity, setQuantity] = useState(1)

    // Update effect to set defaults when product loads
    useEffect(() => {
        if (product) {
            if (product.type === 'single' && product.colors && product.colors.length > 0) {
                setSelectedColor(product.colors[0].name)
            }
            if (product.videoUrl) {
                setSelectedMediaIndex(-1)
            } else {
                setSelectedMediaIndex(0)
            }
        }
    }, [product])

    if (!product) {
        return (
            <div className="container mx-auto px-4 py-32 text-center">
                <h1 className="text-2xl font-bold">Produit introuvable</h1>
                <Button onClick={() => router.push('/')} className="mt-4">Retour à l'accueil</Button>
            </div>
        )
    }

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            title: product.title,
            price: product.priceNum,
            image: product.image,
            quantity: quantity,
            color: product.type === 'single' ? selectedColor : undefined
        })
    }

    const incrementQuantity = () => setQuantity(prev => prev + 1)
    const decrementQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1)

    // Construct images array for gallery (Main Image + potential extra placeholders if needed)
    // For now, we just repeat the main image as placeholders if real gallery support isn't there yet
    const galleryImages = [product.image, product.image, product.image, product.image]

    return (
        <div className="container mx-auto px-4 md:px-6 py-10 pt-24 min-h-screen">

            {/* Breadcrumbs */}
            <nav className="flex items-center text-sm text-muted-foreground mb-8">
                <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
                <ChevronRight className="h-4 w-4 mx-2" />
                <Link href="/#hijabs" className="hover:text-primary transition-colors">Hijabs Premium</Link>
                <ChevronRight className="h-4 w-4 mx-2" />
                <span className="text-foreground font-medium truncate">{product.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

                {/* Left Column: Gallery */}
                <div className="space-y-4">
                    <div className="relative aspect-[4/5] bg-muted/20 overflow-hidden rounded-sm border border-border/50">
                        <span className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur text-primary text-xs uppercase font-bold px-3 py-1.5 tracking-wider shadow-sm">
                            {product.type === 'pack' ? 'Pack Promo' : (product.isNew ? 'Nouveau' : 'Best-Seller')}
                        </span>

                        {selectedMediaIndex === -1 && product.videoUrl ? (
                            <video
                                src={product.videoUrl}
                                className="w-full h-full object-cover"
                                autoPlay
                                muted
                                loop
                                playsInline
                            />
                        ) : (
                            <div className="relative w-full h-full">
                                <Image
                                    src={galleryImages[selectedMediaIndex < 0 ? 0 : selectedMediaIndex]}
                                    alt={product.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                        {product.videoUrl && (
                            <div
                                onClick={() => setSelectedMediaIndex(-1)}
                                className={cn(
                                    "relative aspect-square cursor-pointer bg-black/5 rounded-sm overflow-hidden border-2 transition-all flex items-center justify-center group",
                                    selectedMediaIndex === -1 ? "border-primary" : "border-transparent hover:border-primary/50"
                                )}
                            >
                                <PlayCircle className="h-8 w-8 text-primary/80 group-hover:text-primary group-hover:scale-110 transition-all" />
                            </div>
                        )}

                        {galleryImages.map((img, idx) => (
                            <div
                                key={idx}
                                onClick={() => setSelectedMediaIndex(idx)}
                                className={cn(
                                    "relative aspect-square cursor-pointer bg-muted/20 rounded-sm overflow-hidden border-2 transition-all",
                                    selectedMediaIndex === idx ? "border-primary" : "border-transparent hover:border-primary/50"
                                )}
                            >
                                <div className="relative w-full h-full">
                                    <Image
                                        src={img}
                                        alt={`Thumbnail ${idx}`}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Info */}
                <div className="flex flex-col">
                    <div className="mb-6">
                        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 tracking-tight leading-tight">
                            {product.title}
                        </h1>
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-2xl font-bold text-primary">{formatPrice(product.priceNum)}</span>
                            <div className="flex items-center text-yellow-400 text-sm">
                                <Star className="h-4 w-4 fill-current" />
                                <Star className="h-4 w-4 fill-current" />
                                <Star className="h-4 w-4 fill-current" />
                                <Star className="h-4 w-4 fill-current" />
                                <Star className="h-4 w-4 fill-current" />
                                <span className="text-muted-foreground ml-2 text-xs text-foreground/60">(42 Avis)</span>
                            </div>
                        </div>
                    </div>

                    {/* Marketing Badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {product.isFreeShipping && (
                            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 border border-green-200">
                                <Truck className="w-3.5 h-3.5" /> Livraison Gratuite
                            </span>
                        )}
                        {product.showSalesCount && (product.salesCount || 0) > 0 && (
                            <span className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 border border-orange-200">
                                🔥 {product.salesCount} personnes ont commandé ce produit
                            </span>
                        )}
                    </div>

                    <p className="text-muted-foreground leading-relaxed text-base md:text-lg border-b pb-6 mb-6">
                        {product.description || "Description à venir."}
                    </p>
                </div>

                {/* Selectors - CONDITIONALLY RENDERED */}
                {product.type === 'single' && product.colors && (
                    <div className="space-y-6 mb-8">
                        <div>
                            <span className="text-sm font-medium text-foreground mb-3 block">Couleurs: <span className="text-muted-foreground">{selectedColor}</span></span>
                            <div className="flex flex-wrap gap-3">
                                {product.colors.map((color) => (
                                    <button
                                        key={color.name}
                                        onClick={() => setSelectedColor(color.name)}
                                        className={cn(
                                            "w-10 h-10 rounded-full border-2 focus:outline-none transition-all ring-offset-2 ring-offset-background",
                                            selectedColor === color.name
                                                ? "border-primary ring-2 ring-primary/20 scale-110"
                                                : "border-transparent hover:scale-105"
                                        )}
                                        style={{ backgroundColor: color.hex }}
                                        title={color.name}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Quantity Selector */}
                <div className="mb-8">
                    <span className="text-sm font-medium text-foreground mb-3 block">Quantité</span>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center border rounded-full">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-10 w-10 rounded-l-full hover:bg-transparent"
                                onClick={decrementQuantity}
                                disabled={quantity <= 1}
                            >
                                <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-8 text-center font-medium">{quantity}</span>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-10 w-10 rounded-r-full hover:bg-transparent"
                                onClick={incrementQuantity}
                            >
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="sticky bottom-0 left-0 right-0 p-4 md:static md:p-0 bg-background md:bg-transparent border-t md:border-t-0 z-20 space-y-3">
                    <Button
                        onClick={handleAddToCart}
                        size="lg"
                        className="w-full text-lg h-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 text-white transition-transform active:scale-[0.98]"
                    >
                        {product.type === 'pack' ? 'Commander le Pack' : 'Ajouter au Panier'} - {formatPrice(product.priceNum)}
                    </Button>
                    <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1 md:hidden">
                        <ShieldCheck className="h-3 w-3" /> Paiement à la livraison & Retour Gratuit
                    </p>
                </div>

                {/* Trust Badges Desktop */}
                <div className="hidden md:grid grid-cols-2 gap-4 py-8 border-b mb-6">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className="p-2 bg-secondary/10 rounded-full text-primary"><Truck className="h-5 w-5" /></div>
                        <span>Livraison Rapide (24-48h)</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className="p-2 bg-secondary/10 rounded-full text-primary"><ShieldCheck className="h-5 w-5" /></div>
                        <span>Paiement à la livraison</span>
                    </div>
                </div>

                {/* Accordions */}
                <div className="mt-2">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="details">
                            <AccordionTrigger className="text-base font-medium">
                                {product.type === 'pack' ? 'Contenu du Pack' : 'Détails & Composition'}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground leading-relaxed">
                                {product.type === 'pack' ? (
                                    <ul className="list-disc pl-5 space-y-1">
                                        <li>3 Hijabs Soie de Médine.</li>
                                        <li>Couleurs: Noir, Beige, Taupe.</li>
                                        <li>Coffret cadeau inclus.</li>
                                        <li>Économie de 50 DH sur le prix unitaire.</li>
                                    </ul>
                                ) : (
                                    <ul className="list-disc pl-5 space-y-1">
                                        <li>Tissu: Soie de Médine premium.</li>
                                        <li>Dimensions: 195cm x 75cm.</li>
                                        <li>Opacité: 100% Opaque.</li>
                                        <li>Texture: Douce et fluide.</li>
                                    </ul>
                                )}
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="shipping">
                            <AccordionTrigger className="text-base font-medium">Livraison & Retours</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground leading-relaxed">
                                <p className="mb-2"><strong>Livraison:</strong> Expédition sous 24h. Livraison partout au Maroc.</p>
                                <p><strong>Retours:</strong> Vous disposez de 14 jours pour échanger.</p>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>

            </div>


            {/* Related Products Section */}
            <div className="mt-20 border-t pt-16">
                <h3 className="text-2xl font-serif font-bold mb-8">Vous aimerez aussi</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {relatedProducts.map((item) => (
                        <div key={item.id} className="group cursor-pointer">
                            <Link href={`/products/${item.id}`} className="block">
                                <div className="relative aspect-square bg-muted/20 rounded-sm overflow-hidden mb-3">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <h4 className="font-medium text-sm group-hover:text-primary transition-colors">{item.name}</h4>
                                <p className="text-sm font-bold mt-1">{formatPrice(item.priceNum)}</p>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div >
    )
}
