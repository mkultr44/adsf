"use client";

import { useState } from "react";
import { startRegistration } from "@simplewebauthn/browser";
import { useRouter } from "next/navigation";

export default function SetupPasskeyPage() {
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleRegister = async () => {
        setLoading(true);
        setError(null);
        try {
            const resp = await fetch("/api/auth/generate-registration-options");
            if (!resp.ok) throw new Error("Konnte Registration nicht starten.");

            const options = await resp.json();
            const attResp = await startRegistration({ optionsJSON: options });

            const verificationResp = await fetch("/api/auth/verify-registration", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(attResp),
            });

            const verificationResult = await verificationResp.json();

            if (verificationResult.verified) {
                router.push("/dashboard");
            } else {
                setError("Verifizierung fehlgeschlagen: " + verificationResult.error);
            }
        } catch (e: any) {
            setError(e.message || "Es ist ein Fehler aufgetreten.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative">
            <div className="glass-panel p-8 w-full max-w-md mx-4 animate-fade-in text-center relative z-10">
                <h1 className="text-3xl font-bold mb-2">Passkey</h1>
                <p className="text-slate-300 mb-8 font-light text-sm">
                    Erstellen Sie einen Passkey (Fingerabdruck, Face ID o. Ä.), um sich zukünftig sicher und schnell ohne Passwort einzuloggen.
                </p>

                {error && <div className="text-danger mb-4 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20">{error}</div>}

                <button
                    onClick={handleRegister}
                    disabled={loading}
                    className="btn"
                >
                    {loading ? "Wird eingerichtet..." : "Passkey erstellen"}
                    {!loading && (
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                    )}
                </button>
            </div>
        </div>
    );
}
