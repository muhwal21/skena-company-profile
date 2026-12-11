import { useState } from "react";
import { Link } from "react-router";
import toast from "react-hot-toast";
import BlogIllustration from "../components/ui/BlogIllustration";
import PageHeader from "../components/ui/PageHeader";
import { blogCategories } from "../data/blog";
import { useAuth } from "../store/auth";
import { usePosts } from "../hooks/usePost";
import { formatDate } from "../lib/formatDate";
import Seo from "../components/ui/Seo";

export default function BlogList() {
  const { data: posts = [], isPending, isError, refetch } = usePosts();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    toast.success("Kamu sudah keluar");
  };
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");

  const keyword = query.trim().toLowerCase();
  const visible = posts.filter(
    (post) =>
      (category === "Semua" || post.category === category) &&
      (!keyword ||
        post.title.toLowerCase().includes(keyword) ||
        post.excerpt.toLowerCase().includes(keyword) ||
        post.tags.some((tag) => tag.includes(keyword))),
  );

  return (
    <>
      <Seo
        title="Blog"
        description="Tips branding, konten, dan digital marketing dari tim Skena."
      />
      <PageHeader
        breadcrumb="Blog"
        accent="steps"
        title={
          <>
            Blog &amp; <span className="text-skena-yellow">wawasan</span>
          </>
        }
        description="Tips branding, konten, dan digital marketing dari tim Skena."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/blog/create"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
              edit
            </span>
            Tulis artikel
          </Link>
          {user && (
            <span className="flex items-center gap-3 text-sm text-white/75">
              Masuk sebagai <strong className="text-white">{user.name}</strong>
              <button
                type="button"
                onClick={handleLogout}
                className="font-semibold text-skena-yellow hover:underline"
              >
                Keluar
              </button>
            </span>
          )}
        </div>
      </PageHeader>

      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Pencarian & filter kategori */}
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {["Semua", ...blogCategories].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCategory(option)}
                  aria-pressed={category === option}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    category === option
                      ? "border-skena-navy bg-skena-navy text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-900"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <label className="relative block lg:w-80">
              <span className="sr-only">Cari artikel</span>
              <span
                aria-hidden="true"
                className="material-symbols-outlined pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[20px] text-slate-500"
              >
                search
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari artikel"
                className="w-full rounded-lg border border-slate-300 py-2.5 pr-4 pl-10 text-sm outline-none focus:border-skena-navy focus:ring-2 focus:ring-skena-blue"
              />
            </label>
          </div>
          {isPending ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
              {Array.from({ length: 6 }, (_, i) => (
                <div
                  key={i}
                  className="animate-pulse overflow-hidden rounded-3xl border border-slate-200"
                >
                  <div className="aspect-video bg-slate-200" />
                  <div className="space-y-3 p-6">
                    <div className="h-3 w-20 rounded bg-slate-200" />
                    <div className="h-5 rounded bg-slate-200" />
                    <div className="h-12 rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="rounded-3xl border border-slate-200 bg-surface p-10 text-center">
              <p className="font-display text-lg font-bold text-slate-900">Artikel gagal dimuat.</p>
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
          ) : visible.length === 0 ? (
            <p className="rounded-3xl border border-slate-200 bg-surface p-10 text-center text-slate-600">
              Tidak ada artikel yang cocok dengan pencarianmu.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((post, i) => (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-shadow hover:shadow-lg"
                >
                  <Link to={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true">
                    <BlogIllustration
                      category={post.category}
                      cover={post.cover}
                      alt={post.title}
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                      priority={i < 3}
                      className="aspect-video w-full"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="self-start border-b-2 border-skena-pink pb-0.5 text-sm font-semibold text-skena-navy">
                      {post.category}
                    </span>
                    <h2 className="mt-4 font-display text-lg leading-snug font-bold text-slate-900">
                      <Link to={`/blog/${post.slug}`} className="group-hover:text-skena-navy">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">{post.author}</span>
                      {formatDate(post.date) && (
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                      )}
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-skena-navy hover:underline"
                    >
                      Baca artikel
                      <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
