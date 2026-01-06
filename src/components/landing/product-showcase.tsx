"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function ProductShowcase() {
    const [config, setConfig] = useState({
        title: "Blue Mood",
        subtitle: "La Couleur du Mois",
        buttonText: "Acheter ce look",
        buttonLink: "/products?fabric=jersey",
        imageLarge: "/id.jpg",
        imageTopRight: "/id.jpg",
        imageBottomRight1: "/id.jpg",
        imageBottomRight2: "/id.jpg"
    })

    useEffect(() => {
        const saved = localStorage.getItem("idmisk-showcase-config")
        if (saved) {
            try {
                // Merge with default to ensure no field is undefined if schema changes
                setConfig(prev => ({ ...prev, ...JSON.parse(saved) }))
            } catch (e) {
                console.error("Failed to parse showcase config", e)
            }
        }
    }, [])

    return (
        <section className="container mx-auto px-4 md:px-6 py-16">
            <h2 className="text-4xl font-serif font-bold text-center md:text-left mb-8">Inspiration</h2>

            {/* Grid Container - Taller on desktop (800px) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 h-auto md:h-[800px]">

                {/* Large Left Image - Link to Jersey */}
                <Link href="/products?fabric=jersey" className="relative h-[500px] md:h-full w-full overflow-hidden rounded-xl group block">
                    <Image
                        src={config.imageLarge}
                        alt={config.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Overlay Text */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute bottom-6 left-6 text-white text-left z-10 pointer-events-none">
                        <span className="uppercase tracking-[0.2em] text-xs font-semibold mb-2 block text-white/90">{config.subtitle}</span>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">{config.title}</h2>
                        <div className="pointer-events-auto inline-block">
                            <Button className="bg-white text-black hover:bg-white/90 rounded-full gap-2">
                                {config.buttonText} <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </Link>

                {/* Right Side Grid */}
                <div className="grid grid-cols-2 gap-2 h-[500px] md:h-full">

                    {/* Top Right - Link to Crepe */}
                    <Link href="/products?fabric=crepe" className="relative col-span-2 h-full overflow-hidden rounded-xl group block">
                        <div className="absolute inset-0 z-10 bg-black/0 group-hover:bg-white/10 transition-colors duration-300 pointer-events-none" />
                        <Image
                            src={config.imageTopRight}
                            alt={`${config.title} Detail 1`}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </Link>

                    {/* Bottom Right 1 - Link to Packs */}
                    <Link href="/products?category=pack" className="relative h-full overflow-hidden rounded-xl group block">
                        <div className="absolute inset-0 z-10 bg-black/0 group-hover:bg-white/10 transition-colors duration-300 pointer-events-none" />
                        <Image
                            src={config.imageBottomRight1}
                            alt={`${config.title} Detail 2`}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </Link>

                    {/* Bottom Right 2 - Link to Accessories (or standard) */}
                    <Link href="/products?category=accessoire" className="relative h-full overflow-hidden rounded-xl group block">
                        <div className="absolute inset-0 z-10 bg-black/0 group-hover:bg-white/10 transition-colors duration-300 pointer-events-none" />
                        <Image
                            src={config.imageBottomRight2}
                            alt={`${config.title} Detail 3`}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </Link>
                </div>
            </div>
        </section>
    )
}
