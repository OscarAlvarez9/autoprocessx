"use client"

import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"

export interface BreadcrumbItem {
    label: string
    href?: string
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[]
    className?: string
}

const SITE_URL = "https://www.seoscar.com"

export default function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
    const trail: BreadcrumbItem[] = [{ label: "Inicio", href: "/" }, ...items]

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.filter((item, i) => item.href || i === trail.length - 1).map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.label,
            ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
        })),
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <nav aria-label="Breadcrumb" className={`flex items-center ${className}`}>
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-3 text-[11.5px] font-bold uppercase tracking-[0.12em]">
                    {trail.map((item, i) => {
                        const isLast = i === trail.length - 1
                        return (
                            <li key={`${item.label}-${i}`} className="flex min-w-0 items-center gap-2">
                                {i > 0 && <ChevronRight className="h-3 w-3 text-zinc-400" />}
                                {isLast || !item.href ? (
                                    <span
                                        aria-current={isLast ? "page" : undefined}
                                        className="text-[#09090B] truncate max-w-[220px] md:max-w-none"
                                    >
                                        {i === 0 && <Home className="h-3 w-3 inline-block mr-1.5 -mt-0.5" />}
                                        {item.label}
                                    </span>
                                ) : (
                                    <Link
                                        href={item.href}
                                        className="relative text-zinc-500 hover:text-accent transition-colors flex items-center gap-1.5 after:absolute after:inset-x-0 after:-inset-y-3.5 after:content-['']"
                                    >
                                        {i === 0 && <Home className="h-3 w-3" />}
                                        {item.label}
                                    </Link>
                                )}
                            </li>
                        )
                    })}
                </ol>
            </nav>
        </>
    )
}
