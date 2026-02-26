export default function DashboardIndex() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Übersicht</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* Welcome Card */}
                <div className="glass-panel p-6 col-span-1 md:col-span-2 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/30 transition-colors"></div>
                    <h2 className="text-2xl font-semibold mb-2 relative z-10">Willkommen im Aral Admin Bereich</h2>
                    <p className="text-slate-300 font-light relative z-10 max-w-lg">
                        Wählen Sie ein Werkzeug aus der Seitenleiste. Zur Zeit ist die Anwendung für die Zeiterfassung der Mitarbeiter per Magnetkarte optimiert.
                    </p>
                </div>

                {/* Quick Stats or Modules Card */}
                <div className="glass-panel p-6 flex flex-col justify-center items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                    </div>
                    <h3 className="font-medium text-lg mb-1">Zeiterfassung Aktiv</h3>
                    <p className="text-sm text-slate-400">Verwaltung der Arbeitszeiten</p>
                </div>

            </div>
        </div>
    );
}
