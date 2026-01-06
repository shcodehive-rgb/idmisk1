
import { ProductCard } from "./product-card"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { useProducts } from "@/context/product-context"
import { useCurrency } from "@/context/currency-context"
import { useTranslation } from "react-i18next"

export function ProductGrid() {
    const { products } = useProducts()
    const { formatPrice } = useCurrency()
    const { t } = useTranslation()

    return (
        <section className="container mx-auto px-4 md:px-6 py-20" id="hijabs">
            <div className="flex flex-col items-center mb-12">
                <span className="text-sm font-medium text-primary tracking-widest uppercase mb-2">Collection 2024</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-foreground">
                    {t("nav.shop")}
                </h2>
                <div className="w-24 h-1 bg-primary mt-4 rounded-full"></div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
            <div className="mt-16 text-center">
                <Link href="/products">
                    <Button className="h-12 px-8 rounded-full text-lg shadow-md hover:shadow-lg transition-all">
                        {t("common.seeCollection")}
                    </Button>
                </Link>
            </div>
        </section>
    )
}