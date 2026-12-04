import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Eye, EyeOff, KeyRound, LogIn, Wand2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { DEMO_EMAIL, DEMO_PASSWORD, useSite } from "@/lib/site-store";
import { img } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { Logo } from "@/components/site/Brand";
import { inputCls } from "@/components/site/InquiryForm";

export const Route = createFileRoute("/admin_/login")({
  head: () => ({ ...pageHead("Admin Login", "Demo admin login."), meta: [...pageHead("Admin Login", "Demo admin login.").meta, { name: "robots", content: "noindex" }] }),
  component: Login,
});

function Login() {
  const { login, isAdmin, authReady } = useSite();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState<{ email?: string; password?: string }>({});

  useEffect(() => {
    if (authReady && isAdmin) void navigate({ to: "/admin" });
  }, [authReady, isAdmin, navigate]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n: typeof err = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) n.email = "Enter a valid email";
    if (password.length < 6) n.password = "Password must be at least 6 characters";
    setErr(n);
    if (Object.keys(n).length) return;
    if (login(email, password)) {
      toast.success("Welcome back, admin");
      void navigate({ to: "/admin" });
    } else toast.error("Invalid email or password");
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <img src={img.heroArena} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute bottom-12 left-12 right-12">
          <h2 className="text-4xl font-bold">Manage your <span className="text-gradient">entire website</span></h2>
          <p className="mt-3 text-muted-foreground">Events, galleries, activities, inquiries and settings — all in one place.</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />Back to website</Link>
          <Logo />
          <h1 className="mt-8 text-3xl font-bold">Admin Login</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to the demo dashboard.</p>

          <div className="mt-6 rounded-2xl border border-accent/40 bg-accent/10 p-4 text-sm">
            <p className="flex items-center gap-2 font-bold"><KeyRound className="h-4 w-4 text-accent" />Demo credentials</p>
            <p className="mt-2">Email: <span className="font-mono">{DEMO_EMAIL}</span></p>
            <p>Password: <span className="font-mono">{DEMO_PASSWORD}</span></p>
            <p className="mt-2 text-xs text-muted-foreground">Demo credentials are provided for preview purposes only.</p>
          </div>

          <form onSubmit={submit} noValidate className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Email</span>
              <input type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
              {err.email && <span className="mt-1 block text-xs text-destructive">{err.email}</span>}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Password</span>
              <div className="relative">
                <input type={show ? "text" : "password"} className={`${inputCls} pr-12`} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
                <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {err.password && <span className="mt-1 block text-xs text-destructive">{err.password}</span>}
            </label>
            <button type="button" onClick={() => { setEmail(DEMO_EMAIL); setPassword(DEMO_PASSWORD); setErr({}); }}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-accent px-5 py-3 text-sm font-bold text-accent transition-colors hover:bg-accent/10">
              <Wand2 className="h-4 w-4" /> Auto Fill Demo Credentials
            </button>
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-glow">
              <LogIn className="h-4 w-4" /> Login
            </button>
          </form>
          <p className="mt-6 text-xs text-muted-foreground">This is a demo login stored in your browser. It is not production-secure authentication.</p>
        </div>
      </div>
    </div>
  );
}
