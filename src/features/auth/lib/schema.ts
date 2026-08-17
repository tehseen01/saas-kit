import z from "zod";

const passwordType = z
  .string({ error: "Password is required" })
  .min(8, { error: "Password must be at least 8 characters" })
  .regex(/[0-9]/, "Password must contain at least 1 number")
  .regex(/[A-Z]/, "Password must contain at least 1 uppercase letter")
  .max(80, { error: "Password must be at most 80 characters" });

export const loginFormSchema = z.object({
  email: z.email({ error: "Invalid email address", pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ }),
  password: passwordType,
  rememberMe: z.boolean().optional(),
});

export type LoginFormSchema = z.infer<typeof loginFormSchema>;

export const signupFormSchema = z.object({
  name: z
    .string({ error: "Full name is required" })
    .min(2, { error: "Full name must be at least 2 character long" }),
  email: z.email({ error: "Invalid email address", pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ }),
  password: passwordType,
});

export type SignUpFormSchema = z.infer<typeof signupFormSchema>;

export const forgotPasswordSchema = z.object({
  email: z.email({ error: "Please enter the right email." }),
});
export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
    password: passwordType,
    confirmPassword: z.string({ error: "Please confirm your password" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password do not match. please re-enter them carefully",
    path: ["confirmPassword"],
  });

export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
