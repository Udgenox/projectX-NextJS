// app/shop/layout.tsx
import {ShopMenu} from "@/app/(public)/shop/ShopMenu";
import type { PropsWithChildren } from 'react'


export default function ShopLayout({ children }: PropsWithChildren<unknown>) {
    return (
        <div className="w-full max-w-4xl mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Shop</h1>
            <ShopMenu />
            {children}
        </div>
    )
}