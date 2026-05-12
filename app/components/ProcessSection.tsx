"use client";

import {
  HiGlobeAlt,
  HiCube,
  HiClipboardDocumentCheck,
  HiArrowPath,
} from "react-icons/hi2";

const STEPS = [
  {
    number: 1,
    icon: HiGlobeAlt,
    title: "Texniki məsləhət və seçim",
    description:
      "Avtomobil, sənaye və layihə tələblərinə uyğun orijinal sürtkü yağı, viskozitet və spesifikasiya seçimi.",
  },
  {
    number: 2,
    icon: HiCube,
    title: "Sifariş və təsdiq",
    description:
      "Eksklüziv distribyutor kimi təmsil etdiyimiz brendlərdən sərfəli qiymətlərlə təchizat və sifarişin rəsmiləşdirilməsi.",
  },
  {
    number: 3,
    icon: HiClipboardDocumentCheck,
    title: "Logistika və çatdırılma",
    description:
      "Ölkənin istənilən bölgəsinə — fabriklər, YDM, servis və mağazalar şəbəkəsinə vaxtında çatdırılma.",
  },
  {
    number: 4,
    icon: HiArrowPath,
    title: "Sonrakı dəstək",
    description:
      "İstismar, saxlama və təhlükəsizlik üzrə məsləhət; uzunmüddətli tərəfdaşlıq və təkrarlanan təchizat.",
  },
];

const ICON_COLOR = "#1e3a5f";

export default function ProcessSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <div
              key={step.number}
              className="group relative flex flex-col rounded-2xl bg-white/0 p-4 transition-all duration-300 hover:-translate-y-2 hover:bg-slate-50/80"
              style={{
                animation: "process-step-in 0.6s ease-out both",
                animationDelay: `${index * 80}ms`,
              }}
            >
            

              {/* İkon + nömrə */}
              <div className="relative mb-4 inline-flex self-start">
                <span
                  className="flex size-16 items-center justify-center rounded-full text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:translate-y-[-2px]"
                  style={{ backgroundColor: ICON_COLOR }}
                >
                  <step.icon className="size-7" />
                </span>
                <span
                  className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm"
                  style={{ backgroundColor: ICON_COLOR }}
                >
                  {step.number}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-slate-950">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 group-hover:text-slate-700">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
