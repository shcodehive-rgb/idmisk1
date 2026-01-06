"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export type Currency = "USD" | "EUR" | "DH"

type CurrencyContextType = {
    currency: Currency
    setCurrency: (curr: Currency) => void
    formatPrice: (priceInDh: number | undefined | null) => string
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
    const [currency, setCurrencyState] = useState<Currency>("EUR")

    // Persistence
    useEffect(() => {
        const savedCurr = localStorage.getItem("app-currency") as Currency
        if (savedCurr && ["USD", "EUR", "DH"].includes(savedCurr)) {
            setCurrencyState(savedCurr)
        }
    }, [])

    const setCurrency = (curr: Currency) => {
        console.log("Currency changed to:", curr)
        setCurrencyState(curr)
        localStorage.setItem("app-currency", curr)
    }

    const formatPrice = (priceInDh: number | undefined | null) => {
        if (priceInDh === undefined || priceInDh === null) return "0 DH"

        switch (currency) {
            case "DH":
                return `${priceInDh} DH`
            case "EUR":
                return `${(priceInDh / 11).toFixed(2)} €`
            case "USD":
                return `${(priceInDh / 10).toFixed(2)} $`
            default:
                return `${priceInDh} DH`
        }
    }

    return (
        <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice }}>
            {children}
        </CurrencyContext.Provider>
    )
}

export const useCurrency = () => {
    const context = useContext(CurrencyContext)
    if (!context) {
        throw new Error("useCurrency must be used within a CurrencyProvider")
    }
    return context
}
