import { LoginForm, SocialLoginButton } from "@/features/auth/components";

const LoginPage = () => {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-col items-center justify-center pb-2">
        <h2 className="text-2xl font-semibold">Login to your account.</h2>
        <p className="text-muted-foreground text-sm">
          Enter your credentials to access your account.
        </p>
      </div>

      <SocialLoginButton />

      <div className="text-muted-foreground flex w-full items-center justify-center gap-3">
        <span className="bg-muted-foreground/50 h-px w-full"></span>
        <span className="text-xs">or</span>
        <span className="bg-muted-foreground/50 h-px w-full"></span>
      </div>

      <LoginForm />
    </main>
  );
};

export default LoginPage;
