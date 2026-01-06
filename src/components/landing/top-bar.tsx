"use client"

import { Instagram, Youtube, ChevronDown } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTranslation } from "react-i18next"
import { useCurrency } from "@/context/currency-context"

export function TopBar() {
    // 1. Consume Hooks
    const { i18n } = useTranslation()
    const { currency, setCurrency } = useCurrency()

    // Language Handler
    const handleLanguageChange = (lang: string) => {
        i18n.changeLanguage(lang.toLowerCase())
    }

    // Helper to generic
    const language = i18n.language ? i18n.language.toUpperCase() : "FR"

    return (
        <div className="w-full bg-[#F4F1EC] text-[#1a4d45] text-xs py-2 px-4 border-b border-[#1a4d45]/10">
            <div className="container mx-auto flex justify-between items-center font-medium">

                {/* Left: Social Icons (Hidden on mobile) */}
                <div className="hidden md:flex items-center gap-5">
                    <a href="#" className="hover:text-primary transition-colors hover:scale-110 duration-200">
                        <Instagram className="h-3.5 w-3.5" />
                        <span className="sr-only">Instagram</span>
                    </a>
                    <a href="#" className="hover:text-primary transition-colors hover:scale-110 duration-200">
                        <Youtube className="h-3.5 w-3.5" />
                        <span className="sr-only">YouTube</span>
                    </a>
                    <a href="#" className="hover:text-primary transition-colors hover:scale-110 duration-200">
                        {/* Custom TikTok Icon SVG */}
                        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" /></svg>
                        <span className="sr-only">TikTok</span>
                    </a>
                    <a href="#" className="hover:text-primary transition-colors hover:scale-110 duration-200">
                        {/* Pinterest Icon SVG (simplified) */}
                        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.399.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.173 0 7.41 2.967 7.41 6.93 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.62 0 12.017 0z" /></svg>
                        <span className="sr-only">Pinterest</span>
                    </a>
                </div>

                {/* Center: Promo Code */}
                <div className="flex-1 text-center">
                    <span className="tracking-wide">PROMO CODE: </span>
                    <span className="font-bold">ROSE23</span>
                </div>

                {/* Right: Selectors (Independent) */}
                <div className="hidden md:flex items-center gap-3 text-[10px] font-bold tracking-wider uppercase">

                    {/* 2. Currency Selector (Independent) */}
                    <DropdownMenu>
                        <DropdownMenuTrigger className="flex items-center gap-1 cursor-pointer hover:text-primary/70 transition-colors bg-transparent border-none outline-none">
                            <span suppressHydrationWarning>{currency === "DH" ? "MAD" : currency}</span>
                            <ChevronDown className="h-3 w-3" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="text-xs bg-white z-[100] shadow-md border border-gray-200 min-w-[60px]">
                            <DropdownMenuItem onClick={() => setCurrency("DH")} className="cursor-pointer hover:bg-gray-100">MAD (DH)</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setCurrency("EUR")} className="cursor-pointer hover:bg-gray-100">EUR (€)</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setCurrency("USD")} className="cursor-pointer hover:bg-gray-100">USD ($)</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <span className="w-px h-3 bg-current opacity-20"></span>

                    {/* 3. Language Selector (Independent) */}
                    <DropdownMenu>
                        <DropdownMenuTrigger className="flex items-center gap-1 cursor-pointer hover:text-primary/70 transition-colors bg-transparent border-none outline-none">
                            <span suppressHydrationWarning>{language}</span>
                            <ChevronDown className="h-3 w-3" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="text-xs bg-white z-[100] shadow-md border border-gray-200">
                            <DropdownMenuItem onClick={() => handleLanguageChange("EN")} className="cursor-pointer hover:bg-gray-100">English</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleLanguageChange("FR")} className="cursor-pointer hover:bg-gray-100">Français</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleLanguageChange("AR")} className="cursor-pointer hover:bg-gray-100">العربية</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                </div>
            </div>
        </div>
    )
}
