import {PAGES} from "@/config/pages.config";

export type IMenuItem = {
    href: string;
    label: string;
}

export const MENU = [
    {href: PAGES.HOME, label: 'Home'},
    {href: PAGES.EXPLORE, label: 'Explore'},
    {href: PAGES.PROFILE_FAKE, label: 'Profile'},
    { href: PAGES.SHOP, label: 'Shop' },
]