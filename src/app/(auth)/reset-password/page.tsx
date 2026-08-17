import Link from "next/link";
import { XCircle } from "lucide-react";

import { cn } from "@/lib/utils";

import { buttonVariants } from "@/components/ui/button";
import { ResetPasswordForm } from "@/features/auth/components";

const ResetPassword = async ({ searchParams }: PageProps<"/reset-password">) => {
  const { token } = await searchParams;

  return (
    <main className="mx-auto flex w-full max-w-sm flex-col gap-4">
      {token ? (
        <ResetPasswordForm token={token as string} />
      ) : (
        <div className="flex flex-col items-center justify-center gap-1">
          <div className="flex size-12 items-center justify-center rounded-full border">
            <XCircle size={20} />
          </div>
          <h2 className="text-2xl font-semibold">Link expired or invalid</h2>
          <p className="text-muted-foreground text-center text-sm">
            This password reset link is invalid or has expired. Please request a new link to reset
            your password.
          </p>
          <div className="pt-4">
            <Link
              href="/forgot-password"
              className={cn(buttonVariants({ size: "lg", variant: "default" }))}
            >
              Request new link
            </Link>
          </div>
        </div>
      )}
    </main>
  );
};

export default ResetPassword;
