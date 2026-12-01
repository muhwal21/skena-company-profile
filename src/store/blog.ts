import { create } from "zustand";
import { persist } from "zustand/middleware";
import { seedPosts, type BlogPost } from "../data/blogSeed";

type NewPost = Pick<BlogPost, "title" | "content" | "category" | "tags"> & { author: string };

type BlogState = {
  posts: BlogPost[];
  addPost: (post: NewPost) => BlogPost;
  deletePost: (slug: string) => void;
};

const toSlug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

// Ringkasan otomatis: kalimat awal dari isi artikel, tanpa simbol Markdown
const toExcerpt = (content: string) => {
  const plain = content
    .replace(/[#*_>`-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > 160 ? `${plain.slice(0, 157).trimEnd()}…` : plain;
};

// Artikel disimpan di localStorage. Nanti dipindah ke Backendless.
export const useBlog = create<BlogState>()(
  persist(
    (set) => ({
      posts: seedPosts,
      addPost: (input) => {
        const post: BlogPost = {
          ...input,
          slug: `${toSlug(input.title)}-${Date.now().toString(36)}`,
          excerpt: toExcerpt(input.content),
          date: new Date().toISOString().slice(0, 10),
        };
        set((state) => ({ posts: [post, ...state.posts] }));
        return post;
      },
      deletePost: (slug) => set((state) => ({ posts: state.posts.filter((p) => p.slug !== slug) })),
    }),
    {
      name: "skena-blog",
      // Artikel awal selalu memakai versi terbaru dari kode, artikel buatan pengguna tetap disimpan
      merge: (persisted, current) => {
        const saved = (persisted as Partial<BlogState> | undefined)?.posts ?? [];
        const seedSlugs = new Set(seedPosts.map((p) => p.slug));
        return {
          ...current,
          posts: [...saved.filter((p) => !seedSlugs.has(p.slug)), ...seedPosts],
        };
      },
    },
  ),
);

export const formatDate = (date?: string) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;
