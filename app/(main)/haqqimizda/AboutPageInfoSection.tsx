"use client";

import AboutImageSlider from "@/app/components/AboutImageSlider";
import SectionReveal from "@/app/components/SectionReveal";
import { ABOUT_PAGE_COPY } from "@/lib/about-page-copy";
import { pickAboutDescriptionHtml } from "@/lib/about-us-api";

import { useAboutUsPayload } from "@/app/components/AboutUsPayloadProvider";

export default function AboutPageInfoSection() {
  const { payload, status, language } = useAboutUsPayload();
  const copy = ABOUT_PAGE_COPY[language] ?? ABOUT_PAGE_COPY.az;

  const html = pickAboutDescriptionHtml(payload, language);

  const infoBody =
    status === "loading" ? (
      <p className="text-[15px] leading-7 text-slate-500 sm:text-base md:text-[18px]">
        {copy.infoLoading}
      </p>
    ) : status === "error" ? (
      <p className="text-[15px] leading-7 text-slate-600 sm:text-base md:text-[18px]">{copy.infoError}</p>
    ) : !html ? (
      <p className="text-[15px] leading-7 text-slate-500 sm:text-base md:text-[18px]">{copy.infoEmpty}</p>
    ) : (
      <div
        className="text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8 md:text-[18px] md:leading-9 [&_a]:font-medium [&_a]:text-[#1f3763] [&_a]:underline-offset-2 hover:[&_a]:underline [&_li]:my-1 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );

  return (
    <section className="bg-[#f3f5f7]">
      <SectionReveal preset="fade" className="w-full">
        <div className="mx-auto w-full max-w-7xl px-4 pb-12 pt-10 md:px-6 md:pb-20 md:pt-14 lg:pb-24">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-12 md:gap-12">
            <div className="min-w-0 md:col-span-6 lg:col-span-6">{infoBody}</div>
            <div className="md:col-span-6 lg:col-span-6">
              <AboutImageSlider
                className="h-[320px] sm:h-[380px] md:h-[520px] lg:h-[600px]"
                maxSlides={5}
              />
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
