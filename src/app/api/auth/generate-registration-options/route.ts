import { getSession, encrypt } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { generateRegistrationOptions } from "@simplewebauthn/server";
import { NextRequest, NextResponse } from "next/server";
import type { AuthenticatorTransport } from "@simplewebauthn/server";

export async function GET(req: NextRequest) {
    const session = await getSession();
    if (!session || !session.userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
        where: { id: session.userId as string },
        include: { devices: true }
    });

    if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const rpName = "Aral Intern";
    // For production, use the real domain: "admin.aralbruehl.de"; for now use localhost for development.
    const rpID = process.env.NODE_ENV === "production" ? "admin.aralbruehl.de" : "localhost";

    const options = await generateRegistrationOptions({
        rpName,
        rpID,
        userID: new TextEncoder().encode(user.id),
        userName: user.username,
        attestationType: "none",
        excludeCredentials: user.devices.map(dev => ({
            id: dev.credentialID,
            type: "public-key",
            transports: dev.transports ? (dev.transports.split(",") as AuthenticatorTransport[]) : undefined,
        })),
        authenticatorSelection: {
            residentKey: "preferred",
            userVerification: "preferred",
            authenticatorAttachment: "platform",
        },
    });

    // Create JWT with challenge
    const challengeToken = await encrypt({ challenge: options.challenge });

    const response = NextResponse.json(options);
    response.cookies.set("webauthn_challenge", challengeToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 5, // 5 minutes
    });

    return response;
}
