"use client";

import { useActionState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { submitBrief, type FormState } from "@/app/actions";
import { CONTACT } from "@/lib/constants";
import { cn } from "@/lib/cn";

const initialState: FormState = { ok: false, message: "" };

const inputCls =
  "w-full border border-offwhite/20 bg-void/60 px-4 py-3.5 font-body text-sm text-offwhite placeholder:text-offwhite/35 outline-none transition-colors focus:border-cyan";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitBrief, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-offwhite/60">
            Your name
          </label>
          <input id="name" name="name" type="text" required placeholder="Jane Smith" className={inputCls} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-offwhite/60">
            Email
          </label>
          <input id="email" name="email" type="email" required placeholder="jane@company.com" className={inputCls} />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-offwhite/60">
          What do you need?
        </label>
        <select id="service" name="service" defaultValue="new-site" className={cn(inputCls, "cursor-pointer [color-scheme:dark]")}>
          {CONTACT.services.map((s) => (
            <option key={s.value} value={s.value} className="bg-navy">
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="brief" className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-offwhite/60">
          Project brief
        </label>
        <textarea
          id="brief"
          name="brief"
          required
          rows={5}
          placeholder="Tell us what you do, what the problem is, and what success looks like. The more specific, the better."
          className={cn(inputCls, "resize-y")}
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center justify-center gap-2.5 bg-burn px-7 py-4 font-body text-base font-bold text-void shadow-glow-burn transition-all hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60"
      >
        {pending ? (
          <>
            Sending <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />
          </>
        ) : (
          <>
            Send the brief
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </>
        )}
      </button>

      <p
        role="status"
        aria-live="polite"
        className={cn(
          "min-h-[1.25rem] text-sm",
          state.message === "" && "sr-only",
          state.ok ? "text-cyan" : "text-burn"
        )}
      >
        {state.message}
      </p>
    </form>
  );
}
