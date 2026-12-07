"use client";

import Image from "next/image";
import { useId, useRef } from "react";

export function EvidencePhoto({
  src,
  caption,
}: {
  src: string;
  caption: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const labelId = useId();
  return (
    <>
      <button
        className="evidence-thumb"
        onClick={() => dialog.current?.showModal()}
        aria-label={`放大查看：${caption}`}
      >
        <Image
          src={src}
          alt={caption}
          fill
          unoptimized
          sizes="(min-width:900px) 24vw, 85vw"
          className="object-contain"
        />
        <span aria-hidden="true">⤢</span>
      </button>
      <dialog
        ref={dialog}
        className="evidence-dialog"
        aria-labelledby={labelId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className="evidence-controls">
            <p id={labelId}>{caption}</p>
            <button onClick={() => dialog.current?.close()} autoFocus>
              关闭 <span aria-hidden>×</span>
            </button>
          </div>
          <Image
            src={src}
            alt={caption}
            width={1400}
            height={1050}
            unoptimized
            className="evidence-full"
          />
        </div>
      </dialog>
    </>
  );
}
