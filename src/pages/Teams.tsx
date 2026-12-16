import { useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import { divisionsList, type Division } from "../data/teams";
import { useTeam } from "../hooks/useTeam";
import Seo from "../components/ui/Seo";

export default function Teams() {
  const [filter, setFilter] = useState<Division | "Semua">("Semua");
  const { data: members = [], isPending, isError, refetch } = useTeam();

  const visible = filter === "Semua" ? members : members.filter((m) => m.division === filter);

  return (
    <>
      <Seo
        title="Tim Kami"
        description="Kenalan dengan marketer, desainer, dan spesialis kreatif di balik setiap proyek Skena."
      />
      <PageHeader
        breadcrumb="Tim Kami"
        gallery={[
          "/images/team/tim-creative.webp",
          "/images/team/tim-operational.webp",
          "/images/team/tim-sales-marketing.webp",
        ]}
        accent="bubbles"
        title={
          <>
            Kenalan dengan <span className="text-skena-yellow">tim Skena</span>
          </>
        }
        description="Marketer, desainer, dan spesialis yang bekerja bareng di setiap proyek Skena."
      />

      <section className="bg-surface-subtle py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* filter divisi */}
          <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter divisi">
            {(["Semua", ...divisionsList] as const).map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={filter === option}
                onClick={() => setFilter(option)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  filter === option
                    ? "border-skena-navy bg-skena-navy text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-900"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {isPending && (
            <div
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              aria-busy="true"
            >
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="animate-pulse rounded-3xl border border-slate-200 p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 shrink-0 rounded-full bg-slate-200" />
                    <div className="flex-1">
                      <div className="h-4 w-32 rounded bg-slate-200" />
                      <div className="mt-2 h-3 w-24 rounded bg-slate-100" />
                    </div>
                  </div>
                  <div className="mt-4 h-12 rounded bg-slate-100" />
                </div>
              ))}
            </div>
          )}

          {isError && (
            <div className="rounded-3xl border border-slate-200 bg-surface p-10 text-center">
              <p className="font-display text-lg font-bold text-slate-900">
                Data tim gagal dimuat.
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Periksa koneksi internet lalu coba lagi.
              </p>
              <button
                type="button"
                onClick={() => void refetch()}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-skena-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-skena-navy-dark"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                  refresh
                </span>
                Coba lagi
              </button>
            </div>
          )}

          {!isPending && !isError && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
                >
                  {/* foto + nama */}
                  <div className="flex items-center gap-4">
                    <img
                      src={member.photo}
                      alt={member.name}
                      width={128}
                      height={128}
                      loading="lazy"
                      className="h-16 w-16 shrink-0 rounded-full object-cover ring-4 ring-skena-blue"
                    />
                    <div>
                      <h2 className="font-display text-lg leading-snug font-bold text-slate-900">
                        {member.name}
                      </h2>
                      <p className="mt-0.5 text-sm font-semibold text-skena-pink">{member.role}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{member.division}</p>
                    </div>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{member.bio}</p>

                  {/* kota */}
                  <p className="mt-5 flex items-center gap-1 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                      location_on
                    </span>
                    {member.city}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
