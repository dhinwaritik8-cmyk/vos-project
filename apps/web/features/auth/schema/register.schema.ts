import { z } from "zod";

export const registerSchema = z.object({

  firstName: z.string().min(2),

  lastName: z.string().optional(),

  email: z.string().email(),

  mobile: z.string().optional(),

  password: z
    .string()
    .min(8),

});

export type RegisterFormValues =
  z.infer<typeof registerSchema>;
