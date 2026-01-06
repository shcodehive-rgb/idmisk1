"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"

export function HeroCarousel() {
    const plugin = React.useRef(
        Autoplay({ delay: 4000, stopOnInteraction: true })
    )

    const slides = [
        {
            id: 1,
            image: "id.jpg",
            title: "L'Élégance du Hijab",
            subtitle: "Découvrez notre nouvelle collection",
            buttonText: "Acheter Maintenant"
        },
        {
            id: 2,
            image: "/hero-2.jpg",
            title: "Douceur & Qualité",
            subtitle: "Des tissus premium pour votre confort",
            buttonText: "Voir les Hijabs"
        },
        {
            id: 3,
            image: "/hero-3.jpg",
            title: "Packs Exclusifs",
            subtitle: "Profitez de nos offres spéciales",
            buttonText: "Découvrir les Packs"
        }
    ]

    return (
        <Carousel
            plugins={[plugin.current]}
            className="w-full"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
            opts={{
                loop: true,
            }}
        >
            <CarouselContent>
                {slides.map((slide) => (
                    <CarouselItem key={slide.id} className="relative h-[600px] w-full">
                        {/* Background Placeholder */}
                        <div className="absolute inset-0 bg-muted flex items-center justify-center overflow-hidden">
                            <div className="absolute inset-0 bg-secondary/20"></div>
                            <span className="text-9xl opacity-5 select-none">IDMISK</span>
                        </div>

                        {/* Content Overlay */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-10 bg-black/5">
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-4 tracking-tight drop-shadow-sm">
                                {slide.title}
                            </h1>
                            <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-lg font-medium">
                                {slide.subtitle}
                            </p>
                            <Button size="lg" className="rounded-full px-8 py-6 text-lg shadow-lg hover:scale-105 transition-transform bg-primary text-white hover:bg-primary/90">
                                {slide.buttonText}
                            </Button>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            {/* Hidden arrows by default, visible on hover if we wanted, or kept hidden for clean look */}
            <CarouselPrevious className="left-4 hidden md:flex" />
            <CarouselNext className="right-4 hidden md:flex" />
        </Carousel>
    )
}
