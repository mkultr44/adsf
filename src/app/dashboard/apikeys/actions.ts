"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import crypto from "crypto";

export async function createApiKeyAction(formData: FormData) {
    const name = formData.get("name") as string;
    if (!name) return;

    const keyString = "sk_" + crypto.randomBytes(32).toString("hex");

    await prisma.apiKey.create({
        data: {
            name,
            key: keyString,
        }
    });

    revalidatePath("/dashboard/apikeys");
}

export async function deleteApiKeyAction(formData: FormData) {
    const id = formData.get("id") as string;
    if (!id) return;

    await prisma.apiKey.delete({
        where: { id }
    });

    revalidatePath("/dashboard/apikeys");
}
