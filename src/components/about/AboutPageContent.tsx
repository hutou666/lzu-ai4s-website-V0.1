import { FieldLines } from "@/components/ui/FieldLines";
import Link from "next/link";
import { aboutPage, aboutPageMedia } from "@/content/about";
import { AboutImageSlot } from "@/components/about/AboutImageSlot";
import { PageBanner } from "@/components/ui/PageBanner";
import { affiliatedCollege } from "@/content/site";

function AboutIntro() {
  const intro = aboutPage.sections.find((section) => section.id === "intro")!;
  return (
    <section id="intro" className="paper-section field-surface"><FieldLines tone="light" />
      <div className="editorial-wrap intro-spread">
        <div className="intro-copy">
          <h2 className="editorial-heading">{intro.title}</h2>
          <p className="intro-lead">{intro.paragraphs[0]}</p>
          <div className="editorial-prose">
            <p>{intro.paragraphs[1]}</p>
          </div>
          <dl className="intro-figures">
            {intro.figures.map((figure) => (
              <div key={figure.label}>
                <dt>
                  {figure.label}
                  {"note" in figure && (
                    <small className="block">{figure.note}</small>
                  )}
                </dt>
                <dd>
                  {figure.value}
                  <small>{figure.unit}</small>
                </dd>
              </div>
            ))}
          </dl>
          <Link href="/#history" className="editorial-link mt-5">查看发展历程 <span aria-hidden>→</span></Link>
        </div>
        <AboutImageSlot image={aboutPageMedia.intro} />
      </div>
    </section>
  );
}

function AboutAffiliationPhilosophy() {
  const affiliation = aboutPage.sections.find(
    (section) => section.id === "affiliation",
  )!;
  const philosophy = aboutPage.sections.find(
    (section) => section.id === "philosophy",
  )!;
  return (
    <section className="about-chapters field-surface"><FieldLines pattern="traces"/>
      <div className="editorial-wrap chapter-pair">
        {[affiliation, philosophy].map((chapter) => (
          <article key={chapter.id}>
            <h2 className="editorial-heading">{chapter.title}</h2>
            <AboutImageSlot image={aboutPageMedia[chapter.id]} dark />
            <div className="editorial-prose">
              {chapter.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {chapter.id === "affiliation" && (
              <a className="editorial-link" href={affiliatedCollege.href}>
                人工智能学院官网 <span aria-hidden>↗</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function AboutLabs() {
  return (
    <section id="labs" className="paper-section field-surface"><FieldLines tone="light" />
      <div className="editorial-wrap">
        <h2 className="editorial-heading">重点实验室</h2>
        {aboutPage.labs.map((lab) => (
          <article className="lab-row" key={lab.id}>
            <AboutImageSlot image={aboutPageMedia[lab.imageKey]} />
            <div>
              <h3>{lab.shortName}</h3>
              <p className="editorial-prose">{lab.paragraphs[0]}</p>
              <details>
                <summary>成员参与的研究与实践</summary>
                <div className="editorial-prose">
                  <p>{lab.paragraphs[1]}</p>
                </div>
              </details>
            </div>
          </article>
        ))}
        <Link
          href="/projects/#research-directions"
          className="editorial-link mt-5"
        >
          查看四个科研方向 <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}

export function AboutPageContent() {
  return (
    <>
      <PageBanner
        motif="contour"
        label="About"
        title={aboutPage.title}
        description="认识联盟的成员、日常活动和支持科研训练的实验室。"
      />
      <AboutIntro />
      <AboutAffiliationPhilosophy />
      <AboutLabs />
      <nav aria-label="进一步了解社团" className="about-next">
        <div className="editorial-wrap">
          {aboutPage.cta.links.map((link) => (
            <Link className="editorial-link" key={link.href} href={link.href}>
              {link.label} <span aria-hidden>→</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
