import type {ITweet} from "@/shared/types/tweet.interface";

export const TWEETS: ITweet[] = [
    {
        author: 'redgroup',
        text: 'Theory is nice, but practice is what actually builds your skills.',
    },
    {
        author: 'jsx_queen',
        text: '95% of front-end bugs: "I forgot to add key prop"',
    },
    {
        author: 'react_snack',
        text: "You don't need Redux for everything. useState is enough most of the time.",
    },
    {
        author: 'layout_lord',
        text: 'Stop using 12 nested divs. CSS Grid exists. Use it.',
    },
    {
        author: 'vite_ninja',
        text: 'Vite is so fast it makes me suspicious. Like.. how?',
    },
    {
        author: 'state_of_hooks',
        text: 'Custom hooks are great until you forget what they do 2 weeks later.',
    },
];