import Link from "next/link";
import Image from "next/image";

export function Header() {
    return (
        <header className='border-b border-white/10 px-6 py-4 flex items-center justify-between bg-black'>
            <Link href="/" className="flex items-center gap-3">
                <Image
                    src="/icons8-x-logo-48.png"
                    alt="X Logo"
                    width={28}
                    height={28}
                    priority
                    />
            </Link>
            <nav className="flex gap-6 text-white/80">
                <Link href="/">Home Page</Link>
                <Link href="/">Explore</Link>
                <Link href="/">Profile</Link>
            </nav>
        </header>
    )
}