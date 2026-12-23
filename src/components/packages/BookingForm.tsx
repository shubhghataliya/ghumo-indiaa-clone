"use client";

import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, CircleCheck, Minus, Plus, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { formatINR, type TourPackage } from "@/data/packages";
import { cn } from "@/lib/cn";

type Errors = Partial<Record<"name" | "email" | "phone" | "date", string>>;

const inputCls =
  "w-full rounded-xl border bg-white px-4 py-3 text-navy outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/15";

export function BookingForm({ pkg }: { pkg: TourPackage }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "" });
  const [travellers, setTravellers] = useState(2);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const total = pkg.price * travellers;

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Errors = {};
    if (form.name.trim().length < 2) er.name = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email.";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, "").slice(-10))) er.phone = "Enter a valid 10-digit mobile number.";
    if (!form.date) er.date = "Choose a travel date.";
    else if (form.date < new Date().toISOString().slice(0, 10)) er.date = "Travel date can't be in the past.";
    setErrors(er);
    if (Object.keys(er).length === 0) setDone(true);
  };

  const field = (k: keyof typeof form, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={`bk-${k}`} className="mb-1.5 block text-sm font-medium text-navy">
        {label}
      </label>
      <input
        id={`bk-${k}`}
        value={form[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `bk-${k}-err` : undefined}
        className={cn(inputCls, errors[k] ? "border-red-400" : "border-navy/15")}
        {...props}
      />
      <AnimatePresence>
        {errors[k] && (
          <motion.p
            id={`bk-${k}-err`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 text-sm text-red-500"
          >
            {errors[k]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <>
      <form onSubmit={submit} noValidate className="space-y-4">
        {field("name", "Full name", { placeholder: "Your name", autoComplete: "name" })}
        {field("email", "Email", { type: "email", placeholder: "you@example.com", autoComplete: "email" })}
        {field("phone", "Mobile number", { type: "tel", placeholder: "98765 43210", autoComplete: "tel" })}
        {field("date", "Travel date", { type: "date" })}

        <div>
          <span className="mb-1.5 block text-sm font-medium text-navy">Travellers</span>
          <div className="flex items-center justify-between rounded-xl border border-navy/15 px-2 py-1.5">
            <button
              type="button"
              aria-label="Fewer travellers"
              onClick={() => setTravellers((t) => Math.max(1, t - 1))}
              className="grid size-9 place-items-center rounded-lg bg-mist text-navy transition-colors hover:bg-brand hover:text-white"
            >
              <Minus className="size-4" />
            </button>
            <motion.span key={travellers} initial={{ scale: 0.7 }} animate={{ scale: 1 }} className="font-display text-lg font-medium">
              {travellers} {travellers === 1 ? "person" : "people"}
            </motion.span>
            <button
              type="button"
              aria-label="More travellers"
              onClick={() => setTravellers((t) => Math.min(20, t + 1))}
              className="grid size-9 place-items-center rounded-lg bg-mist text-navy transition-colors hover:bg-brand hover:text-white"
            >
              <Plus className="size-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-brand-50 px-4 py-3">
          <span className="text-sm text-navy">Estimated total</span>
          <span className="font-display text-xl font-semibold text-brand">₹ {formatINR(total)}</span>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-brand py-3.5 font-display text-lg font-medium text-white shadow-glow-orange transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff8f33]"
        >
          Book Now
        </button>
        <p className="text-center text-xs text-muted">No payment needed now — our team will call to confirm.</p>
      </form>

      <AnimatePresence>
        {done && (
          <motion.div
            className="fixed inset-0 z-[70] grid place-items-center bg-ink/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDone(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="booking-done"
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setDone(false)}
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-mist hover:bg-brand hover:text-white"
              >
                <X className="size-4" />
              </button>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, type: "spring" }}>
                <CircleCheck className="mx-auto size-16 text-emerald-500" />
              </motion.div>
              <h3 id="booking-done" className="mt-4 font-display text-2xl font-semibold text-navy">
                Booking request sent!
              </h3>
              <p className="mt-2 text-muted">
                Thanks {form.name.split(" ")[0]}, we&apos;ve received your request for <strong className="text-navy">{pkg.title}</strong>.
              </p>
              <div className="mt-5 space-y-1 rounded-2xl bg-mist p-4 text-left text-sm text-navy">
                <p className="flex items-center gap-2">
                  <CalendarDays className="size-4 text-brand" />
                  {new Date(form.date).toLocaleDateString("en-IN", { dateStyle: "long" })} · {travellers} traveller(s)
                </p>
                <p>Estimated total: <strong>₹ {formatINR(total)}</strong></p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDone(false);
                  setForm({ name: "", email: "", phone: "", date: "" });
                }}
                className="mt-6 w-full rounded-full bg-navy py-3 font-medium text-white transition-colors hover:bg-brand"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
