import {ProfileFake} from "@/app/(public)/profile-fake/ProfileFake";
import type {Metadata} from "next";

export const metadata: Metadata = {
    title: 'ProfileFake'
}

export default function Profile() {

    return (
       <ProfileFake/>
    );
}