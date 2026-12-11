export type BlogPost = {
  objectId?: string;
  ownerId?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date?: string; // YYYY-MM-DD
  category: string;
  tags: string[];
  cover?: string;
};
