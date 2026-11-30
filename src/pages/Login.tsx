import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import SkenaLogo from "../components/ui/SkenaLogo";
import { useAuth } from "../store/auth";
import Seo from "../components/ui/Seo";

export default function Login() {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/blog/create";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!email || !password) {
      setError("Email dan kata sandi wajib diisi.");
      return;
    }
    if (login(email, password)) {
      navigate(from, { replace: true });
    } else {
      setError("Email atau kata sandi salah.");
    }
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-surface px-4 py-16">
      <Seo title="Masuk" description="Masuk ke Skena untuk menulis artikel blog." />
      <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 shadow-lg sm:p-10">
        <SkenaLogo className="h-9 text-[26px]" />

        {user ? (
          <div className="mt-8">
            <h1 className="font-display text-2xl font-extrabold text-slate-900">
              Kamu sudah masuk
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Masuk sebagai <strong>{user.name}</strong> ({user.email}).
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/blog/create"
                className="inline-flex items-center gap-2 rounded-lg bg-skena-navy px-5 py-3 text-sm font-bold text-white hover:bg-skena-navy-dark"
              >
                Tulis artikel
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-slate-900 px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-900 hover:text-white"
              >
                Keluar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <div>
              <h1 className="font-display text-2xl font-extrabold text-slate-900">
                Masuk ke Skena
              </h1>
              <p className="mt-1 text-sm text-slate-600">Masuk untuk menulis artikel blog.</p>
            </div>

            <label className="block">
              <span className="text-sm font-semibold text-slate-900">Email</span>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-skena-navy focus:ring-2 focus:ring-skena-blue"
                placeholder="nama@skena.co.id"
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-900">Kata sandi</span>
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-skena-navy focus:ring-2 focus:ring-skena-blue"
              />
            </label>

            {error && (
              <p role="alert" className="text-sm font-semibold text-skena-pink">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-skena-navy px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-skena-navy-dark"
            >
              Masuk
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
