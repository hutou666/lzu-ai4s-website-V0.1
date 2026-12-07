import type { ReactNode } from "react";
import { FieldLines, type Motif } from "./FieldLines";

interface PageBannerProps {
  label: string;
  title: string;
  description?: string;
  children?: ReactNode;
  motif: Motif;
}

export function PageBanner({
  label,
  title,
  description,
  children,
  motif,
}: PageBannerProps) {
  return (
    <header
      className={
        children ? "editorial-banner banner-with-summary" : "editorial-banner"
      }
    >
      <FieldLines bannerMotif={motif} />
      <div className="editorial-wrap banner-copy">
        <div className="banner-introduction">
          <p className="editorial-kicker" lang="en">
            {label}
          </p>
          <h1>{title}</h1>
          {description && <p className="banner-deck">{description}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}
