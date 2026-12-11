import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import FormField, { inputClass } from "../components/ui/FormField";
import Seo from "../components/ui/Seo";
import SkenaLogo from "../components/ui/SkenaLogo";
import { registerSchema, type RegisterInput } from "../schemas/auth";
import { useAuth } from "../store/auth";

export default function Register() {
  const { user, register: createAccount } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/blog/create";

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  // Yang sudah masuk tidak perlu daftar lagi
  if (user) return <Navigate to="/login" replace />;

  const onSubmit = async (data: RegisterInput) => {
    const error = await createAccount(data);
    if (error) {
      setError(error.startsWith("Email") ? "email" : "root", { message: error });
      return;
    }
    toast.success("Akun berhasil dibuat");
    navigate(from, { replace: true });
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-surface px-4 py-16">
      <Seo title="Daftar" description="Buat akun Skena untuk menulis artikel blog." />
      <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 shadow-lg sm:p-10">
        <SkenaLogo className="h-9 text-[26px]" />

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900">Buat akun</h1>
            <p className="mt-1 text-sm text-slate-600">Daftar untuk menulis artikel blog Skena.</p>
          </div>

          <FormField label="Nama lengkap" error={errors.name?.message}>
            <input
              type="text"
              autoComplete="name"
              aria-invalid={!!errors.name}
              className={inputClass(!!errors.name)}
              {...register("name")}
            />
          </FormField>

          <FormField label="Email" error={errors.email?.message}>
            <input
              type="email"
              autoComplete="email"
              placeholder="nama@email.com"
              aria-invalid={!!errors.email}
              className={inputClass(!!errors.email)}
              {...register("email")}
            />
          </FormField>

          <FormField label="Kata sandi" error={errors.password?.message}>
            <input
              type="password"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              className={inputClass(!!errors.password)}
              {...register("password")}
            />
            {!errors.password && (
              <span className="mt-1 block text-xs text-slate-500">
                Minimal 8 karakter, berisi huruf dan angka.
              </span>
            )}
          </FormField>

          <FormField label="Ulangi kata sandi" error={errors.confirmPassword?.message}>
            <input
              type="password"
              autoComplete="new-password"
              aria-invalid={!!errors.confirmPassword}
              className={inputClass(!!errors.confirmPassword)}
              {...register("confirmPassword")}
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
            {isSubmitting ? "Memproses…" : "Daftar"}
          </button>

          <p className="text-center text-sm text-slate-600">
            Sudah punya akun?{" "}
            <Link
              to="/login"
              state={location.state}
              className="font-bold text-skena-navy hover:underline"
            >
              Masuk
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
