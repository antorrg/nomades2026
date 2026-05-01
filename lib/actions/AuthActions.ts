"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authService } from '../shared/dependencies';
import { withErrorHandler } from '../configs/Errors/ErrorHandler';

const COOKIE_NAME = "auth_token";

export async function loginAction(prevState: any, formData: FormData) {
    return withErrorHandler(async () => {
        const emailRaw = formData.get("email") as string;
        const passwordRaw = formData.get("password") as string;

        const email = emailRaw?.trim();
        const password = passwordRaw?.trim();

        if (!email || !password) {
            throw new Error("Credenciales requeridas");
        }

        const result = await authService.authenticate(email, password);

        if (result && result.token) {
            const cookieStore = await cookies();
            cookieStore.set(COOKIE_NAME, result.token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                path: "/",
                // Expire in 1 hour matching default JWT
                maxAge: 60 * 60,
            });

            // We do not return the token to the client
            redirect("/admin");
        }

        return result;
    }, "loginAction");
}

export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
    redirect("/login");
}
