"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeClosed, Lock, Mail } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import { authClient } from "@/lib/auth-client";
import { env } from "@/lib/env";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";

import { loginFormSchema, type LoginFormSchema } from "../lib/schema";

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginFormSchema>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    mode: "all",
  });

  const onSubmit = async (data: LoginFormSchema) => {
    try {
      const res = await authClient.signIn.email({
        email: data.email,
        password: data.password,
        callbackURL: `${env.NEXT_PUBLIC_APP_URL}/dashboard`,
        rememberMe: data.rememberMe,
      });

      if (res.error) {
        toast.add({
          type: "error",
          description: res.error.message,
          title: res.error.code ?? res.error.statusText,
        });
      } else {
        toast.add({ type: "success", description: "Logged in successfully!" });
      }
    } catch (error) {
      console.error(error);
      toast.add({ type: "error", description: "Failed to login. please try again!" });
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
      <div className="flex justify-between py-2">
        <Controller
          name="rememberMe"
          control={form.control}
          render={({ field }) => (
            <Field className="flex items-center gap-2 text-sm" orientation={"horizontal"}>
              <Checkbox
                name={field.name}
                id={field.name}
                checked={field.value}
                onCheckedChange={(v) => field.onChange(v)}
              />
              <FieldLabel htmlFor={field.name}>Keep me logged in</FieldLabel>
            </Field>
          )}
        />
        <Link
          href={"/forgot-password"}
          className="text-muted-foreground hover:text-foreground text-sm whitespace-nowrap underline"
        >
          Forgot Password?
        </Link>
      </div>
      <div className="flex w-full">
        <Button
          type="submit"
          form="login-form"
          disabled={isSubmitting}
          className={"flex-1"}
          size={"lg"}
        >
          {isSubmitting ? <Spinner /> : "Log in"}
        </Button>
      </div>
    </form>
  );
};
