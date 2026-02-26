import { getSession, decrypt } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { verifyRegistrationResponse } from "@simplewebauthn/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const session = await getSession();
    if (!session || !session.userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const challengeCookie = req.cookies.get("webauthn_challenge")?.value;
    if (!challengeCookie) {
        return NextResponse.json({ error: "No challenge found" }, { status: 400 });
    }

    let expectedChallenge = "";
    try {
        const dec = await decrypt(challengeCookie);
        expectedChallenge = dec.challenge as string;
    } catch (e) {
        return NextResponse.json({ error: "Invalid challenge cookie" }, { status: 400 });
    }

    const body = await req.json();

    const origin = process.env.NODE_ENV === "production"
        ? "https://admin.aralbruehl.de"
        : "http://localhost:3000";

    let verification;
    try {
        verification = await verifyRegistrationResponse({
            response: body,
            expectedChallenge,
            expectedOrigin: origin,
            expectedRPID: process.env.NODE_ENV === "production" ? "admin.aralbruehl.de" : "localhost",
            requireUserVerification: false,
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (verification.verified && verification.registrationInfo) {
        const { credential, credentialDeviceType, credentialBackedUp } = verification.registrationInfo;
        const { id, publicKey, counter, transports } = credential;

        // Save the device
        await prisma.device.create({
            data: {
                userId: session.userId as string,
                // credentialID and credentialPublicKey need base64url-to-buffer handling.
                credentialID: id,
                credentialPublicKey: Buffer.from(publicKey),
                counter: counter,
                credentialDeviceType,
                credentialBackedUp,
                transports: transports ? transports.join(",") : null,
            }
        });

        // Optionally generate the API Key if it doesn't exist yet
        const existingKey = await prisma.apiKey.findFirst();
        let apikeyStr = null;
        if (!existingKey) {
            const crypto = require("crypto");
            apikeyStr = "sk_" + crypto.randomBytes(32).toString("hex");
            await prisma.apiKey.create({
                data: {
                    key: apikeyStr,
                    name: "Raspberry Pi Terminal",
                }
            });
        }

        const response = NextResponse.json({ verified: true, apikey: apikeyStr });
        // Remove the challenge
        response.cookies.delete("webauthn_challenge");
        return response;
    }

    return NextResponse.json({ error: "Not verified" }, { status: 400 });
}
