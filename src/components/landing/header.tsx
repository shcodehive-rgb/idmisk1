"use client"

import Link from "next/link";
import { Search, ShoppingBag, User, Truck, LogOut, Package } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useSession, signOut } from "next-auth/react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

import { useTranslation } from "react-i18next"; // Standard i18next hook

export function Header() {
    const { itemCount, setIsOpen } = useCart();
    const { data: session } = useSession();
    const { t } = useTranslation(); // Standard hook usage

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">

                {/* 1. Left: Logo */}
                <div className="flex-1">
                    <Link href="/" className="font-serif font-bold text-2xl tracking-tighter text-primary">
                        IDMISK
                    </Link>
                </div>

                {/* 2. Center: Navigation */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
                    <Link href="/" className="hover:text-primary transition-colors flex items-center gap-2 group">
                        <span>Accueil</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    </Link>

                    {/* Mega Menu for Boutique */}
                    <div className="group relative flex items-center gap-2 cursor-pointer h-20">
                        <Link href="/products" className="hover:text-primary transition-colors flex items-center gap-2">
                            <span>Boutique</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        </Link>

                        {/* Mega Menu Dropdown */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white border border-border shadow-lg rounded-b-lg p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0 z-50 flex gap-12">
                            <div className="flex-1">
                                <h4 className="font-serif font-bold text-lg mb-4 text-primary">Par Tissu</h4>
                                <ul className="space-y-3 text-muted-foreground">
                                    <li><Link href="/products?fabric=soie" className="hover:text-primary transition-colors block p-1">Soie de Médine</Link></li>
                                    <li><Link href="/products?fabric=jersey" className="hover:text-primary transition-colors block p-1">Jersey</Link></li>
                                    <li><Link href="/products?fabric=crepe" className="hover:text-primary transition-colors block p-1">Crêpe</Link></li>
                                    <li><Link href="/products?fabric=mousseline" className="hover:text-primary transition-colors block p-1">Mousseline</Link></li>
                                    <li><Link href="/products?fabric=lycra" className="hover:text-primary transition-colors block p-1">Lycra</Link></li>
                                    <li><Link href="/products?fabric=lycra-degrade" className="hover:text-primary transition-colors block p-1">Lycra Dégradé</Link></li>
                                </ul>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-serif font-bold text-lg mb-4 text-primary">Par Catégorie</h4>
                                <ul className="space-y-3 text-muted-foreground">
                                    <li><Link href="/products?category=hijab" className="hover:text-primary transition-colors block p-1">Hijabs</Link></li>
                                    <li><Link href="/products?category=khimar" className="hover:text-primary transition-colors block p-1">Khimars</Link></li>
                                    <li><Link href="/products?category=pack" className="hover:text-primary transition-colors block p-1">Packs Exclusifs</Link></li>
                                    <li><Link href="/products?category=accessoire" className="hover:text-primary transition-colors block p-1">Accessoires</Link></li>
                                </ul>
                            </div>
                            {/* Visual or Promo area could go here */}
                            <div className="w-1/3 bg-muted/30 rounded-lg p-4 flex items-center justify-center text-center">
                                <div>
                                    <p className="font-serif font-bold text-primary mb-2">Nouveautés</p>
                                    <Link href="/products" className="text-xs underline">Voir tout</Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Link href="/journal" className="hover:text-primary transition-colors flex items-center gap-2 group">
                        <span>Journal</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    </Link>
                </nav>

                {/* 3. Right: Icons */}
                <div className="flex-1 flex justify-end items-center gap-4">
                    <button className="text-foreground/70 hover:text-primary transition-colors">
                        <Search className="h-5 w-5" />
                        <span className="sr-only">Rechercher</span>
                    </button>

                    {session?.user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={session.user.image || ""} alt={session.user.name || ""} />
                                        <AvatarFallback>{session.user.name?.charAt(0) || "U"}</AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end" forceMount>
                                <DropdownMenuLabel className="font-normal">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium leading-none">{session.user.name}</p>
                                        <p className="text-xs leading-none text-muted-foreground">
                                            {session.user.email}
                                        </p>
                                    </div>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href="/my-orders" className="cursor-pointer">
                                        <Package className="mr-2 h-4 w-4" />
                                        <span>Mes Commandes</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => signOut()} className="text-red-600 focus:text-red-600 cursor-pointer">
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>Se déconnecter</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <Button asChild variant="ghost" size="sm" className="hidden md:flex gap-2">
                            <Link href="/login">
                                <User className="h-5 w-5" />
                                <span>Se connecter</span>
                            </Link>
                        </Button>
                    )}
                    <Link href="/my-orders" className="text-foreground/70 hover:text-primary transition-colors">
                        <Truck className="h-5 w-5" />
                        <span className="sr-only">Suivre ma commande</span>
                    </Link>
                    <button
                        onClick={() => setIsOpen(true)}
                        className="relative text-foreground/70 hover:text-primary transition-colors"
                    >
                        <ShoppingBag className="h-5 w-5" />
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                                {itemCount}
                            </span>
                        )}
                        <span className="sr-only">Panier</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
