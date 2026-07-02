import type {ITweet} from "@/shared/types/tweet.interface";
import Image from "next/image";

interface Props {
    tweet: ITweet;
}

export function Tweet({tweet}: Props){
    return <div>
        <Image src={'/icons8-x-logo-48.png'} alt={'X logo'} width={35} height={35} />
        <span>@{tweet.author}</span>
        <p>{tweet.text}</p>
    </div>
}