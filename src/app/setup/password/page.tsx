import { setPasswordAction } from "./actions";

export default function SetupPasswordPage() {
    return (
        <div className="min-h-screen flex items-center justify-center relative">
            <div className="glass-panel p-8 w-full max-w-md mx-4 animate-fade-in text-center relative z-10">
                <h1 className="text-3xl font-bold mb-2">Sicherheit</h1>
                <p className="text-slate-300 mb-8 font-light text-sm">
                    Bitte ändern Sie Ihr initiales Passwort, um fortzufahren.
                </p>

                <form action={setPasswordAction} className="flex flex-col gap-5">
                    <div className="text-left">
                        <label htmlFor="password" className="label">Neues Passwort</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            className="input-field"
                            placeholder="••••••••"
                            required
                            minLength={8}
                        />
                    </div>

                    <button type="submit" className="btn mt-4">Passwort speichern</button>
                </form>
            </div>
        </div>
    );
}
