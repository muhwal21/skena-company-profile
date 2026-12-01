export type BlogPost = {
  objectId?: string; // id baris di tabel Posts Backendless
  ownerId?: string; // id user yang menulis
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date?: string; // format YYYY-MM-DD
  category: string;
  tags: string[];
  cover?: string; // gambar sampul khusus artikel, kalau kosong memakai ilustrasi kategori
};
