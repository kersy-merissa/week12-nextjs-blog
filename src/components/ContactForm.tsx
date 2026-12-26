"use client";

import { useActionState } from "react";
import { sendMessage } from "@/app/(site)/contact/actions";
import type { ContactState } from "@/app/(site)/contact/schema";

const initialState: ContactState = { success: false, message: "", errors: {}, values: {} };

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off" },
] as const;

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, initialState);

  return (
    <form action={formAction} noValidate className="mt-6 flex max-w-prose flex-col gap-4">
      {fields.map(({ name, label, type, autoComplete }) => {
        const error = state.errors[name]?.[0];
        const props = {
          id: name,
          name,
          autoComplete,
          required: true,
          defaultValue: state.values[name] ?? "",
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${name}-error` : undefined,
          className: "rounded border border-stone-500 bg-transparent px-3 py-2",
        };
        return (
          <div key={name} className="flex flex-col gap-1">
            <label htmlFor={name} className="font-semibold">{label}</label>
            {type === "textarea" ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
            {error && <p id={`${name}-error`} className="text-sm text-red-700 dark:text-red-400">{error}</p>}
          </div>
        );
      })}
      <button type="submit" disabled={pending} className="self-start rounded bg-brand px-4 py-2 font-semibold text-white disabled:opacity-60">
        {pending ? "Sending…" : "Send message"}
      </button>
      <p role="status">{state.message}</p>
    </form>
  );
}
