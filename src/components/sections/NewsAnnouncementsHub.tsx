import Link from "next/link";
import { newsEntries, noticeEntries } from "@/content/archiveEntries";
import { FieldLines } from "@/components/ui/FieldLines";
import { UpdatesCarousel } from "./UpdatesCarousel";

export function NewsAnnouncementsHub() {
  return (
    <section
      id="updates"
      aria-label="资讯动态"
      className="field-surface paper-section updates-section"
    >
      <FieldLines tone="light" pattern="traces" />
      <div className="editorial-wrap news-bulletin-spread">
        <UpdatesCarousel items={newsEntries.slice(0, 5)} />
        <aside className="home-notices" aria-label="通知公告">
          <div className="hub-heading">
            <h2>通知公告</h2>
            <Link href="/announcements/">
              全部公告 <span aria-hidden>↗</span>
            </Link>
          </div>
          <ul>
            {noticeEntries.slice(0, 4).map((notice) => (
              <li key={notice.href}>
                <Link href={notice.href}>
                  <time dateTime={notice.date}>
                    <span>{notice.date.slice(8)}</span>
                    {notice.date.slice(0, 7).replace("-", ".")}
                  </time>
                  <div>
                    <p className="press-meta">
                      {notice.pinned && "置顶 · "}
                      {notice.category}
                    </p>
                    <h3>{notice.title}</h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
