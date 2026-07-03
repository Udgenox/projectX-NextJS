//
// export const PAGES = {
//     PROFILE: (username:string) => '/u/${username}',
// }

class PagesConfig {
    PROFILE(username:string) {
        return '/u/${username}'
    }
}

export const PAGES = new PagesConfig()