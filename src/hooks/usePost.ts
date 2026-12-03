import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/backendless";
import type { BlogPost } from "../types/blog";

type PostRow = Omit<BlogPost, "tags" | "date"> & { tags?: string; publishedAt?: string };

export type NewPost = Pick<BlogPost, "title" | "content" | "category" | "tags" | "cover"> & {
  author: string;
};

const POSTS_KEY = ["posts"];

const toSlug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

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

export function usePosts() {
  return useQuery({
    queryKey: POSTS_KEY,
    queryFn: async () => {
      const rows = await api<PostRow[]>("/data/Posts?pageSize=100&sortBy=publishedAt%20desc");
      return rows.map(fromRow);
    },
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ post, token }: { post: NewPost; token: string }) => {
      const full: BlogPost = {
        ...post,
        slug: `${toSlug(post.title)}-${Date.now().toString(36)}`,
        excerpt: toExcerpt(post.content),
        date: new Date().toISOString().slice(0, 10),
      };
      const row = await api<PostRow>("/data/Posts", { method: "POST", body: toRow(full), token });
      return fromRow(row);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: POSTS_KEY }),
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ objectId, token }: { objectId: string; token: string }) =>
      api(`/data/Posts/${objectId}`, { method: "DELETE", token }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: POSTS_KEY }),
  });
}
