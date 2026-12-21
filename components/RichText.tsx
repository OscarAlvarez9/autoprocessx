import Image from "next/image"
import Link from "next/link"
import { documentToReactComponents, type Options } from "@contentful/rich-text-react-renderer"
import {
    BLOCKS,
    INLINES,
    MARKS,
    type Document,
    type Block,
    type Inline,
} from "@contentful/rich-text-types"
import type { ReactNode } from "react"

interface RichTextProps {
    document?: Document
}

const options: Options = {
    renderMark: {
        [MARKS.BOLD]: (children) => <strong className="font-black text-[#14201D]">{children}</strong>,
        [MARKS.ITALIC]: (children) => <em className="italic">{children}</em>,
        [MARKS.UNDERLINE]: (children) => <span className="underline">{children}</span>,
        [MARKS.CODE]: (children) => (
            <code className="px-1.5 py-0.5 rounded bg-[#F1EEE1] border border-[#E1DCCB] text-[#013E37] text-[0.9em] font-mono [overflow-wrap:anywhere]">
                {children}
            </code>
        ),
    },
    renderNode: {
        [BLOCKS.PARAGRAPH]: (_node, children) => (
            <p className="text-[#26332F] text-[17px] md:text-lg font-medium leading-[1.7] mb-5">
                {children}
            </p>
        ),
        // La página ya tiene su H1 (el título del post). Un heading-1 del cuerpo
        // nunca debe salir como h1; lib/contentful.ts los renumera, y esto es
        // la red por si llega alguno sin pasar por ahí.
        [BLOCKS.HEADING_1]: (_node, children) => (
            <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-fraunces)] font-semibold text-[#14201D] tracking-tight leading-[1.2] text-pretty scroll-mt-28 mt-10 mb-4">
                {children}
            </h2>
        ),
        [BLOCKS.HEADING_2]: (_node, children) => (
            <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-fraunces)] font-semibold text-[#14201D] tracking-tight leading-[1.2] text-pretty scroll-mt-28 mt-10 mb-4">
                {children}
            </h2>
        ),
        [BLOCKS.HEADING_3]: (_node, children) => (
            <h3 className="text-xl md:text-2xl font-[family-name:var(--font-fraunces)] font-semibold text-[#14201D] tracking-tight leading-[1.25] text-pretty scroll-mt-28 mt-8 mb-3">
                {children}
            </h3>
        ),
        [BLOCKS.HEADING_4]: (_node, children) => (
            <h4 className="text-lg md:text-xl font-[family-name:var(--font-fraunces)] font-semibold text-[#14201D] tracking-tight leading-[1.3] text-pretty scroll-mt-28 mt-6 mb-3">
                {children}
            </h4>
        ),
        [BLOCKS.HEADING_5]: (_node, children) => (
            <h5 className="text-base md:text-lg font-[family-name:var(--font-fraunces)] font-semibold text-[#14201D] tracking-tight leading-[1.3] text-pretty scroll-mt-28 mt-6 mb-2">
                {children}
            </h5>
        ),
        [BLOCKS.UL_LIST]: (_node, children) => (
            <ul className="list-disc list-outside pl-5 md:pl-6 space-y-2.5 mb-6 text-[17px] md:text-lg leading-[1.7] text-[#26332F] marker:text-[#013E37]">
                {children}
            </ul>
        ),
        [BLOCKS.OL_LIST]: (_node, children) => (
            <ol className="list-decimal list-outside pl-6 space-y-2.5 mb-6 text-[17px] md:text-lg leading-[1.7] text-[#26332F] marker:text-[#013E37] marker:font-black">
                {children}
            </ol>
        ),
        [BLOCKS.LIST_ITEM]: (_node, children) => (
            <li className="text-[#26332F] leading-[1.7] [&>p]:mb-0">{children}</li>
        ),
        [BLOCKS.QUOTE]: (_node, children) => (
            <blockquote className="my-8 pl-5 border-l-2 border-[#013E37] italic text-[#26332F] [&>p]:text-lg [&>p]:font-medium">
                {children}
            </blockquote>
        ),
        [BLOCKS.HR]: () => <hr className="my-10 border-[#E1DCCB]" />,
        // Tablas de criterios (p. ej. qué hacer con un producto agotado). En
        // móvil se desplazan en horizontal dentro de su caja, sin romper la página.
        [BLOCKS.TABLE]: (_node, children) => (
            <div className="my-8 overflow-x-auto overscroll-x-contain rounded-2xl border border-[#E1DCCB] bg-[#FEFDF9] [-webkit-overflow-scrolling:touch]">
                <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                    <tbody>{children}</tbody>
                </table>
            </div>
        ),
        [BLOCKS.TABLE_ROW]: (_node, children) => (
            <tr className="border-b border-[#E1DCCB] last:border-b-0">{children}</tr>
        ),
        [BLOCKS.TABLE_HEADER_CELL]: (_node, children) => (
            <th className="bg-[#F3F0E4] px-4 py-3 align-top font-black text-[#14201D] [&>p]:mb-0 [&>p]:text-[14px]">{children}</th>
        ),
        [BLOCKS.TABLE_CELL]: (_node, children) => (
            <td className="px-4 py-3 align-top text-[#26332F] [&>p]:mb-0 [&>p]:text-[15px] [&>p]:leading-relaxed">{children}</td>
        ),
        [BLOCKS.EMBEDDED_ASSET]: (node: Block | Inline) => {
            const file = (node.data?.target?.fields as Record<string, unknown>)?.file as
                | { url?: string; details?: { image?: { width?: number; height?: number } } }
                | undefined
            const title = (node.data?.target?.fields as Record<string, unknown>)?.title as string | undefined
            const description = (node.data?.target?.fields as Record<string, unknown>)?.description as
                | string
                | undefined
            const url = file?.url
            if (!url) return null
            const src = url.startsWith("//") ? `https:${url}` : url
            const width = file.details?.image?.width ?? 1200
            const height = file.details?.image?.height ?? 700
            return (
                <figure className="my-8 rounded-2xl overflow-hidden border border-[#E1DCCB] bg-[#FEFDF9]">
                    <Image
                        src={src}
                        alt={description ?? title ?? ""}
                        width={width}
                        height={height}
                        className="w-full h-auto object-contain"
                    />
                    {description && (
                        <figcaption className="px-4 md:px-5 py-3 text-sm text-[#5E6B63] font-medium border-t border-[#E1DCCB]">
                            {description}
                        </figcaption>
                    )}
                </figure>
            )
        },
        [INLINES.HYPERLINK]: (node, children) => {
            const href = (node.data as { uri?: string })?.uri ?? "#"
            const isExternal = href.startsWith("http")
            return isExternal ? (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#013E37] underline-offset-4 hover:underline"
                >
                    {children as ReactNode}
                </a>
            ) : (
                <Link href={href} className="text-[#013E37] underline-offset-4 hover:underline">
                    {children as ReactNode}
                </Link>
            )
        },
    },
}

export default function RichText({ document }: RichTextProps) {
    if (!document) return null
    return <>{documentToReactComponents(document, options)}</>
}
