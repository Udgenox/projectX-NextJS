'use client'

import {PAGES} from "@/config/pages.config";
import {useRouter} from "next/navigation";

export const ProfileFake = () => {
    const router = useRouter();
    return (
        <div className="min-h-screen flex justify-center px-4 py-8">
            <h1 className={'text-3xl font-bold mb-6'}>Profile Fake</h1>

            <button onClick={() => router.push(PAGES.HOME)} >Go to home</button>
        </div>
    )
}