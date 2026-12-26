"use server";

import fs from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { ContactSchema, type ContactState } from "./schema";

export async function sendMessage(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = ContactSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  // Short delay so the pending state is visible in the demo video.
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (process.env.NODE_ENV === "development") {
    const file = path.join(process.cwd(), "data", "messages.json");
    await fs.mkdir(path.dirname(file), { recursive: true });
    const saved: unknown[] = JSON.parse(await fs.readFile(file, "utf8").catch(() => "[]"));
    saved.push({ ...parsed.data, sentAt: new Date().toISOString() });
    await fs.writeFile(file, JSON.stringify(saved, null, 2));
  } else {
    console.log("Contact message:", parsed.data);
  }

  return { success: true, message: "Thank you! Your message was received.", errors: {}, values: {} };
}
