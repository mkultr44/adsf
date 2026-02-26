import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const apiKey = req.headers.get("x-api-key");
        if (!apiKey) {
            return NextResponse.json({ error: "API key required" }, { status: 401 });
        }

        // Verify API Key
        const validKey = await prisma.apiKey.findUnique({
            where: { key: apiKey }
        });

        if (!validKey || !validKey.isActive) {
            return NextResponse.json({ error: "Invalid or inactive API key" }, { status: 403 });
        }

        // Update last used
        await prisma.apiKey.update({
            where: { id: validKey.id },
            data: { lastUsed: new Date() }
        });

        // Parse payload
        const body = await req.json();
        const { cardId, type, timestamp } = body;

        if (!cardId || !type || !timestamp) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        if (type !== "start" && type !== "end") {
            return NextResponse.json({ error: "Invalid type. Must be 'start' or 'end'" }, { status: 400 });
        }

        // Find Employee associated with this card
        const employee = await prisma.employee.findUnique({
            where: { cardId }
        });

        if (!employee) {
            return NextResponse.json({ error: "Unknown card ID" }, { status: 404 });
        }

        // Log the time
        const timeLog = await prisma.timeLog.create({
            data: {
                employeeId: employee.id,
                type,
                timestamp: new Date(timestamp),
            }
        });

        return NextResponse.json({ success: true, logged: timeLog });

    } catch (error: any) {
        console.error("API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
