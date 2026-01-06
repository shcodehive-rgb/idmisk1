"use client"

import { useState } from "react"
import { Plus, Search, MoreVertical, Edit, Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useProducts, Product } from "@/context/product-context"

export default function AdminProductsPage() {
    const { products, addProduct, toggleAffiliate, deleteProduct } = useProducts()

    // Local state for the form
    const [newTitle, setNewTitle] = useState("")
    const [newPrice, setNewPrice] = useState("")
    const [newType, setNewType] = useState<"single" | "pack">("single")
    const [newImage, setNewImage] = useState("/id.jpg")
    const [newVideoUrl, setNewVideoUrl] = useState("")
    const [newColors, setNewColors] = useState("")
    const [isAffiliate, setIsAffiliate] = useState(true)

    // New Marketing State
    const [newSalesCount, setNewSalesCount] = useState(0)
    const [showSalesCount, setShowSalesCount] = useState(false)
    const [isFreeShipping, setIsFreeShipping] = useState(false)

    const handleAddProduct = (e: React.FormEvent) => {
        e.preventDefault()
        const numericPrice = parseInt(newPrice) || 0;

        // Parse colors string "Name, Name2" -> Array
        // Using a simple logic: Split by comma, Trim, Generate a dummy hex or use a lookup if complex
        // For now, we'll just use the name as the key.
        const parsedColors = newColors ? newColors.split(',').map(c => {
            const name = c.trim();
            // Simple hex mapping or random for demo
            let hex = "#000000";
            if (name.toLowerCase().includes('beige')) hex = "#E5D0B1";
            if (name.toLowerCase().includes('taupe')) hex = "#8F8177";
            if (name.toLowerCase().includes('noir')) hex = "#000000";
            if (name.toLowerCase().includes('blanc')) hex = "#FFFFFF";
            if (name.toLowerCase().includes('rose')) hex = "#FFC0CB";

            return { name, hex };
        }) : [];

        const newProduct: Product = {
            id: Date.now().toString(),
            title: newTitle,
            price: `${newPrice} DH`,
            priceNum: numericPrice,
            type: newType,
            image: newImage || "/id.jpg",
            videoUrl: newVideoUrl || undefined,
            colors: parsedColors.length > 0 ? parsedColors : undefined,
            isNew: true,
            affiliateEnabled: isAffiliate,
            salesCount: newSalesCount,
            showSalesCount: showSalesCount,
            isFreeShipping: isFreeShipping
        }

        addProduct(newProduct)

        // Reset Form
        setNewTitle("")
        setNewPrice("")
        setNewType("single")
        setNewImage("/id.jpg")
        setNewVideoUrl("")
        setNewColors("")
        setIsAffiliate(true)
        setNewSalesCount(0)
        setShowSalesCount(false)
        setIsFreeShipping(false)
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Produits</h1>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Add Product Form */}
                <div className="md:col-span-1 border rounded-lg p-6 bg-card text-card-foreground shadow-sm h-fit sticky top-24">
                    <h2 className="text-lg font-semibold mb-4">Ajouter un produit</h2>
                    <form onSubmit={handleAddProduct} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Nom du produit</Label>
                            <Input
                                id="title"
                                placeholder="Ex: Hijab Soie de Médine"
                                value={newTitle}
                                onChange={(e) => setNewTitle(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="price">Prix (DH)</Label>
                            <Input
                                id="price"
                                type="number"
                                placeholder="150"
                                value={newPrice}
                                onChange={(e) => setNewPrice(e.target.value)}
                                required
                            />
                        </div>

                        {/* New Fields */}
                        <div className="space-y-2">
                            <Label htmlFor="image">Image URL</Label>
                            <Input
                                id="image"
                                placeholder="/id.jpg"
                                value={newImage}
                                onChange={(e) => setNewImage(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="video">Video URL (Optionnel)</Label>
                            <Input
                                id="video"
                                placeholder="https://..."
                                value={newVideoUrl}
                                onChange={(e) => setNewVideoUrl(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="colors">Couleurs (séparées par virgules)</Label>
                            <Input
                                id="colors"
                                placeholder="Beige, Noir, Taupe"
                                value={newColors}
                                onChange={(e) => setNewColors(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="type">Type</Label>
                            <Select value={newType} onValueChange={(v: "single" | "pack") => setNewType(v)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Type de produit" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="single">Hijab (Unité)</SelectItem>
                                    <SelectItem value="pack">Pack / Coffret</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Marketing & Livraison Section */}
                        <div className="pt-4 border-t space-y-4">
                            <h3 className="font-semibold text-sm text-primary">Marketing & Livraison</h3>

                            <div className="space-y-2">
                                <Label htmlFor="salesCount">Nombre de ventes (Social Proof)</Label>
                                <Input
                                    id="salesCount"
                                    type="number"
                                    placeholder="Ex: 85"
                                    value={newSalesCount}
                                    onChange={(e) => setNewSalesCount(parseInt(e.target.value) || 0)}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <Label htmlFor="showSales" className="text-sm">Afficher le compteur ?</Label>
                                <Switch
                                    id="showSales"
                                    checked={showSalesCount}
                                    onCheckedChange={setShowSalesCount}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <Label htmlFor="freeShipping" className="text-sm">Livraison Gratuite ?</Label>
                                <Switch
                                    id="freeShipping"
                                    checked={isFreeShipping}
                                    onCheckedChange={setIsFreeShipping}
                                />
                            </div>
                        </div>

                        <div className="flex items-center space-x-2 pt-2 border-t">
                            <Switch
                                id="affiliate"
                                checked={isAffiliate}
                                onCheckedChange={setIsAffiliate}
                            />
                            <Label htmlFor="affiliate">Affiliate Enabled</Label>
                        </div>
                        <Button type="submit" className="w-full">
                            <Plus className="mr-2 h-4 w-4" /> Ajouter
                        </Button>
                    </form>
                </div>

                {/* Product List */}
                <div className="md:col-span-2 border rounded-lg bg-card text-card-foreground shadow-sm overflow-hidden">
                    <div className="p-4 border-b flex items-center justify-between bg-muted/30">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Rechercher un produit..."
                                className="pl-8 bg-background"
                            />
                        </div>
                        <span className="text-sm text-muted-foreground">{products.length} produits</span>
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nom</TableHead>
                                <TableHead>Prix</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Affiliate</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-2">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            {/* Optimized Image in table might be heavy, use simple img for admin grid */}
                                            <img src={product.image} alt="" className="h-8 w-8 rounded-sm object-cover bg-muted" />
                                            {product.title}
                                        </div>
                                    </TableCell>
                                    <TableCell>{product.price}</TableCell>
                                    <TableCell>
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${product.type === 'pack' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'}`}>
                                            {product.type === 'single' ? 'Hijab' : 'Pack'}
                                        </span>
                                    </TableCell>
                                    <TableCell>
                                        <Switch
                                            checked={product.affiliateEnabled}
                                            onCheckedChange={() => toggleAffiliate(product.id)}
                                        />
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => deleteProduct(product.id)}>
                                            <Trash className="h-4 w-4 text-muted-foreground hover:text-red-500" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {products.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                        Aucun produit trouvé.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    )
}
