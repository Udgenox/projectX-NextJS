import {PAGES} from "@/config/pages.config";
import type {ITweet} from "@/shared/types/tweet.interface";
import Image from "next/image";
import Link from "next/link";

interface Props {
    tweet: ITweet;
}

export function Tweet({tweet}: Props){
    return <div>
        <Image src={'/icons8-x-logo-48.png'} alt={'X logo'} width={35} height={35} />
        <Link href={PAGES.PROFILE(tweet.author)}>@{tweet.author}</Link>
        <p>{tweet.text}</p>
    </div>
}