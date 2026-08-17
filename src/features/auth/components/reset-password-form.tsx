"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Eye, EyeClosed, Lock, LockKeyhole } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

import { Button, buttonVariants } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";

import { resetPasswordSchema, ResetPasswordSchema } from "../lib/schema";

const ResetSuccess = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-1">
      <div className="flex size-12 items-center justify-center rounded-full border">
        <CheckCircle2 size={20} />
      </div>
      <h2 className="text-2xl font-semibold">Password updated</h2>
      <p className="text-muted-foreground text-center text-sm">
        Your password has been successfully reset. Click below to log in with your new password.
      </p>
      <div className="pt-3">
        <Link href="/login" className={cn(buttonVariants({ size: "lg", variant: "default" }))}>
          Continue to login
        </Link>
      </div>
    </div>
  );
};

export const ResetPasswordForm = ({ token }: { token: string }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const form = useForm<ResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    mode: "onBlur",
  });

  const onSubmit = async (data: ResetPasswordSchema) => {
    try {
      if (!token) return;

      await authClient.resetPassword(
        {
          newPassword: data.password,
          token: token,
        },
        {
          onSuccess: () => {
            form.reset();

            toast.add({
              type: "success",
              title: "Password updated",
              description: "You can now log in with your new credentials.",
            });
            setResetSuccess(true);
          },
          onError: ({ error }) => {
            toast.add({
              type: "error",
              description:
                error.message ??
                "Unable to reset your password. Please check your link or try again.",
              title: "Reset failed",
            });
          },
        },
      );
    } catch (error) {
      console.error(error);
      toast.add({
        type: "error",
        title: "Reset failed",
        description: "Unable to reset your password. Please check your link or try again.",
      });
    }
  };

  const isSubmitting = form.formState.isSubmitting;

  if (resetSuccess) {
    return <ResetSuccess />;
  }

  return (
    <>
      <div className="flex flex-col items-center justify-center gap-1">
        <div className="flex size-12 items-center justify-center rounded-full border">
          <LockKeyhole size={20} />
        </div>
        <h2 className="text-2xl font-semibold">Create new Password</h2>
        <p className="text-muted-foreground text-center text-sm">
          Enter a new password below. It must be at least 8 characters and different from previous
          passwords.
        </p>
      </div>
      <div className="text-muted-foreground/20 flex w-full items-center justify-center gap-3">
        <span className="bg-muted-foreground/20 h-0.5 w-full"></span>
      </div>

      <form
        className="flex w-full flex-col gap-3"
        id="login-form"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="gap-1.5" data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Password<span className="text-blue-600">*</span>
              </FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id={field.name}
                  type={showPassword ? "text" : "password"}
                  aria-invalid={fieldState.invalid}
                  placeholder="••••••••••"
                  {...field}
                />
                <InputGroupAddon>
                  <Lock size={20} />
                </InputGroupAddon>
                <InputGroupAddon align={"inline-end"}>
                  <InputGroupButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <Eye size={20} /> : <EyeClosed size={20} />}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="confirmPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="gap-1.5" data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Confirm Password<span className="text-blue-600">*</span>
              </FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id={field.name}
                  type={showConfirmPassword ? "text" : "password"}
                  aria-invalid={fieldState.invalid}
                  placeholder="••••••••••"
                  {...field}
                />
                <InputGroupAddon>
                  <Lock size={20} />
                </InputGroupAddon>
                <InputGroupAddon align={"inline-end"}>
                  <InputGroupButton onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <Eye size={20} /> : <EyeClosed size={20} />}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="flex w-full pt-4">
          <Button
            type="submit"
            form="login-form"
            disabled={isSubmitting}
            className={"flex-1"}
            size={"lg"}
          >
            {isSubmitting ? <Spinner /> : "Reset Password"}
          </Button>
        </div>
      </form>
    </>
  );
};
