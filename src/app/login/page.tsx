import { loginAction } from "./actions";

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center relative">
            <div className="glass-panel p-8 w-full max-w-md mx-4 animate-fade-in text-center relative z-10">
                <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
                <p className="text-slate-300 mb-8 font-light text-sm">Bitte loggen Sie sich ein, um fortzufahren.</p>

                <form action={loginAction} className="flex flex-col gap-5">
                    <div className="text-left">
                        <label htmlFor="username" className="label">Benutzername</label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            className="input-field"
                            placeholder="z.B. vt"
                            required
                        />
                    </div>

                    <div className="text-left">
                        <label htmlFor="password" className="label">Passwort</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            className="input-field"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button type="submit" className="btn mt-2">
                        Einloggen
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><polyline points="10 17 15 12 10 7" /><line x1="15" x2="3" y1="12" y2="12" /></svg>
                    </button>
                </form>
            </div>
        </div>
    );
}
