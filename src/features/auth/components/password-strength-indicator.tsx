"use client";

import { CheckCircle2, CircleX } from "lucide-react";
import { useController, type UseControllerProps } from "react-hook-form";

import { cn } from "@/lib/utils";

import { SignUpFormSchema } from "../lib/schema";

const hasUpperCase = (str: string) => /[A-Z]/.test(str);
const hasLowerCase = (str: string) => /[a-z]/.test(str);
const hasNumber = (str: string) => /[0-9]/.test(str);
const hasSpecialChar = (str: string) => /[!@#$%^&*(),.?":{}|<>]/.test(str);
const isLongEnough = (str: string) => str.length >= 8;

const getPasswordStrength = (password: string) => {
  let strength = 0;

  if (hasUpperCase(password)) strength += 1;
  if (hasLowerCase(password)) strength += 1;
  if (hasNumber(password)) strength += 1;
  if (hasSpecialChar(password)) strength += 1;
  if (isLongEnough(password)) strength += 1;

  return strength;
};

export const PasswordStrengthIndicator = ({ control }: UseControllerProps<SignUpFormSchema>) => {
  const { field, fieldState } = useController({
    name: "password",
    control,
    defaultValue: "",
  });

  const strength = getPasswordStrength(field.value);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            "h-1.5 w-full rounded-full",
            strength >= 1 ? "bg-destructive" : "bg-neutral-200",
          )}
        />
        <span
          className={cn(
            "h-1.5 w-full rounded-full",
            strength >= 2 ? "bg-yellow-400" : "bg-neutral-200",
          )}
        />
        <span
          className={cn(
            "h-1.5 w-full rounded-full",
            strength >= 3 ? "bg-green-500" : "bg-neutral-200",
          )}
        />
      </div>
      <p className="text-foreground-light text-sm">Must contain at least</p>
      <RequirementsList password={field.value} error={fieldState.error} />
    </div>
  );
};

const RequirementsList = ({ password, error }: { password: string; error: any }) => {
  const requirements = [
    {
      label: "At least 1 uppercase",
      met: hasUpperCase(password),
    },
    {
      label: "At least 1 number",
      met: hasNumber(password),
    },
    {
      label: "At least 8 characters",
      met: isLongEnough(password),
    },
  ];

  return (
    <>
      {requirements.map((requirement) => (
        <div
          className="text-foreground-light flex items-center gap-2 text-sm"
          key={requirement.label}
        >
          {requirement.met ? (
            <CheckCircle2 className="size-5 text-green-600" />
          ) : (
            <CircleX
              className={cn(
                "size-5",
                error && !requirement.met ? "text-destructive" : "text-neutral-400",
              )}
            />
          )}
          <p>{requirement.label}</p>
        </div>
      ))}
    </>
  );
};
