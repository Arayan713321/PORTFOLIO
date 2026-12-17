import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(100),
  email: z.string().trim().email("Please add a valid email").max(255),
  message: z.string().trim().min(1, "Please write a message").max(4000),
  // Honeypot anti-spam field — bots often fill hidden fields; real users leave it empty.
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
