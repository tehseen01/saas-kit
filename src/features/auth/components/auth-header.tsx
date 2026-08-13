"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";

export const AuthLayoutHeader = () => {
  const pathname = usePathname();

  const buttonText = pathname === "/login" ? "Sign Up" : "Sign In";
  const buttonLink = pathname === "/login" ? "/register" : "/login";
  const buttonDescription =
    pathname === "/login" ? "Don't have an account?" : "Already have an account?";

  return (
    <header className="flex w-full items-center justify-between">
      <h1 className="text-2xl font-bold">riazio</h1>
      <div className="flex items-center gap-3">
        <p className="text-sm">{buttonDescription}</p>
        <Button variant="outline">
          <Link href={buttonLink}>{buttonText}</Link>
        </Button>
      </div>
    </header>
  );
};
