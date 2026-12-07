import Image from "next/image";
import type { EntryPhase } from "./heroIntroConfig";

export function HeroIntroOverlay({
  phase,
  play,
}: {
  phase: EntryPhase;
  play: () => void;
}) {
  return (
    <div
      className="entry-console"
      aria-hidden={phase !== "ready"}
      inert={phase !== "ready"}
    >
      <button
        type="button"
        className="entry-trigger"
        onClick={play}
        aria-label="点击社团 LOGO，进入首页"
      >
        <span className="entry-emblem">
          <i className="entry-dial" aria-hidden />
          <i className="entry-ripple" aria-hidden />
          <Image
            src="/assets/club-logo.jpg"
            width={128}
            height={128}
            alt=""
            priority
          />
        </span>
        <span className="entry-name">兰州大学 AI 探索者联盟</span>
        <span className="entry-english" lang="en">
          AI for Science · Lanzhou University
        </span>
        <span className="entry-launch">
          点击徽标进入 <span aria-hidden>↗</span>
        </span>
      </button>
    </div>
  );
}
