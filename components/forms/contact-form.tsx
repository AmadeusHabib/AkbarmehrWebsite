"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { Send } from "lucide-react";
import { submitContact, type ActionState } from "@/lib/actions";

const initialState: ActionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#211a16] px-7 text-sm font-bold uppercase tracking-[.08em] text-white transition hover:bg-[#c8906d] disabled:cursor-not-allowed disabled:opacity-50">{pending ? "Sending…" : "Send Message"}<Send size={17} aria-hidden="true" /></button>;
}

function FieldError({ errors }: { errors?: string[] }) {
  return errors?.length ? <p className="error-text" role="alert">{errors[0]}</p> : null;
}

export function ContactForm() {
  const [state, action] = useActionState(submitContact, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => { if (state.success) formRef.current?.reset(); }, [state.success]);
  return (
    <form ref={formRef} action={action} className="paper-shadow rounded-[28px] border border-[#e7d9ca] bg-white p-6 sm:p-9" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label><span className="field-label">Name *</span><input className="field" name="name" autoComplete="name" required aria-invalid={!!state.errors?.name} /><FieldError errors={state.errors?.name} /></label>
        <label><span className="field-label">Email *</span><input className="field" type="email" name="email" autoComplete="email" required aria-invalid={!!state.errors?.email} /><FieldError errors={state.errors?.email} /></label>
      </div>
      <label className="mt-5 block"><span className="field-label">Subject *</span><input className="field" name="subject" required aria-invalid={!!state.errors?.subject} /><FieldError errors={state.errors?.subject} /></label>
      <label className="mt-5 block"><span className="field-label">Message *</span><textarea className="field" name="message" required aria-invalid={!!state.errors?.message} /><FieldError errors={state.errors?.message} /></label>
      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center"><SubmitButton />{state.message ? <p className={state.success ? "text-sm text-[#3e6b51]" : "text-sm text-[#8b3131]"} role="status" aria-live="polite">{state.message}</p> : null}</div>
    </form>
  );
}
