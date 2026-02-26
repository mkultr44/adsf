"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { setSessionCookie } from "@/lib/session";
import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    if (!username || !password) {
        // In a real app we'd return a state to show an error message.
        redirect("/login?error=missing_fields");
    }

    const user = await prisma.user.findUnique({
        where: { username }
    });

    if (!user || !user.passwordHash) {
        redirect("/login?error=invalid_credentials");
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
        redirect("/login?error=invalid_credentials");
    }

    await setSessionCookie(user.id, user.mustChangePassword);

    if (user.mustChangePassword) {
        redirect("/setup/password");
    }

    redirect("/dashboard");
}
