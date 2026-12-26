import { z } from "zod";

export const ContactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name (at least 2 characters).").max(80),
  email: z.email("Enter a valid email address."),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(2000),
});

type Field = keyof z.infer<typeof ContactSchema>;

export type ContactState = {
  success: boolean;
  message: string;
  errors: Partial<Record<Field, string[]>>;
  values: Partial<Record<Field, string>>;
};
