import {postTweet} from "@/server-action/post-tweet";

export function TweetForm() {
    return (
        <form action={postTweet} className={'border-white/10 rounded-xl pl-4 bg-neutral-900 text-white space-y-3'}>
            <input
                name={'content'}
                placeholder={'Your content'}
                className={'w-full bg-transparent outline-none text-sm placeholder-gray-500'}/>
            <div className="flex justify-end">
                <button
                    type="submit"
                    className={'bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-gray-200 transition'}
                >
                    Tweet
                </button>
            </div>
        </form>
    )
}