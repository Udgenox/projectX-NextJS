import {ExplorePage} from "@/app/(public)/explore/Explore";
import type {Metadata} from "next";
import {Suspense} from "react";

export const metadata: Metadata = {
    title: 'Explore',
}

export default function Explore() {

    return (
        <Suspense>
            <ExplorePage />
        </Suspense>

    );
}