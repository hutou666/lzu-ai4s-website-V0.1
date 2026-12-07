import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { EditorialArchive } from "@/components/news/EditorialArchive";
import { newsEntries } from "@/content/archiveEntries";
import { newsCategories } from "@/content/news";

export const metadata: Metadata = { title: "新闻动态", description:"社团的周训现场、科研进展和竞赛故事。" };
export default function Page() {
  return <><PageBanner motif="wave" label="News" title="新闻动态" description="社团的周训现场、科研进展和竞赛故事。"/>
    <EditorialArchive section="news" entries={newsEntries} categories={newsCategories}/></>;
}
