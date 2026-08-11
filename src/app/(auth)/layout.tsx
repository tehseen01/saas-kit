import { Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AuthLayoutHeader } from "@/features/auth/components";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="container flex min-h-screen flex-col items-center justify-between py-8">
      <AuthLayoutHeader />
      {children}
      <footer className="flex w-full items-center justify-between">
        <p className="text-muted-foreground text-sm">© 2026 Axilio. All rights reserved.</p>
        <div>
          <Button variant="ghost" size="icon">
            <Sun size={20} />{" "}
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default AuthLayout;
