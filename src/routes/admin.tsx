import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { ExternalLink, Loader2, LogOut, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSite } from "@/lib/site-store";
import { pageHead } from "@/lib/seo";
import { Logo } from "@/components/site/Brand";
import { ADMIN_NAV } from "@/components/admin/nav";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [...pageHead("Admin Dashboard", "Demo admin dashboard.").meta, { name: "robots", content: "noindex" }] }),
  component: AdminLayout,
});

function AdminLayout() {
  const { isAdmin, authReady, logout } = useSite();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (authReady && !isAdmin) void navigate({ to: "/admin/login" });
  }, [authReady, isAdmin, navigate]);

  if (!authReady || !isAdmin) {
    return <div className="grid min-h-screen place-items-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  const linkCls = "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground data-[status=active]:bg-primary data-[status=active]:text-primary-foreground";

  const side = (
    <nav className="flex flex-col gap-1" aria-label="Admin">
      {ADMIN_NAV.map(({ section, label, Icon }) =>
        section ? (
          <Link key={label} to="/admin/$section" params={{ section }} className={linkCls} onClick={() => setOpen(false)}><Icon className="h-4 w-4 shrink-0" />{label}</Link>
        ) : (
          <Link key={label} to="/admin" activeOptions={{ exact: true }} className={linkCls} onClick={() => setOpen(false)}><Icon className="h-4 w-4 shrink-0" />{label}</Link>
        ),
      )}
    </nav>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[270px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen overflow-y-auto border-r border-sidebar-border bg-sidebar p-5 lg:block">
        <div className="mb-8"><Logo /></div>
        {side}
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-background/80" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-sidebar p-5 animate-page-in">
            <div className="mb-8 flex items-center justify-between"><Logo /><button aria-label="Close menu" onClick={() => setOpen(false)}><X /></button></div>
            {side}
          </aside>
        </div>
      )}
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border glass border-x-0 border-t-0 px-5 py-3">
          <button className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu /></button>
          <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent">Demo admin · data saved in this browser</span>
          <div className="flex items-center gap-2">
            <Link to="/" className="hidden items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold sm:inline-flex"><ExternalLink className="h-4 w-4" />View site</Link>
            <button onClick={() => { logout(); toast.success("Logged out"); void navigate({ to: "/admin/login" }); }} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-4 py-2 text-sm font-semibold hover:bg-destructive hover:text-destructive-foreground">
              <LogOut className="h-4 w-4" />Logout
            </button>
          </div>
        </header>
        <main className="p-5 md:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
