import { createFileRoute } from "@tanstack/react-router";
import { Eye, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { newId, useSite } from "@/lib/site-store";
import type { SiteData } from "@/lib/site-types";
import { GALLERY_CATEGORIES } from "@/lib/site-types";
import { inputCls } from "@/components/site/InquiryForm";
import { ADMIN_NAV } from "@/components/admin/nav";

export const Route = createFileRoute("/admin/$section")({ component: Section });

type Field = { key: string; label: string; type?: "text" | "textarea" | "image" | "date" | "select" | "checkbox"; options?: string[] };
type Rec = Record<string, unknown> & { id: string };

const actFields: Field[] = [
  { key: "title", label: "Title" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "image", label: "Image", type: "image" },
];
const evFields: Field[] = [
  { key: "title", label: "Title" },
  { key: "category", label: "Category" },
  { key: "date", label: "Date", type: "date" },
  { key: "venue", label: "Venue" },
  { key: "status", label: "Status", type: "select", options: ["upcoming", "past"] },
  { key: "featured", label: "Featured", type: "checkbox" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "image", label: "Banner image", type: "image" },
];

function Section() {
  const { section } = Route.useParams();
  const { data, update } = useSite();
  const title = ADMIN_NAV.find((n) => n.section === section)?.label ?? "Not found";

  const list = (key: "sports" | "esports" | "gallery" | "testimonials", fields: Field[]) => (
    <Crud title={title} fields={fields} items={data[key] as unknown as Rec[]} onChange={(v) => update(key, v as never)} />
  );
  const evs = (kind: "event" | "tournament") => (
    <Crud
      title={title}
      fields={evFields}
      items={data.events.filter((e) => e.kind === kind) as unknown as Rec[]}
      onChange={(v) => update("events", [...data.events.filter((e) => e.kind !== kind), ...(v.map((r) => ({ ...r, kind })) as unknown as SiteData["events"])])}
    />
  );

  switch (section) {
    case "sports": case "esports": return list(section, actFields);
    case "gallery": return list("gallery", [{ key: "title", label: "Title" }, { key: "category", label: "Category", type: "select", options: GALLERY_CATEGORIES }, { key: "image", label: "Image", type: "image" }]);
    case "testimonials": return list("testimonials", [{ key: "name", label: "Name" }, { key: "role", label: "Role" }, { key: "quote", label: "Quote", type: "textarea" }]);
    case "events": return evs("event");
    case "tournaments": return evs("tournament");
    case "inquiries":
      return <Crud title={title} noAdd fields={[{ key: "name", label: "Name" }, { key: "email", label: "Email" }, { key: "phone", label: "Phone" }, { key: "subject", label: "Subject" }, { key: "eventTitle", label: "Event" }, { key: "status", label: "Status", type: "select", options: ["new", "contacted", "closed"] }, { key: "message", label: "Message", type: "textarea" }]} items={data.inquiries as unknown as Rec[]} onChange={(v) => update("inquiries", v as never)} />;
    case "about": return <Single title={title} k="about" fields={["overview", "vision", "mission", "values", "philosophy", "different"]} />;
    case "contact": return <Single title={title} k="contact" fields={["phone", "whatsapp", "email", "address", "hours"]} />;
    case "social": return <Single title={title} k="social" fields={["instagram", "facebook", "youtube", "x", "linkedin"]} />;
    case "settings": return <Single title={title} k="settings" fields={["heroTitle", "heroSubtitle", "ctaTitle", "ctaText", "footerAbout"]} />;
    default: return <h1 className="text-2xl font-bold">Section not found</h1>;
  }
}

function Single({ title, k, fields }: { title: string; k: "about" | "contact" | "social" | "settings"; fields: string[] }) {
  const { data, update } = useSite();
  const [form, setForm] = useState<Record<string, string>>({ ...(data[k] as Record<string, string>) });
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold">{title}</h1>
      <form className="mt-8 space-y-4" onSubmit={(e) => { e.preventDefault(); if (fields.some((f) => !form[f]?.trim())) { toast.error("All fields are required"); return; } update(k, form as never); toast.success("Saved"); }}>
        {fields.map((f) => (
          <label key={f} className="block">
            <span className="mb-1.5 block text-sm font-semibold capitalize">{f}</span>
            {(form[f] ?? "").length > 60 ? <textarea rows={4} className={inputCls} value={form[f] ?? ""} onChange={(e) => setForm({ ...form, [f]: e.target.value })} /> : <input className={inputCls} value={form[f] ?? ""} onChange={(e) => setForm({ ...form, [f]: e.target.value })} />}
          </label>
        ))}
        <button className="rounded-full bg-gradient-primary px-6 py-3 text-sm font-bold text-primary-foreground">Save changes</button>
      </form>
    </div>
  );
}

function Modal({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4" onClick={onClose}>
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border bg-card p-6" onClick={(e) => e.stopPropagation()}>
        <button className="float-right" aria-label="Close" onClick={onClose}><X /></button>
        {children}
      </div>
    </div>
  );
}

function Crud({ title, fields, items, onChange, noAdd }: { title: string; fields: Field[]; items: Rec[]; onChange: (v: Rec[]) => void; noAdd?: boolean }) {
  const [q, setQ] = useState("");
  const [view, setView] = useState<Rec | null>(null);
  const [edit, setEdit] = useState<Rec | null>(null);
  const [del, setDel] = useState<Rec | null>(null);
  const first = fields[0]?.key ?? "id";
  const shown = items.filter((i) => JSON.stringify(i).toLowerCase().includes(q.toLowerCase()));

  const save = () => {
    if (!edit) return;
    const missing = fields.find((f) => f.type !== "checkbox" && !String(edit[f.key] ?? "").trim());
    if (missing) { toast.error(`${missing.label} is required`); return; }
    const exists = items.some((i) => i.id === edit.id);
    onChange(exists ? items.map((i) => (i.id === edit.id ? edit : i)) : [edit, ...items]);
    toast.success(exists ? "Updated" : "Added");
    setEdit(null);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">{title}</h1>
        {!noAdd && <button onClick={() => setEdit({ id: newId(), ...Object.fromEntries(fields.map((f) => [f.key, f.type === "checkbox" ? false : f.options?.[0] ?? ""])) })} className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-bold text-primary-foreground"><Plus className="h-4 w-4" />Add new</button>}
      </div>
      <div className="relative mt-6 max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><input placeholder="Search records" className={`${inputCls} pl-10`} value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <div className="mt-6 space-y-3">
        {shown.length === 0 && <p className="rounded-2xl glass p-8 text-center text-muted-foreground">No records found.</p>}
        {shown.map((r) => (
          <div key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl glass p-3">
            <div className="flex min-w-0 items-center gap-3">
              {typeof r["image"] === "string" && r["image"] ? <img src={r["image"]} alt="" className="h-12 w-16 shrink-0 rounded-lg object-cover" /> : null}
              <p className="truncate font-semibold">{String(r[first] ?? "")}</p>
            </div>
            <div className="flex gap-1">
              <button aria-label="View" onClick={() => setView(r)} className="rounded-lg p-2 hover:bg-secondary"><Eye className="h-4 w-4" /></button>
              <button aria-label="Edit" onClick={() => setEdit({ ...r })} className="rounded-lg p-2 hover:bg-secondary"><Pencil className="h-4 w-4" /></button>
              <button aria-label="Delete" onClick={() => setDel(r)} className="rounded-lg p-2 text-destructive hover:bg-secondary"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
      {view && <Modal onClose={() => setView(null)}><h2 className="mb-4 text-xl font-bold">Details</h2>{fields.map((f) => <div key={f.key} className="mb-3"><p className="text-xs uppercase text-muted-foreground">{f.label}</p>{f.type === "image" ? <img src={String(view[f.key] ?? "")} alt="" className="mt-1 rounded-lg" /> : <p className="whitespace-pre-wrap">{String(view[f.key] ?? "")}</p>}</div>)}</Modal>}
      {del && <Modal onClose={() => setDel(null)}><h2 className="text-xl font-bold">Delete this record?</h2><p className="mt-2 text-muted-foreground">"{String(del[first] ?? "")}" will be removed.</p><div className="mt-6 flex gap-2"><button onClick={() => { onChange(items.filter((i) => i.id !== del.id)); toast.success("Deleted"); setDel(null); }} className="rounded-full bg-destructive px-5 py-2.5 text-sm font-bold text-destructive-foreground">Delete</button><button onClick={() => setDel(null)} className="rounded-full border border-border px-5 py-2.5 text-sm">Cancel</button></div></Modal>}
      {edit && (
        <Modal onClose={() => setEdit(null)}>
          <h2 className="mb-4 text-xl font-bold">{items.some((i) => i.id === edit.id) ? "Edit" : "Add"} record</h2>
          <div className="space-y-4">
            {fields.map((f) => (
              <label key={f.key} className="block">
                <span className="mb-1.5 block text-sm font-semibold">{f.label}</span>
                {f.type === "textarea" ? <textarea rows={4} className={inputCls} value={String(edit[f.key] ?? "")} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })} />
                  : f.type === "select" ? <select className={inputCls} value={String(edit[f.key] ?? "")} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })}>{f.options?.map((o) => <option key={o}>{o}</option>)}</select>
                  : f.type === "checkbox" ? <input type="checkbox" checked={Boolean(edit[f.key])} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.checked })} />
                  : f.type === "image" ? (
                    <div className="space-y-2">
                      <input type="file" accept="image/*" className="text-sm" onChange={(e) => { const file = e.target.files?.[0]; if (!file) return; if (file.size > 1.5e6) { toast.error("Please use an image under 1.5 MB"); return; } const rd = new FileReader(); rd.onload = () => setEdit((p) => (p ? { ...p, [f.key]: String(rd.result) } : p)); rd.readAsDataURL(file); }} />
                      <input placeholder="or paste image URL" className={inputCls} value={String(edit[f.key] ?? "").startsWith("data:") ? "" : String(edit[f.key] ?? "")} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })} />
                      {edit[f.key] ? <img src={String(edit[f.key])} alt="Preview" className="h-32 rounded-lg object-cover" /> : null}
                    </div>
                  ) : <input type={f.type === "date" ? "date" : "text"} className={inputCls} value={String(edit[f.key] ?? "")} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })} />}
              </label>
            ))}
            <button onClick={save} className="rounded-full bg-gradient-primary px-6 py-3 text-sm font-bold text-primary-foreground">Save</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
