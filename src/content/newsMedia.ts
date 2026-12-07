import { newsMediaByDate } from "./media/news.generated";
import type { NewsItem } from "./news";

export type NewsWithMedia = NewsItem & {
  resolvedCover: string;
  coverPlaceholder: boolean;
  images: string[];
};

export function withNewsMedia(item: NewsItem): NewsWithMedia {
  if (item.cover && !item.coverPlaceholder) {
    return { ...item, resolvedCover: item.cover, coverPlaceholder: false, images: [item.cover, ...(item.gallery ?? [])] };
  }
  const media = newsMediaByDate[item.date];
  const resolvedCover = media?.cover ?? item.cover;
  return {
    ...item,
    resolvedCover,
    coverPlaceholder: !media?.cover,
    images: media?.images ?? [],
  };
}
