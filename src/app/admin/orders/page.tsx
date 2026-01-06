"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useOrder } from "@/context/order-context"

export default function OrdersPage() {
    const { orders, updateOrderStatus } = useOrder()

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Gestion des Commandes</h2>

            <Card>
                <CardHeader>
                    <CardTitle>Commandes Récentes</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <table className="w-full caption-bottom text-sm px-4">
                            <thead className="[&_tr]:border-b">
                                <tr className="border-b transition-colors hover:bg-muted/50">
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">ID</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Client</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Date</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Total</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Statut</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Action</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {orders.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="p-8 text-center text-muted-foreground">
                                            Aucune commande pour le moment.
                                        </td>
                                    </tr>
                                ) : (
                                    orders.map((o) => (
                                        <tr key={o.id} className="border-b transition-colors hover:bg-muted/50">
                                            <td className="p-4 align-middle font-medium">{o.id}</td>
                                            <td className="p-4 align-middle">
                                                <div className="flex flex-col">
                                                    <span className="font-bold">{o.customer.name}</span>
                                                    <span className="text-xs text-muted-foreground">{o.customer.phone}</span>
                                                    <span className="text-xs text-muted-foreground">{o.customer.city}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 align-middle">{o.date}</td>
                                            <td className="p-4 align-middle font-bold">{o.total}</td>
                                            <td className="p-4 align-middle">
                                                <select
                                                    value={o.status}
                                                    onChange={(e) => updateOrderStatus(o.id, e.target.value as any)}
                                                    className="h-8 w-[130px] rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    <option value="En attente">En attente</option>
                                                    <option value="En cours">En cours</option>
                                                    <option value="Expédié">Expédié</option>
                                                    <option value="Livré">Livré</option>
                                                    <option value="Annulé">Annulé</option>
                                                </select>
                                            </td>
                                            <td className="p-4 align-middle">
                                                <Button variant="outline" size="sm">Détails</Button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
