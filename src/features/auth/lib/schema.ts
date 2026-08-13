import z from "zod";

export const loginFormSchema = z.object({
  email: z.email({ error: "Invalid email address", pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ }),
  password: z
    .string({ error: "Password is required" })
    .min(6, { error: "Password must be at least 8 characters" })
    .max(100, { error: "Password must be at most 100 characters" }),
  rememberMe: z.boolean().optional(),
});

export const signupFormSchema = z.object({
  name: z
    .string({ error: "Full name is required" })
    .min(2, { error: "Full name must be at least 2 character long" }),
  email: z.email({ error: "Invalid email address", pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ }),
  password: z
    .string({ error: "Password is required" })
    .min(6, { error: "Password must be at least 8 characters" })
    .max(100, { error: "Password must be at most 100 characters" }),
});

export type LoginFormSchema = z.infer<typeof loginFormSchema>;
export type SignUpFormSchema = z.infer<typeof signupFormSchema>;
