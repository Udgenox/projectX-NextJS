'use client'

import {MENU} from "@/components/menu.data";
import {MenuItem} from "@/components/MenuItem";
import {usePathname} from "next/navigation";
import {match} from "path-to-regexp";

export const Menu = () => {
    const pathname = usePathname()

    console.log('📍 Current pathname:', pathname);
    console.log('📋 MENU items:', MENU);

    return (
        <nav className="flex gap-6">
            {MENU.map(menuItem => (<MenuItem key={menuItem.label} menuItem={menuItem} isActive={pathname === menuItem.href}/>
            ))}
        </nav>
    )
}