import { prisma } from "@/lib/prisma";
import { createApiKeyAction, deleteApiKeyAction } from "./actions";

export default async function ApiKeysPage() {
    const keys = await prisma.apiKey.findMany({
        orderBy: { createdAt: "desc" }
    });

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">API Keys</h1>
            <p className="text-slate-300 font-light mb-8 max-w-2xl">
                API Keys werden benötigt, um externen Geräten (wie dem Raspberry Pi) Zugriff auf das System zu gewähren.
            </p>

            <div className="glass-panel p-6 max-w-4xl">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400"><path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" /><path d="m21 2-9.6 9.6" /><circle cx="7.5" cy="15.5" r="5.5" /></svg>
                    Gültige Keys
                </h2>

                <div className="space-y-4 mb-8">
                    {keys.length === 0 ? (
                        <p className="text-slate-500 font-light text-sm italic">Es wurden noch keine API Keys erstellt.</p>
                    ) : (
                        keys.map(k => (
                            <div key={k.id} className="bg-black/20 border border-white/10 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h3 className="font-medium text-lg text-white mb-1">{k.name}</h3>
                                    <code className="bg-black/50 px-2 py-1 rounded text-green-400 font-mono text-sm break-all">{k.key}</code>
                                    <div className="text-xs text-slate-400 mt-2">
                                        Erstellt: {k.createdAt.toLocaleDateString('de-DE')} • {k.lastUsed ? `Letzte Aktivität: ${k.lastUsed.toLocaleString('de-DE')}` : 'Nie benutzt'}
                                    </div>
                                </div>

                                <form action={deleteApiKeyAction}>
                                    <input type="hidden" name="id" value={k.id} />
                                    <button type="submit" className="text-red-400 hover:text-red-300 hover:bg-red-500/10 px-3 py-2 rounded-lg transition-colors text-sm font-medium border border-red-500/20">
                                        Löschen
                                    </button>
                                </form>
                            </div>
                        ))
                    )}
                </div>

                <div className="border-t border-white/10 pt-6">
                    <h3 className="text-sm font-medium text-slate-300 mb-3 block">Neuen API Key generieren</h3>
                    <form action={createApiKeyAction} className="flex gap-3 max-w-md">
                        <input
                            type="text"
                            name="name"
                            placeholder="Bezeichnung (z.B. Terminal Haupteingang)"
                            required
                            className="input-field py-2"
                        />
                        <button type="submit" className="btn py-2 w-auto whitespace-nowrap">Erstellen</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
