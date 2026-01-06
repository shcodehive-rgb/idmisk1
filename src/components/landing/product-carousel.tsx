"use client"

import * as React from "react"
import { ProductCard } from "./product-card"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useProducts } from "@/context/product-context"
import { useCurrency } from "@/context/currency-context"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

export function ProductCarousel() {
  const { products } = useProducts()
  const { formatPrice } = useCurrency()

  if (!products || products.length === 0) {
    return (
      <div className="py-20 text-center text-muted-foreground">
        Chargement de la collection...
      </div>
    )
  }

  return (
    <section className="container mx-auto px-4 md:px-6 py-20" id="hijabs">
      <div className="flex flex-col items-center mb-12">
        <span className="text-sm font-medium text-primary tracking-widest uppercase mb-2">Collection 2024</span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-foreground">
          Nos Hijabs
        </h2>
        <div className="w-24 h-1 bg-primary mt-4 rounded-full"></div>
      </div>

      <div className="relative px-8 md:px-12">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent>
            {products.map((product) => (
              <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/4">
                <div className="p-1">
                  <ProductCard product={product} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      <div className="mt-16 text-center">
        <Link href="/products">
          <Button className="h-12 px-8 rounded-full text-lg shadow-md hover:shadow-lg transition-all">
            Voir toute la collection
          </Button>
        </Link>
      </div>
    </section>
  )
}
