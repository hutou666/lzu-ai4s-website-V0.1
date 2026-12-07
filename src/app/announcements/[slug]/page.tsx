import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReadingArticle } from "@/components/ui/ReadingArticle";
import { PageBanner } from "@/components/ui/PageBanner";
import { announcements, getAnnouncementBySlug } from "@/content/announcements";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return announcements
    .filter((item) => !item.href)
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getAnnouncementBySlug((await params).slug);
  return { title: item?.title, description: item?.summary };
}

export default async function AnnouncementPage({ params }: Props) {
  const item = getAnnouncementBySlug((await params).slug);
  if (!item || item.href) notFound();

  return (
    <>
      <PageBanner
        motif="channels"
        label="Notices"
        title={item.title}
        description={[item.publisher, item.date].filter(Boolean).join(" · ")}
      />
      <ReadingArticle>
        <Link href="/announcements/" className="return-link">
          ← 返回通知公告
        </Link>
        <div className="editorial-prose">
          {(item.content ?? item.summary).split("\n\n").map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {item.action && (
          <a href={item.action.href} className="action-ink mt-7">
            {item.action.label}
            <span aria-hidden>↗</span>
          </a>
        )}
        {item.poster && (
          <figure>
            <a href={item.poster.src} aria-label="查看招新海报原图">
              <Image
                src={item.poster.src}
                alt={item.poster.alt}
                width={item.poster.width}
                height={item.poster.height}
                className="reading-photo"
              />
            </a>
          </figure>
        )}
      </ReadingArticle>
    </>
  );
}
