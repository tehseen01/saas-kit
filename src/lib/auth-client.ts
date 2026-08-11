import { env } from "./env";
import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient({
    baseURL: env.NEXT_PUBLIC_BETTER_AUTH_URL
})

export const googleSignIn = async() => {
    const data = await authClient.signIn.social({provider: "google"})
    return data;
}