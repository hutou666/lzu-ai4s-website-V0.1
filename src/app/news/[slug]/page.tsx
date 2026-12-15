import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { news, getNewsBySlug } from "@/content/news";
import { withNewsMedia } from "@/content/newsMedia";
import { ReadingArticle } from "@/components/ui/ReadingArticle";
import { PageBanner } from "@/components/ui/PageBanner";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) return { title: "新闻未找到" };
  return { title: item.title, description: item.summary };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) notFound();

  const media = withNewsMedia(item);
  const paragraphs = (item.content ?? item.summary)
    .split(/\n\n+/)
    .filter(Boolean);
  const inlineImages = media.images.slice(1);

  return (
    <>
      <PageBanner
        motif="wave"
        label="News"
        title={item.title}
        description={`${item.category} · ${item.date} ${item.dateNote ?? ""}`.trim()}
      />
      <ReadingArticle>
        <Link className="return-link" href="/news/">
          ← 返回新闻列表
        </Link>
        <div className="editorial-prose">
          <p>{paragraphs[0]}</p>
        </div>
        {!media.coverPlaceholder && media.resolvedCover && (
          <figure>
            <Image
              src={media.resolvedCover}
              alt={item.title}
              width={1000}
              height={750}
              unoptimized
              className="reading-photo"
            />
            {item.coverCredit && <figcaption>{item.coverCredit}</figcaption>}
          </figure>
        )}
        <div className="editorial-prose">
          {paragraphs.slice(1).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {inlineImages.map((src, index) => (
          <figure key={src}>
            <Image
              src={src}
              alt={`${item.title}，现场照片 ${index + 2}`}
              width={1000}
              height={750}
              unoptimized
              className="reading-photo"
            />
          </figure>
        ))}
        {item.source && (
          <a className="editorial-link source-link" href={item.source.href}>
            {item.source.label} <span aria-hidden>↗</span>
          </a>
        )}
      </ReadingArticle>
    </>
  );
}
