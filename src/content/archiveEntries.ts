import {
  announcements,
  sortAnnouncements,
  type Announcement,
} from "./announcements";
import { news, type NewsItem } from "./news";
import { withNewsMedia } from "./newsMedia";

export interface ArchiveEntry {
  href: string;
  title: string;
  summary: string;
  date: string;
  dateNote?: string;
  category: string;
  publisher?: string;
  pinned?: boolean;
  image?: string;
  imageAlt?: string;
  coverFit?: NewsItem["coverFit"];
  illustration?: NewsItem["illustration"];
}

function newsEntry(item: NewsItem): ArchiveEntry {
  const media = withNewsMedia(item);
  return {
    href: `/news/${item.slug}/`,
    title: item.title,
    category: item.category,
    date: item.date,
    dateNote: item.dateNote,
    summary: item.summary,
    illustration: item.illustration,
    coverFit: item.coverFit,
    image: media.coverPlaceholder ? undefined : media.resolvedCover,
  };
}
function noticeEntry(item: Announcement): ArchiveEntry {
  return {
    href: item.href ?? `/announcements/${item.slug}/`,
    title: item.title,
    category: item.category,
    date: item.date,
    publisher: item.publisher,
    summary: item.summary,
    pinned: item.pinned,
    image: item.poster?.src,
    imageAlt: item.poster?.alt,
  };
}
export const newsEntries = [...news]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map(newsEntry);
export const noticeEntries = [...announcements]
  .sort(sortAnnouncements)
  .map(noticeEntry);
