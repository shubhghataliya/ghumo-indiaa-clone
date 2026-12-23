"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setStatus("error");
    setStatus("done");
    setEmail("");
  };

  return (
    <form onSubmit={submit} noValidate className="relative">
      <div className="flex rounded-full bg-white/10 p-1.5 ring-1 ring-white/20 focus-within:ring-brand">
        <label htmlFor="newsletter" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setStatus("idle");
          }}
          placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent px-4 text-white placeholder:text-white/50 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[#ff8f33]"
        >
          Subscribe <Send className="size-4" />
        </button>
      </div>
      <AnimatePresence>
        {status !== "idle" && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className={`mt-2 flex items-center gap-1.5 pl-4 text-sm ${status === "error" ? "text-[#ffb27a]" : "text-emerald-300"}`}
          >
            {status === "done" && <Check className="size-4" />}
            {status === "error" ? "Please enter a valid email address." : "Thanks! You're on the list."}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
