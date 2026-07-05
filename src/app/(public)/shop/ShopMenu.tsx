// components/ShopMenu.tsx
'use client'

import { MenuItem } from '@/components/MenuItem'
import { PAGES } from '@/config/pages.config'
import { usePathname } from 'next/navigation' // 36.8k (gzipped: 8.1k)
import { match } from 'path-to-regexp' // 4.5k (gzipped: 2k)

export function ShopMenu() {
    const pathname = usePathname()

    return (
        <nav className="flex items-center gap-4 mb-5">
            <MenuItem
                menuItem={{ href: PAGES.SHOP, label: 'SSR' }}
                isActive={!!match(PAGES.SHOP)(pathname)}  // 👈 Исправлено
            />
            <MenuItem
                menuItem={{ href: PAGES.SSG, label: 'SSG' }}
                isActive={!!match(PAGES.SSG)(pathname)}   // 👈 Исправлено
            />
            <MenuItem
                menuItem={{ href: PAGES.ISR, label: 'ISR' }}
                isActive={!!match(PAGES.ISR)(pathname)}   // 👈 Исправлено
            />
        </nav>
    )
}