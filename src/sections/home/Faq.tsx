import { useState } from "react";
import BrandAccent from "../../components/ui/BrandAccent";
import Highlight from "../../components/ui/Highlight";
import WhatsAppIcon from "../../components/ui/WhatsAppIcon";
import { faqs } from "../../data/faq";
import { WHATSAPP_NUMBER } from "../../data/services";

const waText = encodeURIComponent("Halo Skena, saya ingin konsultasi untuk kebutuhan brand saya.");

function ConsultationCard() {
  return (
    <div
      id="konsultasi"
      className="relative flex scroll-mt-36 flex-col justify-center overflow-hidden rounded-3xl bg-skena-navy p-8 text-white shadow-xl sm:p-10"
    >
      <BrandAccent
        variant="slash"
        onDark
        className="pointer-events-none absolute -right-2 -bottom-2 w-36 -scale-x-100 opacity-90"
      />

      <div className="relative">
        <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
          Siap mengembangkan brand bersama Skena?
        </h3>
        <p className="mt-3 text-base text-white/80">
          Ceritakan kebutuhan brand kamu, dan kita diskusikan bersama.
        </p>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-skena-pink px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Mulai Konsultasi
        </a>

        <ul className="mt-8 space-y-3 border-t border-white/15 pt-6 pr-24 text-sm text-white/85">
          <li className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[20px] text-skena-yellow"
            >
              call
            </span>
            +62 811-4220-204
          </li>
          <li className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[20px] text-skena-yellow"
            >
              mail
            </span>
            <a href="mailto:halo@skena.co.id" className="hover:underline">
              halo@skena.co.id
            </a>
          </li>
          <li className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[20px] text-skena-yellow"
            >
              location_on
            </span>
            Jakarta &amp; Makassar
          </li>
        </ul>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-surface-border bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Pertanyaan yang <Highlight>sering</Highlight> ditanyakan
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Hal-hal yang biasanya ditanyakan sebelum mulai bekerja sama dengan Skena.
          </p>
        </div>

        {/* Daftar pertanyaan dan kartu konsultasi sama tinggi */}
        <div className="mt-8 grid gap-12 lg:grid-cols-[3fr_2fr] lg:items-stretch lg:gap-16">
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-bold text-slate-900">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`material-symbols-outlined shrink-0 rounded-full border p-1 text-[20px] transition-transform duration-300 ${
                        isOpen
                          ? "rotate-45 border-skena-navy bg-skena-navy text-white"
                          : "border-slate-300 text-slate-700"
                      }`}
                    >
                      add
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${index}`}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden pr-12 text-[15px] leading-relaxed text-slate-600">
                      <span className="block pb-5">{item.answer}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <ConsultationCard />
        </div>
      </div>
    </section>
  );
}
