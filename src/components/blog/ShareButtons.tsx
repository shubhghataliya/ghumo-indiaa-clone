"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";
import { FacebookIcon, XIcon } from "@/components/ui/SocialIcons";

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = () => (typeof window !== "undefined" ? window.location.href : "");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable – ignore */
    }
  };

  const btn = "grid size-10 place-items-center rounded-full bg-mist text-navy transition-colors hover:bg-brand hover:text-white";
  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 text-sm font-medium text-navy">Share:</span>
      <button type="button" className={btn} aria-label="Share on X" onClick={() => window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url())}`, "_blank", "noopener")}>
        <XIcon className="size-4" />
      </button>
      <button type="button" className={btn} aria-label="Share on Facebook" onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`, "_blank", "noopener")}>
        <FacebookIcon className="size-4" />
      </button>
      <button type="button" className={btn} aria-label="Copy link" onClick={copy}>
        {copied ? <Check className="size-4" /> : <Link2 className="size-4" />}
      </button>
      {copied && <span role="status" className="text-sm text-emerald-600">Link copied!</span>}
    </div>
  );
}
