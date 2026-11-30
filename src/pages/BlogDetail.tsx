import { Link, useNavigate, useParams } from "react-router";
import Seo from "../components/ui/Seo";
import Markdown from "../components/ui/Markdown";
import { useAuth } from "../store/auth";
import { formatDate, useBlog } from "../store/blog";
import NotFound from "./NotFound";

export default function BlogDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = useBlog((state) => state.posts.find((p) => p.slug === slug));
  const deletePost = useBlog((state) => state.deletePost);
  const isAdmin = useAuth((state) => state.user?.role === "admin");

  if (!post) return <NotFound />;

  const handleDelete = () => {
    if (!window.confirm(`Hapus artikel "${post.title}"?`)) return;
    deletePost(post.slug);
    navigate("/blog");
  };

  return (
    <article className="bg-white pt-10 pb-20 lg:pt-14">
      <Seo title={post.title} description={post.excerpt} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Semua artikel
        </Link>

        <span className="mt-6 block w-fit rounded-full bg-skena-blue/50 px-3 py-1 text-xs font-semibold text-skena-navy">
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

        <div className="mt-10 flex flex-wrap gap-3 border-t border-slate-100 pt-8">
          {post.source && (
            <a
              href={post.source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-skena-navy px-5 py-3 text-sm font-bold text-white hover:bg-skena-navy-dark"
            >
              Baca selengkapnya di skena.co.id
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
            </a>
          )}
          {isAdmin && (
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-lg border border-skena-pink px-5 py-3 text-sm font-bold text-skena-pink hover:bg-skena-pink hover:text-white"
            >
              Hapus artikel
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
