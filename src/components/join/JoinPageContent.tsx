"use client";

import Link from "next/link";
import Image from "next/image";
import { joinPage } from "@/content/join";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionDecor } from "@/components/ui/SectionDecor";
import { FadeIn } from "@/components/ui/FadeIn";

export function JoinPageContent() {
  return (
    <>
      <PathsIntro />
      <ClubSection />
      <ResearchSection />
      <PartnerSection />
    </>
  );
}

function PathsIntro() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-surface-alt section-padding">
      <SectionDecor variant="light" />
      <div className="container-wide relative">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>Choose Your Path</SectionLabel>
            <h2 className="mt-3 section-title text-ink">选择你的加入方式</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              日常参与与科研训练分开入口：加入社团只需扫码进群；进入科研方向需提交在线报名。
            </p>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
          {joinPage.paths.map((path, i) => (
            <FadeIn key={path.id} delay={i * 0.08}>
              <Link
                href={path.href}
                className="card-hover group flex h-full flex-col rounded-2xl border border-border bg-white p-6 md:p-7"
              >
                <span className="text-3xl font-semibold text-brand-500/35">{path.num}</span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{path.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{path.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand-600 transition-all group-hover:gap-2">
                  前往 <span aria-hidden>→</span>
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClubSection() {
  const { club } = joinPage;

  return (
    <section id="club" className="field-surface scroll-mt-24 bg-surface section-padding"><SectionDecor variant="light"/>
      <div className="container-wide">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          <FadeIn>
            <SectionLabel>Club</SectionLabel>
            <h2 className="mt-3 section-title text-ink">{club.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">{club.subtitle}</p>

            <ol className="mt-8 space-y-4">
              {club.steps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600/10 text-sm font-semibold text-brand-700">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-ink-muted md:text-base">{step}</p>
                </li>
              ))}
            </ol>

            <p className="mt-8 rounded-xl bg-surface-alt px-4 py-3 text-sm leading-relaxed text-ink-muted">
              {club.note}
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="mx-auto grid w-full max-w-[40rem] gap-4 sm:grid-cols-2 lg:mx-0 lg:max-w-[28rem]">
              {club.qrs.map((qr) => (
                <div
                  key={qr.src}
                  className="rounded-3xl border border-border bg-white p-5 shadow-[0_20px_50px_rgba(15,23,42,0.06)]"
                >
                  <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl bg-white">
                    <Image src={qr.src} alt={qr.alt} fill unoptimized className="object-contain" />
                  </div>
                  <p className="mt-4 text-center text-sm font-medium text-ink">{qr.caption}</p>
                  {"groupNumber" in qr && qr.groupNumber ? (
                    <p className="mt-1 text-center text-xs tabular-nums text-ink-muted">群号：{qr.groupNumber}</p>
                  ) : null}
                  <p className="mt-1 text-center text-xs text-ink-muted">
                    {"hint" in qr && qr.hint ? qr.hint : "QQ 扫码加入群聊"}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ResearchSection() {
  const { research } = joinPage;
  return <section id="research" className="field-surface scroll-mt-20 bg-deep py-16 text-white md:py-24"><SectionDecor variant="dark-deep"/><div className="editorial-wrap direction-callout">
    <div><h2 className="editorial-heading">{research.title}</h2>
      <p className="editorial-prose mt-6 text-white/75">在报名表中填写意向方向、个人基础和可投入的时间。科研部一般会在 3–5 个工作日内联系你。</p>
      <Link className="editorial-link mt-4" href="/projects/#research-directions">比较四个科研方向 <span aria-hidden>→</span></Link>
    </div>
    <a className="action-ink on-dark" href={research.applicationFormUrl || `mailto:${research.fallbackContact}`}>{research.applicationFormUrl ? research.applicationFormLabel : "联系科研部"} <span aria-hidden>↗</span></a>
  </div></section>;
}

function PartnerSection() {
  const { partner } = joinPage;

  return (
    <section id="partner" className="field-surface scroll-mt-24 bg-gradient-to-b from-surface-alt to-white section-padding"><SectionDecor variant="light-alt"/>
      <div className="container-wide">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>Partner</SectionLabel>
            <h2 className="mt-3 section-title text-ink">{partner.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">{partner.subtitle}</p>
          </div>
        </FadeIn>

        <div className="mx-auto mt-10 grid max-w-3xl gap-4 md:grid-cols-3">
          {partner.contacts.map((item, i) => (
            <FadeIn key={item.label} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-border bg-white p-5 text-center">
                <p className="text-xs font-semibold tracking-wider text-brand-600 uppercase">{item.label}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.value}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mx-auto mt-10 w-full max-w-[15rem] rounded-3xl border border-border bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
            <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl bg-white">
              <Image
                src={partner.wechatQr.src}
                alt={partner.wechatQr.alt}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-center text-sm font-medium text-ink">{partner.wechatQr.caption}</p>
            <p className="mt-1 text-center text-xs text-ink-muted">微信扫码关注 {partner.contacts[1]?.value}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
