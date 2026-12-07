import Image from "next/image";
import type { ArchiveEntry } from "@/content/archiveEntries";

export function EntryArtwork({
  entry,
  notice = false,
}: {
  entry: ArchiveEntry;
  notice?: boolean;
}) {
  if (entry.image) {
    const documentImage =
      notice ||
      entry.coverFit === "contain" ||
      entry.image.includes("/achievements/");
    return (
      <div
        className={
          "entry-art" + (documentImage ? " art-document" : " art-photo")
        }
      >
        <Image
          src={entry.image}
          alt={entry.imageAlt ?? entry.title}
          width={900}
          height={600}
          unoptimized
          sizes="(min-width:1000px) 40vw, 90vw"
        />
      </div>
    );
  }
  if (notice)
    return (
      <div className="entry-art art-notice" aria-hidden="true">
        <div className="notice-folio">
          <small>{entry.publisher}</small>
          <strong>
            {entry.title.includes("表彰")
              ? "表彰通知"
              : entry.category === "招新相关"
                ? "招募通知"
                : entry.category}
          </strong>
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  if (entry.illustration)
    return <CourseIllustration topic={entry.illustration} />;
  return (
    <div className="entry-art art-type" aria-hidden="true">
      <div className="type-waves">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ transform: `rotate(${-30 + i * 4}deg)` }} />
        ))}
      </div>
      <span>
        {entry.date.slice(0, 4)}
        <b>{entry.date.slice(5).replace("-", ".")}</b>
      </span>
    </div>
  );
}

// Original diagrams for sessions with no event photograph.
function CourseIllustration({
  topic,
}: {
  topic: NonNullable<ArchiveEntry["illustration"]>;
}) {
  return (
    <div
      aria-hidden="true"
      className={"entry-art course-illustration course-" + topic}
    >
      <svg
        viewBox="0 0 480 240"
        preserveAspectRatio="xMidYMid meet"
        focusable="false"
      >
        {topic === "web" && (
          <g>
            <g className="diagram-lines">
              <rect x="39" y="67" width="129" height="102" rx="7" />
              <path d="M40 92h127" />
              <path d="M64 116l-9 8 9 8m24-16 9 8-9 8m-8-19-7 23" />
              <path d="M182 104h97m-9-7 10 7-10 7m9 26h-97m9-7-10 7 10 7" />
              {[0, 1, 2].map((i) => (
                <g key={i}>
                  <rect
                    x="299"
                    y={64 + i * 39}
                    width="133"
                    height="30"
                    rx="5"
                  />
                  <path d={`M318 ${80 + i * 39}h72`} />
                  <circle cx="411" cy={80 + i * 39} r="2" />
                </g>
              ))}
            </g>
            <text x="39" y="199">
              浏览器
            </text>
            <text x="299" y="199">
              服务器
            </text>
          </g>
        )}
        {topic === "model" && (
          <g>
            <g className="diagram-lines">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <path
                  key={i}
                  d={`M 64 ${134 - i * 7} l 114 -52 114 52 -114 53 Z`}
                />
              ))}
              <path d="M300 115h53m-9-7 10 7-10 7" />
              <rect x="369" y="94" width="62" height="42" rx="6" />
            </g>
            <text x="72" y="206">
              大语言模型
            </text>
            <text x="376" y="121">
              输出
            </text>
          </g>
        )}
        {topic === "git" && (
          <g>
            <g className="diagram-lines">
              <path d="M43 145h392M105 145c28 0 22-61 60-61h92c35 0 41 61 77 61" />
              {[
                [67, 145],
                [105, 145],
                [198, 84],
                [255, 84],
                [334, 145],
                [409, 145],
              ].map(([cx, cy]) => (
                <circle key={cx} cx={cx} cy={cy} r="8" />
              ))}
            </g>
            <text x="44" y="198">
              Git 版本控制
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
