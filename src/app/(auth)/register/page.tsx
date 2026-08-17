import { SignUpForm, SocialLoginButton } from "@/features/auth/components";

const SignUpPage = () => {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-col items-center justify-center pb-2">
        <h2 className="text-2xl font-semibold">Create an account</h2>
        <p className="text-muted-foreground text-sm">Enter your details below to get started.</p>
      </div>

      <SocialLoginButton />

      <div className="text-muted-foreground flex w-full items-center justify-center gap-3">
        <span className="bg-muted-foreground/50 h-px w-full"></span>
        <span className="text-xs">or</span>
        <span className="bg-muted-foreground/50 h-px w-full"></span>
      </div>

      <SignUpForm />
    </main>
  );
};

export default SignUpPage;
