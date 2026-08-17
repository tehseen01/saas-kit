import { LockKeyhole } from "lucide-react";

import { ForgotPasswordForm } from "@/features/auth/components";

const ForgotPasswordPage = () => {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-col items-center justify-center gap-1">
        <div className="flex size-12 items-center justify-center rounded-full border">
          <LockKeyhole size={20} />
        </div>
        <h2 className="text-2xl font-semibold">Forgot your Password</h2>
        <p className="text-muted-foreground text-center text-sm">
          Enter your email address and we'll send you a link to reset your password.
        </p>
      </div>
      <div className="text-muted-foreground/20 flex w-full items-center justify-center gap-3">
        <span className="bg-muted-foreground/20 h-0.5 w-full"></span>
      </div>

      <ForgotPasswordForm />
    </main>
  );
};

export default ForgotPasswordPage;
