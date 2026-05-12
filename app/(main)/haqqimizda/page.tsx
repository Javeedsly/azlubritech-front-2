import AboutTimelineSlider from "@/app/components/AboutTimelineSlider";
import SectionReveal from "@/app/components/SectionReveal";

import AboutInnovationSectionTitle from "./AboutInnovationSectionTitle";
import AboutUsBottomSections from "./AboutUsBottomSections";
import AboutPageHero from "./AboutPageHero";
import AboutPageInfoSection from "./AboutPageInfoSection";
import { AboutUsPayloadProvider } from "@/app/components/AboutUsPayloadProvider";

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <AboutPageHero />

      <AboutUsPayloadProvider>
        <AboutPageInfoSection />

        <section className="bg-[#f3f5f7]">
       
            <div className="mx-auto w-full max-w-7xl px-4 pb-12 md:px-6 md:pb-20 lg:pb-24">
              <AboutTimelineSlider />
            </div>
         
        </section>
      </AboutUsPayloadProvider>

      <section className="bg-[#f3f5f7]">
      
          <div className="mx-auto w-full max-w-7xl px-4 pb-14 md:px-6 md:pb-20 lg:pb-24">
            <div className="mb-6 h-px w-full bg-slate-200 md:mb-8" />
            <AboutInnovationSectionTitle />

            <AboutUsBottomSections />
          </div>

      </section>

  
    </main>
  );
}
