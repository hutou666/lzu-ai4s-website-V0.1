import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { EditorialArchive } from "@/components/news/EditorialArchive";
import { noticeEntries } from "@/content/archiveEntries";
import { announcementCategories } from "@/content/announcements";

export const metadata: Metadata = {
  title: "通知公告",
  description: "查阅招新通知、活动安排和社团公示。",
};
export default function Page() {
  return (
    <>
      <PageBanner
        motif="channels"
        label="Notices"
        title="通知公告"
        description="查阅招新通知、活动安排和社团公示。"
      />
      <EditorialArchive
        section="announcements"
        entries={noticeEntries}
        categories={announcementCategories}
      />
    </>
  );
}
