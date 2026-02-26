"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addEmployeeAction(formData: FormData) {
    const name = formData.get("name") as string;
    const cardId = formData.get("cardId") as string;

    if (!name) return;

    await prisma.employee.create({
        // If cardId is empty, store null. Unique constraint applies to non-nulls.
        data: {
            name,
            cardId: cardId.trim() || null
        }
    });

    revalidatePath("/dashboard/zeiterfassung");
}

export async function deleteEmployeeAction(formData: FormData) {
    const employeeId = formData.get("employeeId") as string;
    if (!employeeId) return;

    await prisma.employee.delete({
        where: { id: employeeId }
    });

    revalidatePath("/dashboard/zeiterfassung");
}

export async function updateEmployeeCardAction(formData: FormData) {
    const employeeId = formData.get("employeeId") as string;
    const cardId = formData.get("cardId") as string;

    if (!employeeId) return;

    await prisma.employee.update({
        where: { id: employeeId },
        data: { cardId: cardId.trim() || null }
    });

    revalidatePath("/dashboard/zeiterfassung");
}
