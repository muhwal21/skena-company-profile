import { useEffect } from "react";
import { create } from "zustand";
import { seedPosts, type BlogPost } from "../data/blogSeed";
import { api } from "../lib/backendless";

// Bentuk baris di tabel "Posts" Backendless. Tags disimpan sebagai teks dipisah koma,
// dan tanggal disimpan di kolom "publishedAt" karena nama "date" dilarang Backendless.
type PostRow = Omit<BlogPost, "tags" | "date"> & { tags?: string; publishedAt?: string };

type NewPost = Pick<BlogPost, "title" | "content" | "category" | "tags"> & { author: string };

type BlogState = {
  posts: BlogPost[];
  status: "idle" | "loading" | "ready" | "error";
  loadPosts: () => Promise<void>;
  addPost: (post: NewPost, token: string) => Promise<BlogPost>;
  deletePost: (objectId: string, token: string) => Promise<void>;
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

const toRow = ({ date, ...post }: BlogPost): PostRow => ({
  ...post,
  tags: post.tags.join(","),
  publishedAt: date,
});

const fromRow = ({ publishedAt, ...row }: PostRow): BlogPost => ({
  ...row,
  tags: row.tags ? row.tags.split(",").filter(Boolean) : [],
  date: publishedAt ?? undefined,
  cover: row.cover ?? undefined,
});

const LIST_QUERY = "/data/Posts?pageSize=100&sortBy=publishedAt%20desc";

// Artikel diambil dari tabel "Posts" di Backendless
export const useBlog = create<BlogState>()((set, get) => ({
  posts: [],
  status: "idle",

  loadPosts: async () => {
    if (get().status === "loading") return;
    set({ status: "loading" });
    try {
      let rows = await api<PostRow[]>(LIST_QUERY);
      // Pertama kali dipakai: tabel masih kosong, isi dengan artikel awal
      if (rows.length === 0) {
        for (const post of seedPosts) {
          await api("/data/Posts", { method: "POST", body: toRow(post) });
        }
        rows = await api<PostRow[]>(LIST_QUERY);
      }
      set({ posts: rows.map(fromRow), status: "ready" });
    } catch {
      set({ status: "error" });
    }
  },

  addPost: async (input, token) => {
    const post: BlogPost = {
      ...input,
      slug: `${toSlug(input.title)}-${Date.now().toString(36)}`,
      excerpt: toExcerpt(input.content),
      date: new Date().toISOString().slice(0, 10),
    };
    const saved = fromRow(
      await api<PostRow>("/data/Posts", { method: "POST", body: toRow(post), token }),
    );
    set((state) => ({ posts: [saved, ...state.posts] }));
    return saved;
  },

  deletePost: async (objectId, token) => {
    await api(`/data/Posts/${objectId}`, { method: "DELETE", token });
    set((state) => ({ posts: state.posts.filter((p) => p.objectId !== objectId) }));
  },
}));

export const formatDate = (date?: string) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

// Ambil artikel sekali saat halaman blog pertama kali dibuka
export function usePosts() {
  const posts = useBlog((state) => state.posts);
  const status = useBlog((state) => state.status);
  const loadPosts = useBlog((state) => state.loadPosts);
  useEffect(() => {
    if (status === "idle") void loadPosts();
  }, [status, loadPosts]);
  return { posts, status, reload: loadPosts };
}
