'use client'

import {useSearchParams} from "next/navigation";

export const ExplorePage = () => {
    const searchParams =  useSearchParams();
    const tag = searchParams.get("tag");

    return (
        <div className="min-h-screen flex justify-center px-4 py-8">
            Explore by #{tag}
        </div>
    )
}