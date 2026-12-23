"use client";

import { AnimatePresence, motion } from "motion/react";
import { CircleCheck, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";

type Field = "name" | "email" | "phone" | "subject" | "message";
const empty: Record<Field, string> = { name: "", email: "", phone: "", subject: "General enquiry", message: "" };

const base =
  "w-full rounded-xl border bg-white px-4 py-3 text-navy outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/15";

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const update = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Partial<Record<Field, string>> = {};
    if (values.name.trim().length < 2) er.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) er.email = "Enter a valid email address.";
    if (values.phone && !/^[\d\s+()-]{8,}$/.test(values.phone)) er.phone = "Enter a valid phone number.";
    if (values.message.trim().length < 10) er.message = "Message should be at least 10 characters.";
    setErrors(er);
    if (Object.keys(er).length) return;
    // No backend: simulate a network request.
    setState("sending");
    setTimeout(() => setState("sent"), 1200);
  };

  const err = (k: Field) => (
    <AnimatePresence>
      {errors[k] && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1 text-sm text-red-500">
          {errors[k]}
        </motion.p>
      )}
    </AnimatePresence>
  );
  const cls = (k: Field) => cn(base, errors[k] ? "border-red-400" : "border-navy/15");

  return (
    <div className="relative rounded-3xl bg-white p-6 shadow-card sm:p-10">
      <AnimatePresence mode="wait">
        {state === "sent" ? (
          <motion.div key="sent" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-12 text-center">
            <CircleCheck className="mx-auto size-16 text-emerald-500" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-navy">Message sent!</h3>
            <p className="mx-auto mt-2 max-w-sm text-muted">Thanks {values.name.split(" ")[0]} — our travel experts will reply within 24 hours.</p>
            <button
              type="button"
              onClick={() => {
                setValues(empty);
                setState("idle");
              }}
              className="mt-8 rounded-full bg-navy px-7 py-3 font-medium text-white transition-colors hover:bg-brand"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <h2 className="font-display text-3xl font-semibold text-navy">Send us a message</h2>
              <p className="mt-1 text-muted">Tell us where you want to go — we&apos;ll handle the rest.</p>
            </div>
            <div>
              <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-navy">Name *</label>
              <input id="c-name" className={cls("name")} value={values.name} onChange={update("name")} placeholder="Your full name" autoComplete="name" />
              {err("name")}
            </div>
            <div>
              <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-navy">Email *</label>
              <input id="c-email" type="email" className={cls("email")} value={values.email} onChange={update("email")} placeholder="you@example.com" autoComplete="email" />
              {err("email")}
            </div>
            <div>
              <label htmlFor="c-phone" className="mb-1.5 block text-sm font-medium text-navy">Phone</label>
              <input id="c-phone" type="tel" className={cls("phone")} value={values.phone} onChange={update("phone")} placeholder="+91 98765 43210" autoComplete="tel" />
              {err("phone")}
            </div>
            <div>
              <label htmlFor="c-subject" className="mb-1.5 block text-sm font-medium text-navy">Subject</label>
              <select id="c-subject" className={cls("subject")} value={values.subject} onChange={update("subject")}>
                <option>General enquiry</option>
                <option>Tour package booking</option>
                <option>Custom itinerary</option>
                <option>Group / corporate tour</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium text-navy">Message *</label>
              <textarea id="c-message" rows={5} className={cn(cls("message"), "resize-none")} value={values.message} onChange={update("message")} placeholder="Dates, number of travellers, places you'd love to see…" />
              {err("message")}
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={state === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 font-display text-lg font-medium text-white shadow-glow-orange transition-all hover:-translate-y-0.5 hover:bg-[#ff8f33] disabled:opacity-70"
              >
                {state === "sending" ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-5" />}
                {state === "sending" ? "Sending…" : "Send Message"}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
