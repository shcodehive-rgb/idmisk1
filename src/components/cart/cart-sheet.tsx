"use client"

import { useState } from "react"
import Image from "next/image"
import { ShoppingBag, Trash2, ArrowLeft, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { useCart } from "@/context/cart-context"
import { useOrder } from "@/context/order-context"
import { useProducts } from "@/context/product-context"
import { useCurrency } from "@/context/currency-context"

export function CartSheet() {
    const { items, removeItem, updateQuantity, total, isOpen, setIsOpen, clearCart, addItem } = useCart()
    const { addOrder } = useOrder()
    const { products } = useProducts()
    const { formatPrice } = useCurrency()
    const router = useRouter()
    const { data: session } = useSession()

    // UI State
    const [isCheckingOut, setIsCheckingOut] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    // Form State
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        city: "",
        address: ""
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Pass session email if user is logged in
        const newOrderId = addOrder(formData, items, total.toString(), session?.user?.email || undefined)

        setIsSuccess(true)
        clearCart()

        // Redirect to order page after success animation
        setTimeout(() => {
            setIsOpen(false)
            setIsSuccess(false)
            setIsCheckingOut(false)
            setFormData({ name: "", phone: "", city: "", address: "" })
            router.push(`/commande/${encodeURIComponent(newOrderId)}`)
        }, 1500)
    }

    const closeSheet = () => {
        setIsOpen(false)
        setIsCheckingOut(false)
        setIsSuccess(false)
    }

    return (
        <Sheet open={isOpen} onOpenChange={closeSheet}>
            <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg overflow-y-auto">
                <SheetHeader className="px-1 text-left">
                    <SheetTitle className="flex items-center gap-2">
                        {isSuccess ? (
                            <span className="text-green-600 flex items-center gap-2"><CheckCircle /> Commande Validée</span>
                        ) : isCheckingOut ? (
                            <button onClick={() => setIsCheckingOut(false)} className="flex items-center text-primary hover:underline text-sm font-normal">
                                <ArrowLeft className="mr-1 h-4 w-4" /> Retour
                            </button>
                        ) : (
                            <span className="flex items-center gap-2"><ShoppingBag className="h-5 w-5" /> Mon Panier ({items.length})</span>
                        )}
                    </SheetTitle>
                </SheetHeader>

                {isSuccess ? (
                    <div className="flex flex-col items-center justify-center h-full space-y-4 pr-6">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                            <CheckCircle className="h-10 w-10" />
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-center">Merci pour votre commande !</h3>
                        <p className="text-center text-muted-foreground">
                            Nous avons bien reçu votre commande. <br />
                            Nous vous contacterons bientôt pour la livraison.
                        </p>
                        <Button onClick={closeSheet} className="mt-8 rounded-full w-full">
                            Continuer sur le site
                        </Button>
                    </div>
                ) : isCheckingOut ? (
                    <div className="pr-6 mt-6">
                        <h3 className="text-lg font-bold mb-6">Informations de Livraison</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Nom Complet</Label>
                                <Input id="name" name="name" required placeholder="Ex: Amina Benali" value={formData.name} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Téléphone</Label>
                                <Input id="phone" name="phone" required placeholder="Ex: 06 12 34 56 78" type="tel" value={formData.phone} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="city">Ville</Label>
                                <Input id="city" name="city" required placeholder="Ex: Casablanca" value={formData.city} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="address">Adresse</Label>
                                <Input id="address" name="address" required placeholder="Adresse détaillée" value={formData.address} onChange={handleInputChange} />
                            </div>

                            <div className="pt-6 border-t mt-6">
                                <div className="flex justify-between font-bold text-lg mb-6">
                                    <span>Total à payer</span>
                                    <span>{formatPrice(total)}</span>
                                </div>
                                <Button type="submit" className="w-full h-12 text-lg rounded-full">
                                    Confirmer la Commande
                                </Button>
                                <p className="text-xs text-center text-muted-foreground mt-3">
                                    Paiement à la livraison
                                </p>
                            </div>
                        </form>
                    </div>
                ) : (
                    items.length > 0 ? (
                        <>
                            <div className="flex-1 overflow-y-auto pr-6 my-4">
                                <ul className="space-y-4">
                                    {items.map((item) => (
                                        <li key={`${item.id}-${item.color}`} className="flex py-2 border-b last:border-0 items-start space-x-4">
                                            <div className="relative h-16 w-16 overflow-hidden rounded-md border border-gray-200">
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex flex-1 flex-col">
                                                <div>
                                                    <div className="flex justify-between text-base font-medium text-gray-900">
                                                        <h3 className="line-clamp-2 text-sm">{item.title}</h3>
                                                        <p className="ml-4">{formatPrice(item.price)}</p>
                                                    </div>
                                                    {item.color && (
                                                        <p className="mt-1 text-sm text-gray-500">Couleur: {item.color}</p>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="flex items-center border rounded-md h-7">
                                                        <button
                                                            className="px-2 hover:bg-muted text-gray-500 disabled:opacity-50"
                                                            onClick={() => updateQuantity(item.id, item.color, -1)}
                                                            disabled={item.quantity <= 1}
                                                        >
                                                            -
                                                        </button>
                                                        <span className="w-6 text-center text-xs font-medium">{item.quantity}</span>
                                                        <button
                                                            className="px-2 hover:bg-muted text-gray-500"
                                                            onClick={() => updateQuantity(item.id, item.color, 1)}
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeItem(item.id, item.color)}
                                                        className="text-red-500 hover:text-red-700"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Upsell Section */}
                            <div className="pr-6 mb-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <h4 className="text-sm font-bold text-foreground">Ça pourrait vous plaire</h4>
                                    <div className="h-px bg-border flex-1"></div>
                                </div>
                                <div className="space-y-3">
                                    {products
                                        .filter(p => !items.find(i => i.id === p.id)) // Filter out items in cart
                                        .slice(0, 2) // Take first 2 (simple "random" logic for now)
                                        .map(product => (
                                            <div key={product.id} className="flex gap-3 items-center bg-muted/20 p-2 rounded-lg border border-transparent hover:border-border transition-colors">
                                                <div className="relative h-12 w-12 bg-white rounded-md overflow-hidden shrink-0 border">
                                                    <Image src={product.image || "/id.jpg"} alt={product.title} fill className="object-cover" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs font-medium truncate">{product.title}</p>
                                                    <p className="text-xs font-bold text-primary">{formatPrice(product.priceNum)}</p>
                                                </div>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="h-7 text-xs px-2"
                                                    onClick={() => addItem({
                                                        id: product.id,
                                                        title: product.title,
                                                        price: product.priceNum,
                                                        image: product.image || "/id.jpg",
                                                        quantity: 1,
                                                        // Default to first color if available (simplified for upsell)
                                                        color: product.colors?.[0]?.name
                                                    })}
                                                >
                                                    Ajouter
                                                </Button>
                                            </div>
                                        ))}
                                </div>
                            </div>

                            <div className="border-t border-gray-200 pr-6 pt-4 mb-6">
                                <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                                    <p>Total</p>
                                    <p>{formatPrice(total)}</p>
                                </div>
                                <div className="mt-6">
                                    <Button onClick={() => setIsCheckingOut(true)} className="w-full h-12 text-lg rounded-full">
                                        Commander
                                    </Button>
                                </div>
                                <div className="mt-4 flex justify-center text-center text-sm text-gray-500">
                                    <p>Livraison gratuite & Paiement à la réception</p>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center space-y-2 pr-6">
                            <ShoppingBag className="h-12 w-12 text-gray-300" />
                            <p className="text-lg font-medium text-gray-900">Votre panier est vide</p>
                            <Button variant="link" onClick={() => setIsOpen(false)} className="text-primary">
                                Continuer vos achats &rarr;
                            </Button>
                        </div>
                    )
                )}
            </SheetContent>
        </Sheet>
    )
}
