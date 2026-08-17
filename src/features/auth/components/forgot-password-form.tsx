"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Info, Mail } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import { authClient } from "@/lib/auth-client";
import { env } from "@/lib/env";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";

import { forgotPasswordSchema, ForgotPasswordSchema } from "../lib/schema";

export const ForgotPasswordForm = () => {
  const form = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
    mode: "onBlur",
  });

  const onSubmit = async (data: ForgotPasswordSchema) => {
    try {
      await authClient.requestPasswordReset(
        {
          email: data.email,
          redirectTo: `${env.NEXT_PUBLIC_APP_URL}/reset-password`,
        },
        {
          onSuccess: () => {
            toast.add({
              type: "success",
              title: "Reset link sent",
              description: "Check your email inbox for instructions to reset your password.",
            });
          },
          onError: (ctx) => {
            toast.add({
              type: "error",
              description: ctx.error.message,
              title: ctx.error.code ?? ctx.error.statusText ?? "Error",
            });
          },
        },
      );
    } catch (error) {
      console.error(error);
      toast.add({
        type: "error",
        title: "Request failed",
        description: "Unable to send reset link. Please try again in a moment.",
      });
    }
  };

  const isSubmitting = form.formState.isSubmitting;

  return (
    <form
      className="flex w-full flex-col gap-3"
      id="login-form"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Controller
        name="email"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field className="gap-1.5" data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>
              Email Address <span className="text-blue-600">*</span>
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                id={field.name}
                type="email"
                aria-invalid={fieldState.invalid}
                placeholder="example@mail.com"
                {...field}
              />
              <InputGroupAddon>
                <Mail size={20} />
              </InputGroupAddon>
            </InputGroup>
            <FieldDescription className="flex items-center gap-2">
              <Info size={16} className="" />{" "}
              <span className="text-xs">Enter the email which you've registered.</span>
            </FieldDescription>
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <div className="flex w-full pt-3">
        <Button
          type="submit"
          form="login-form"
          disabled={isSubmitting}
          className={"flex-1"}
          size={"lg"}
        >
          {isSubmitting ? <Spinner /> : "Send link"}
        </Button>
      </div>
    </form>
  );
};
