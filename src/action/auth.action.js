"use server";

import { signIn, signOut } from "@/auth";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export async function loginAction(data) {
    const { email, password } = data;
    console.log("this is data in server aciton :", data);
    try {
        const res = await signIn("credentials", {
            email: email,
            password: password,
            redirect: false,
        });
        if (res && res.error) {
            return { ok: false, message: "Invalid email or password" };
        }
        return { ok: true };
    } catch (err) {
        console.log("this is error :", err);
        if (isRedirectError(err)) {
            throw err;
        }
        return { ok: false, message: "Invalid email or password" };
    }
}
export async function logOutAction() {
    await signOut();
}
