// Koneksi ke Backendless lewat REST API (fetch bawaan browser, tanpa SDK)
// Alamat diambil dari .env.local -> VITE_BACKENDLESS_URL=https://xxxx.backendless.app
const BASE_URL = `${import.meta.env.VITE_BACKENDLESS_URL}/api`;

export class BackendlessError extends Error {
  code?: number;
  constructor(message: string, code?: number) {
    super(message);
    this.code = code;
  }
}

type Options = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  token?: string | null; // user-token dari hasil login
};

export async function api<T>(
  path: string,
  { method = "GET", body, token }: Options = {},
): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["user-token"] = token;

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new BackendlessError(data?.message ?? `Request gagal (${response.status})`, data?.code);
  }
  return data as T;
}

// Upload file ke File Service Backendless, hasilnya alamat publik file tersebut
export async function uploadFile(file: Blob, path: string, token: string): Promise<string> {
  const form = new FormData();
  form.append("file", file, path.split("/").pop());

  const response = await fetch(`${BASE_URL}/files/${path}?overwrite=true`, {
    method: "POST",
    headers: { "user-token": token },
    body: form,
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new BackendlessError(data?.message ?? `Upload gagal (${response.status})`, data?.code);
  }
  return data.fileURL as string;
}
