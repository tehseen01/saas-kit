"use client";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";

export const SocialLoginButton = () => {
  const handleGoogleSignIn = async () => {
    await authClient.signIn.social({ provider: "google" });
  };

  return (
    <div className="w-full">
      <Button onClick={handleGoogleSignIn} className={"w-full"} variant={"outline"}>
        <Icons.GoogleIcon /> Sign in with Google
      </Button>
    </div>
  );
};
