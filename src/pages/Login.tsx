import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import FormField, { inputClass } from "../components/ui/FormField";
import Seo from "../components/ui/Seo";
import SkenaLogo from "../components/ui/SkenaLogo";
import { loginSchema, type LoginInput } from "../schemas/auth";
import { useAuth } from "../store/auth";

export default function Login() {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/blog/create";

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginInput) => {
    const error = await login(data.email, data.password);
    if (error) {
      setError("root", { message: error });
      return;
    }
    toast.success(`Selamat datang, ${useAuth.getState().user?.name ?? ""}`);
    navigate(from, { replace: true });
  };

  const handleLogout = async () => {
    await logout();
    toast.success("Kamu sudah keluar");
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
                className="inline-flex items-center gap-2 rounded-full bg-skena-navy px-5 py-3 text-sm font-bold text-white hover:bg-skena-navy-dark"
              >
                Tulis artikel
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-slate-900 px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-900 hover:text-white"
              >
                Keluar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
            <div>
              <h1 className="font-display text-2xl font-extrabold text-slate-900">
                Masuk ke Skena
              </h1>
              <p className="mt-1 text-sm text-slate-600">Masuk untuk menulis artikel blog.</p>
            </div>

            <FormField label="Email" error={errors.email?.message}>
              <input
                type="email"
                autoComplete="email"
                placeholder="nama@skena.co.id"
                aria-invalid={!!errors.email}
                className={inputClass(!!errors.email)}
                {...register("email")}
              />
            </FormField>

            <FormField label="Kata sandi" error={errors.password?.message}>
              <input
                type="password"
                autoComplete="current-password"
                aria-invalid={!!errors.password}
                className={inputClass(!!errors.password)}
                {...register("password")}
              />
            </FormField>

            {errors.root && (
              <p role="alert" className="text-sm font-semibold text-skena-pink">
                {errors.root.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full bg-skena-navy px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-skena-navy-dark disabled:opacity-60"
            >
              {isSubmitting ? "Memproses…" : "Masuk"}
            </button>

            <p className="text-center text-sm text-slate-600">
              Belum punya akun?{" "}
              <Link
                to="/register"
                state={location.state}
                className="font-bold text-skena-navy hover:underline"
              >
                Daftar
              </Link>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
