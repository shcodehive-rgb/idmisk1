"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

const CATEGORIES = [
    {
        id: 1,
        title: "Jersey Premium",
        subtitle: "Confort absolu au quotidien",
        image: "/id.jpg", // Placeholder
        link: "/products?fabric=Jersey",
        size: "large", // Main hero of the grid
        color: "text-white"
    },
    {
        id: 2,
        title: "Soie de Médine",
        subtitle: "Élégance fluide",
        image: "/id.jpg",
        link: "/products?fabric=Soie",
        size: "normal",
        color: "text-white"
    },
    {
        id: 3,
        title: "Packs Cadeaux",
        subtitle: "Le plaisir d'offrir",
        image: "/id.jpg",
        link: "/products?category=pack",
        size: "normal",
        color: "text-white"
    },
    {
        id: 4,
        title: "Nouveautés 2026",
        subtitle: "Découvrez la nouvelle collection",
        image: "/id.jpg",
        link: "/products?sort=newest",
        size: "wide", // Spans full width of remaining space
        color: "text-white"
    }
]

export function Moodboard() {
    return (
        <section className="container mx-auto px-4 md:px-6 py-16 md:py-24">
            <div className="flex flex-col items-start mb-8 md:mb-12">
                <span className="text-sm font-medium text-primary tracking-widest uppercase mb-2">
                    Explorer
                </span>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
                    Inspiration
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[1200px] md:h-[600px]">
                {CATEGORIES.map((item) => (
                    <Link
                        key={item.id}
                        href={item.link}
                        className={cn(
                            "group relative overflow-hidden rounded-xl bg-muted",
                            item.size === "large" && "md:col-span-2 md:row-span-2",
                            item.size === "wide" && "md:col-span-2 md:row-span-1",
                            item.size === "normal" && "md:col-span-1 md:row-span-1"
                        )}
                    >
                        {/* Background Image */}
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 group-hover:opacity-70 transition-opacity" />

                        {/* Content */}
                        <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                            <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-white/80 text-xs md:text-sm font-medium uppercase tracking-wider mb-2">
                                    {item.subtitle}
                                </p>
                                <h3 className="text-white text-2xl md:text-3xl font-serif font-bold flex items-center gap-2">
                                    {item.title}
                                    <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-white" />
                                </h3>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    )
}
