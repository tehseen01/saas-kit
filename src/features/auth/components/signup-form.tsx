"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeClosed, Lock, Mail, User2 } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import { authClient } from "@/lib/auth-client";
import { env } from "@/lib/env";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";

import { signupFormSchema, type SignUpFormSchema } from "../lib/schema";
import { PasswordStrengthIndicator } from "./password-strength-indicator";

export const SignUpForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [onPasswordClick, setOnPasswordClick] = useState(false);

  const form = useForm<SignUpFormSchema>({
    resolver: zodResolver(signupFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    mode: "all",
  });

  const onSubmit = async (data: SignUpFormSchema) => {
    await authClient.signUp.email(
      {
        name: data.name,
        email: data.email,
        password: data.password,
        callbackURL: `${env.NEXT_PUBLIC_APP_URL}/dashboard`,
      },
      {
        onSuccess: ({ data }) => {
          toast.add({
            type: "success",
            title: "Verification Email Sent",
            description: `We sent a link to ${data.user.email}. Please check your inbox.`,
          });
        },

        onError: (ctx) => {
          console.error(ctx.error);

          if (ctx.error.code === "USER_ALREADY_EXISTS") {
            toast.add({
              type: "error",
              title: "Account already exists",
              description: "An account with this email already exists. Please sign in instead.",
            });

            return;
          }

          toast.add({
            type: "error",
            title: "Signup failed",
            description: ctx.error.message ?? "Unable to create your account.",
          });
        },
      },
    );
  };

  const isSubmittingForm = form.formState.isSubmitting;

  return (
    <form
      className="flex w-full flex-col gap-3"
      id="signup-form"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Controller
        name="name"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field className="gap-1.5" data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>
              Full Name <span className="text-blue-600">*</span>
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                id={field.name}
                type="text"
                aria-invalid={fieldState.invalid}
                placeholder="John Doe"
                {...field}
              />
              <InputGroupAddon>
                <User2 size={20} />
              </InputGroupAddon>
            </InputGroup>
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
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
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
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
                onClick={() => setOnPasswordClick(true)}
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

      {onPasswordClick && <PasswordStrengthIndicator name="password" control={form.control} />}

      <div className="flex w-full pt-4">
        <Button
          type="submit"
          disabled={isSubmittingForm}
          form="signup-form"
          className={"flex-1"}
          size={"lg"}
        >
          {isSubmittingForm ? <Spinner /> : "Sign up"}
        </Button>
      </div>
    </form>
  );
};
