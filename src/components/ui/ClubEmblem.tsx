import Image from "next/image";

/** The original artwork is rectangular. Align its printed ring with the circular mount. */
export function ClubEmblem() {
  return (
    <span className="club-emblem" aria-hidden="true">
      <Image
        src="/assets/club-emblem-original.jpg"
        width={1280}
        height={1184}
        alt=""
        priority
      />
    </span>
  );
}
