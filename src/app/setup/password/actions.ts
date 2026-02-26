"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { getSession, setSessionCookie } from "@/lib/session";
import { redirect } from "next/navigation";

export async function setPasswordAction(formData: FormData) {
    const session = await getSession();
    if (!session || !session.userId) {
        redirect("/login");
    }

    const password = formData.get("password") as string;
    if (!password || password.length < 8) {
        redirect("/setup/password?error=too_short");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.update({
        where: { id: session.userId as string },
        data: {
            passwordHash: hashedPassword,
            mustChangePassword: false
        }
    });

    // Refresh the session token with the new state
    await setSessionCookie(session.userId as string, false);

    // redirect to passkey registration logic
    redirect("/setup/passkey");
}
