import { ThemeToggle } from "@/components/theme-toggle";
import { AuthLayoutHeader } from "@/features/auth/components";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="container flex min-h-screen flex-col items-center justify-between py-8">
      <AuthLayoutHeader />
      {children}
      <footer className="flex w-full items-center justify-between">
        <p className="text-muted-foreground text-sm">© 2026 Riazio. All rights reserved.</p>
        <ThemeToggle />
      </footer>
    </div>
  );
};

export default AuthLayout;
