'use client'

import type {IMenuItem} from "@/components/menu.data";
import Link from "next/link";
import clsx from 'clsx';

export type Props = {
    menuItem: IMenuItem,
    isActive: boolean
}

export const MenuItem = ({menuItem, isActive} : Props) => {
    console.log(`🎯 ${menuItem.label}: isActive = ${isActive}`);

    return (
        <Link href={menuItem.href} className={isActive ? 'text-white' : 'text-white/50'}>
            {menuItem.label}
        </Link>
    )
}