import Link from "next/link";
import { LayoutDashboard, Clock, Key, Settings, LogOut } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen w-full overflow-hidden">
            {/* Sidebar Navigation */}
            <aside className="w-64 glass-panel border-r border-y-0 border-l-0 rounded-none h-full flex flex-col p-4 animate-slide-in-left z-20">
                <div className="flex items-center gap-3 px-2 py-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center shadow-lg">
                        <Settings className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h2 className="font-bold text-lg tracking-wide">Aral Admin</h2>
                        <p className="text-xs text-slate-400">Interner Bereich</p>
                    </div>
                </div>

                <nav className="flex-1 space-y-2">
                    <Link href="/dashboard" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/10 transition-colors">
                        <LayoutDashboard className="w-5 h-5 text-primary" />
                        <span className="font-medium text-sm">Übersicht</span>
                    </Link>

                    <div className="mt-6 mb-2">
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3">Tools</p>
                    </div>

                    <Link href="/dashboard/zeiterfassung" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/10 transition-colors">
                        <Clock className="w-5 h-5 text-green-400" />
                        <span className="font-medium text-sm">Zeiterfassung</span>
                    </Link>

                    <Link href="/dashboard/apikeys" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/10 transition-colors">
                        <Key className="w-5 h-5 text-amber-400" />
                        <span className="font-medium text-sm">API Keys</span>
                    </Link>
                </nav>

                <div className="mt-auto pt-4 border-t border-white/10">
                    <Link href="/api/auth/logout" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-red-500/20 text-slate-300 hover:text-red-400 transition-colors">
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium text-sm">Abmelden</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 h-full overflow-y-auto p-8 relative z-10 w-full animate-fade-in relative scroll-smooth">
                <div className="max-w-6xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
