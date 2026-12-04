import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Loader2, Send } from "lucide-react";
import { newId, useSite } from "@/lib/site-store";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(120),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{6,16}$/, "Please enter a valid phone number"),
  subject: z.string().trim().min(3, "Please add a subject").max(120),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(1500),
});
type Form = z.infer<typeof schema>;
const empty: Form = { name: "", email: "", phone: "", subject: "", message: "" };

export const inputCls =
  "w-full rounded-xl border border-input bg-secondary/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-hidden transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30";

export function InquiryForm({ eventTitle = "", defaultSubject = "" }: { eventTitle?: string; defaultSubject?: string }) {
  const { data, update } = useSite();
  const [form, setForm] = useState<Form>({ ...empty, subject: defaultSubject });
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sending, setSending] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: Partial<Record<keyof Form, string>> = {};
      for (const i of r.error.issues) {
        const k = i.path[0] as keyof Form;
        if (!errs[k]) errs[k] = i.message;
      }
      setErrors(errs);
      toast.error("Please fix the highlighted fields");
      return;
    }
    setErrors({});
    setSending(true);
    setTimeout(() => {
      update("inquiries", [
        { id: newId(), ...r.data, eventTitle, status: "new", createdAt: new Date().toISOString() },
        ...data.inquiries,
      ]);
      setSending(false);
      setForm({ ...empty, subject: defaultSubject });
      toast.success("Thank you! Your inquiry was received (demo — saved in this browser only).");
    }, 700);
  };

  const field = (k: keyof Form, label: string, type = "text", textarea = false) => (
    <label className={textarea ? "sm:col-span-2" : ""}>
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {textarea ? (
        <textarea rows={5} className={inputCls} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} aria-invalid={!!errors[k]} />
      ) : (
        <input type={type} className={inputCls} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} aria-invalid={!!errors[k]} />
      )}
      {errors[k] && <span className="mt-1 block text-xs text-destructive">{errors[k]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      {field("name", "Name")}
      {field("email", "Email", "email")}
      {field("phone", "Phone", "tel")}
      {field("subject", "Subject")}
      {field("message", "Message", "text", true)}
      <div className="sm:col-span-2">
        <button type="submit" disabled={sending}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 disabled:opacity-70">
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          {sending ? "Sending..." : "Send Inquiry"}
        </button>
        <p className="mt-3 text-xs text-muted-foreground">Demo form: submissions are stored only in this browser and appear in the admin panel.</p>
      </div>
    </form>
  );
}
