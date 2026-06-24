"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { login, type ActionState } from "@/lib/actions";

function Submit() { const { pending } = useFormStatus(); return <button disabled={pending} className="mt-2 min-h-12 w-full rounded-full bg-[#211a16] font-bold text-white hover:bg-[#c8906d] disabled:opacity-50">{pending ? "Signing in…" : "Sign in"}</button>; }

export function LoginForm() {
  const [state, action] = useActionState(login, {} as ActionState);
  return <form action={action} className="mt-8 space-y-5"><label className="block"><span className="field-label">Admin email</span><input className="field" type="email" name="email" autoComplete="username" required /></label><label className="block"><span className="field-label">Password</span><input className="field" type="password" name="password" autoComplete="current-password" required minLength={8} /></label>{state.message ? <p role="alert" className="text-sm text-[#8b3131]">{state.message}</p> : null}<Submit /></form>;
}
