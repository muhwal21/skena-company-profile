import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import CoverDropzone from "../components/ui/CoverDropzone";
import Markdown from "../components/ui/Markdown";
import { blogCategories } from "../data/blog";
import { uploadFile } from "../lib/backendless";
import { toWebp } from "../lib/image";
import { useAuth } from "../store/auth";
import { useCreatePost } from "../hooks/usePost";
import Seo from "../components/ui/Seo";

type Errors = Partial<Record<"title" | "content", string>>;

export default function CreateBlog() {
  const user = useAuth((state) => state.user);
  const createPost = useCreatePost();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(blogCategories[0]);
  const [tags, setTags] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [content, setContent] = useState("");
  const [preview, setPreview] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Errors = {};
    if (title.trim().length < 5) next.title = "Judul minimal 5 karakter.";
    if (content.trim().length < 50) next.content = "Isi artikel minimal 50 karakter.";
    setErrors(next);
    if (Object.keys(next).length || !user) return;

    setSaving(true);
    setSaveError("");
    try {
      // Upload cover dulu (kalau ada): versi besar + versi kecil 800px untuk HP.
      // Alamat versi besar disimpan di kolom "cover".
      let cover: string | undefined;
      if (coverFile) {
        const name = `blog-covers/${Date.now()}`;
        const [large, small] = await Promise.all([toWebp(coverFile), toWebp(coverFile, 800)]);
        [cover] = await Promise.all([
          uploadFile(large, `${name}.webp`, user.token),
          uploadFile(small, `${name}-800.webp`, user.token),
        ]);
      }
      const post = await createPost.mutateAsync({
        post: {
          title: title.trim(),
          content: content.trim(),
          category,
          cover,
          author: user.name,
          tags: tags
            .split(",")
            .map((tag) => tag.trim().toLowerCase())
            .filter(Boolean),
        },
        token: user.token,
      });
      toast.success("Artikel berhasil diterbitkan");
      navigate(`/blog/${post.slug}`);
    } catch {
      setSaveError("Artikel gagal disimpan. Coba masuk ulang lalu terbitkan lagi.");
      setSaving(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-skena-navy focus:ring-2 focus:ring-skena-blue";

  return (
    <section className="bg-surface pt-10 pb-20 lg:pt-14">
      <Seo title="Tulis Artikel" description="Tulis dan terbitkan artikel baru di blog Skena." />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
            arrow_back
          </span>
          Semua artikel
        </Link>
        <h1 className="mt-6 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Tulis artikel baru
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Ditulis oleh <strong>{user?.name}</strong>. Artikel langsung tampil di halaman Blog
          setelah diterbitkan.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8"
        >
          <label className="block">
            <span className="text-sm font-semibold text-slate-900">Judul</span>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              className={inputClass}
              placeholder="Cara Memilih Warna Brand untuk UMKM"
            />
            {errors.title && (
              <span className="mt-1 block text-sm font-semibold text-skena-pink">
                {errors.title}
              </span>
            )}
          </label>

          <CoverDropzone file={coverFile} onChange={setCoverFile} />

          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-slate-900">Kategori</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputClass}
              >
                {blogCategories.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-900">Tag</span>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className={inputClass}
                placeholder="branding, warna, umkm"
              />
              <span className="mt-1 block text-xs text-slate-500">Pisahkan dengan koma.</span>
            </label>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">Isi artikel (Markdown)</span>
              <div className="flex rounded-lg border border-slate-200 p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setPreview(false)}
                  className={`rounded-md px-3 py-1.5 ${!preview ? "bg-skena-navy text-white" : "text-slate-600"}`}
                >
                  Tulis
                </button>
                <button
                  type="button"
                  onClick={() => setPreview(true)}
                  className={`rounded-md px-3 py-1.5 ${preview ? "bg-skena-navy text-white" : "text-slate-600"}`}
                >
                  Pratinjau
                </button>
              </div>
            </div>

            {preview ? (
              <div className="mt-1.5 min-h-72 rounded-lg border border-slate-200 p-4">
                {content.trim() ? (
                  <Markdown content={content} />
                ) : (
                  <p className="text-sm text-slate-400">Belum ada isi untuk ditampilkan.</p>
                )}
              </div>
            ) : (
              <textarea
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  setErrors((prev) => ({ ...prev, content: undefined }));
                }}
                rows={12}
                className={`${inputClass} font-mono leading-relaxed`}
                placeholder={
                  "## Subjudul\n\nTulis paragraf di sini. Gunakan **tebal** atau *miring*.\n\n- Poin pertama\n- Poin kedua"
                }
              />
            )}
            {errors.content && (
              <span className="mt-1 block text-sm font-semibold text-skena-pink">
                {errors.content}
              </span>
            )}
          </div>

          {saveError && (
            <p role="alert" className="text-sm font-semibold text-skena-pink">
              {saveError}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-6">
            <Link
              to="/blog"
              className="rounded-full border border-slate-900 px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-900 hover:text-white"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-skena-navy px-6 py-3 text-sm font-bold text-white hover:bg-skena-navy-dark disabled:opacity-60"
            >
              {saving ? "Menyimpan…" : "Terbitkan"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
