import { Link, useNavigate, useParams } from "react-router";
import Seo from "../components/ui/Seo";
import BlogIllustration from "../components/ui/BlogIllustration";
import Markdown from "../components/ui/Markdown";
import { useAuth } from "../store/auth";
import { useDeletePost, usePosts } from "../hooks/usePost";
import { formatDate } from "../lib/formatDate";
import NotFound from "./NotFound";
import toast from "react-hot-toast";

export default function BlogDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data: posts = [], isPending } = usePosts();
  const post = posts.find((p) => p.slug === slug);
  const deletePost = useDeletePost();
  const user = useAuth((state) => state.user);

  const canDelete = !!user && (user.role === "admin" || post?.ownerId === user.objectId);

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-skena-blue border-t-skena-navy" />
        <span className="sr-only">Memuat artikel</span>
      </div>
    );
  }
  if (!post) return <NotFound />;

  const handleDelete = async () => {
    if (!user || !post.objectId) return;
    if (!window.confirm(`Hapus artikel "${post.title}"?`)) return;
    try {
      await deletePost.mutateAsync({ objectId: post.objectId, token: user.token });
      toast.success("Artikel berhasil dihapus");
      navigate("/blog");
    } catch {
      toast.error("Artikel gagal dihapus. Coba lagi.");
    }
  };

  return (
    <article className="bg-white pt-10 pb-20 lg:pt-14">
      <Seo title={post.title} description={post.excerpt} />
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

        <span className="mt-6 block w-fit border-b-2 border-skena-pink pb-0.5 text-sm font-semibold text-skena-navy">
          {post.category}
        </span>
        <h1 className="mt-4 font-display text-3xl leading-tight font-extrabold text-slate-900 sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <span className="font-semibold text-slate-700">{post.author}</span>
          {formatDate(post.date) && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </>
          )}
        </p>

        <BlogIllustration
          category={post.category}
          cover={post.cover}
          alt={post.title}
          sizes="(min-width: 768px) 768px, 100vw"
          priority
          className="mt-8 aspect-video w-full overflow-hidden rounded-3xl"
        />

        <div className="mt-10">
          <Markdown content={post.content} />
        </div>

        {post.tags.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                #{tag}
              </li>
            ))}
          </ul>
        )}

        {canDelete && (
          <div className="mt-10 border-t border-slate-100 pt-8">
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-full border border-skena-pink px-5 py-3 text-sm font-bold text-skena-pink hover:bg-skena-pink hover:text-white"
            >
              Hapus artikel
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
