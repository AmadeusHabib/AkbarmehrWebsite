"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";

export function DeleteButton({ action, label = "Delete" }: { action: () => Promise<void>; label?: string }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();
  if (confirming) return <span className="inline-flex flex-wrap items-center gap-2"><span className="text-xs text-[#8b3131]">Are you sure?</span><button disabled={pending} onClick={() => startTransition(action)} className="min-h-10 rounded-lg bg-[#8b3131] px-3 text-xs font-bold text-white">{pending ? "Deleting…" : "Yes, delete"}</button><button onClick={() => setConfirming(false)} className="min-h-10 rounded-lg border px-3 text-xs font-bold">Cancel</button></span>;
  return <button type="button" onClick={() => setConfirming(true)} className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-bold text-[#8b3131] hover:bg-[#fff0f0]"><Trash2 size={15} />{label}</button>;
}
