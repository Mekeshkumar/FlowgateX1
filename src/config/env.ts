import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_API_KEY: z.string().min(1),
  NEXT_PUBLIC_AUTH_DOMAIN: z.string().min(1),
  NEXT_PUBLIC_PROJECT_ID: z.string().min(1),
  NEXT_PUBLIC_STORAGE_BUCKET: z.string().min(1),
  NEXT_PUBLIC_MESSAGING_SENDER_ID: z.string().min(1),
  NEXT_PUBLIC_APP_ID: z.string().min(1),
});

export const env = envSchema.parse(process.env);
