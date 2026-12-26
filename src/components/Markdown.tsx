import Image from "next/image";
import { MarkdownAsync } from "react-markdown";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import CopyButton from "@/components/CopyButton";

export default function Markdown({ content }: { content: string }) {
  return (
    <div className="prose prose-stone max-w-prose dark:prose-invert prose-a:text-brand dark:prose-a:text-brand-light">
      <MarkdownAsync
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeSlug,
          [rehypePrettyCode, { theme: { light: "github-light-high-contrast", dark: "github-dark" }, keepBackground: false }],
        ]}
        components={{
          img: ({ src, alt }) =>
            typeof src === "string" ? (
              <Image src={src} alt={alt ?? ""} width={1200} height={630} sizes="(max-width: 768px) 100vw, 700px" className="h-auto w-full rounded-lg" />
            ) : null,
          pre: ({ children }) => (
            <div className="relative">
              <pre tabIndex={0}>{children}</pre>
              <CopyButton />
            </div>
          ),
        }}
      >
        {content}
      </MarkdownAsync>
    </div>
  );
}
