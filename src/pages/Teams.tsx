import { useCallback, useEffect, useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import { divisionsList, roles, type Division } from "../data/teams";
import Seo from "../components/ui/Seo";

type RandomUser = {
  login: { uuid: string };
  name: { first: string; last: string };
  picture: { large: string };
  location: { city: string; country: string };
  email: string;
};

type Member = {
  id: string;
  name: string;
  photo: string;
  city: string;
  email: string;
  role: string;
  division: Division;
  bio: string;
};

// seed membuat daftar orang selalu sama setiap kali halaman dibuka
const API_URL = `https://randomuser.me/api/?results=${roles.length}&seed=skena&inc=login,name,picture,location,email`;

export default function Teams() {
  const [members, setMembers] = useState<Member[]>([]);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [filter, setFilter] = useState<Division | "Semua">("Semua");

  const loadMembers = useCallback(async (signal?: AbortSignal) => {
    setStatus("loading");
    try {
      const response = await fetch(API_URL, { signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data: { results: RandomUser[] } = await response.json();
      setMembers(
        data.results.map((user, i) => ({
          id: user.login.uuid,
          name: `${user.name.first} ${user.name.last}`,
          photo: user.picture.large,
          city: `${user.location.city}, ${user.location.country}`,
          email: user.email,
          role: roles[i].title,
          division: roles[i].division,
          bio: roles[i].bio,
        })),
      );
      setStatus("success");
    } catch (error) {
      if ((error as Error).name !== "AbortError") setStatus("error");
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadMembers(controller.signal);
    return () => controller.abort();
  }, [loadMembers]);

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
          {/* Filter divisi */}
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

          {status === "loading" && (
            <div
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              aria-busy="true"
            >
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="animate-pulse rounded-3xl border border-slate-200 p-6">
                  <div className="mx-auto h-24 w-24 rounded-full bg-slate-200" />
                  <div className="mx-auto mt-4 h-4 w-32 rounded bg-slate-200" />
                  <div className="mx-auto mt-2 h-3 w-24 rounded bg-slate-100" />
                  <div className="mt-4 h-12 rounded bg-slate-100" />
                </div>
              ))}
            </div>
          )}

          {status === "error" && (
            <div className="rounded-3xl border border-slate-200 bg-surface p-10 text-center">
              <p className="font-display text-lg font-bold text-slate-900">
                Data tim gagal dimuat.
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Periksa koneksi internet lalu coba lagi.
              </p>
              <button
                type="button"
                onClick={() => loadMembers()}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-skena-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-skena-navy-dark"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                  refresh
                </span>
                Coba lagi
              </button>
            </div>
          )}

          {status === "success" && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-lg"
                >
                  <img
                    src={member.photo}
                    alt={member.name}
                    width={128}
                    height={128}
                    loading="lazy"
                    className="mx-auto h-24 w-24 rounded-full object-cover ring-4 ring-skena-blue"
                  />
                  <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {member.name}
                  </h2>
                  <p className="text-sm font-semibold text-skena-pink">{member.role}</p>
                  <p className="mt-1 text-xs text-slate-500">{member.division}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{member.bio}</p>
                  <p className="mt-4 flex items-center justify-center gap-1 text-xs text-slate-500">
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
