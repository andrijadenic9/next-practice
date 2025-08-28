'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function TopNav() {
    const pathName = usePathname()
    const items = [
        {
            href: '/',
            label: 'Home',
        },
        { href: '/about', label: 'About us' },
        { href: '/contact', label: 'Contact' },
    ]
    return (
        <header className="border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6">
                <div className="font-semibold">Brand</div>
                <nav
                    aria-label="Primary"
                    className="hidden md:block md:absolute md:left-1/2 md:-translate-x-1/2"
                >
                    <ul className="flex flex-row gap-6 p-3 ">
                        {items.map((item, i) => {
                            return (
                                <li key={i} className="hover:underline">
                                    <Link
                                        href={item.href}
                                        className={
                                            pathName === item.href
                                                ? 'text-blue-500'
                                                : undefined
                                        }
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </nav>
                <Image
                    alt="Logo"
                    src={'/logo.webp'}
                    width={30}
                    height={30}
                    className="hidden md:block"
                />
                <div className="block md:hidden ">
                    <button
                        aria-label="open hamburger menu"
                        className="cursor-pointer"
                    >
                        ☰
                    </button>
                </div>
            </div>
        </header>
    )
}
