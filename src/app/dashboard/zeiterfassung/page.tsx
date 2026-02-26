import { prisma } from "@/lib/prisma";
import { addEmployeeAction, deleteEmployeeAction, updateEmployeeCardAction } from "./actions";

// Time formatting helper
const formatTime = (d: Date) => d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
const formatDate = (d: Date) => d.toLocaleDateString('de-DE');

export default async function ZeiterfassungPage() {
    const employees = await prisma.employee.findMany({
        orderBy: { createdAt: "asc" }
    });

    const recentLogs = await prisma.timeLog.findMany({
        take: 50,
        orderBy: { timestamp: "desc" },
        include: { employee: true }
    });

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Zeiterfassung</h1>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                {/* Left Column: Logs */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="glass-panel p-6">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                            Letzte Protokolle
                        </h2>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="py-3 px-2 text-sm font-medium text-slate-400">Mitarbeiter</th>
                                        <th className="py-3 px-2 text-sm font-medium text-slate-400">Datum</th>
                                        <th className="py-3 px-2 text-sm font-medium text-slate-400">Zeit</th>
                                        <th className="py-3 px-2 text-sm font-medium text-slate-400 text-right">Ereignis</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentLogs.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="py-8 text-center text-slate-500 font-light">Keine Protokolle vorhanden.</td>
                                        </tr>
                                    ) : (
                                        recentLogs.map((log) => (
                                            <tr key={log.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                                <td className="py-3 px-2 font-medium">{log.employee.name}</td>
                                                <td className="py-3 px-2 text-slate-300">{formatDate(new Date(log.timestamp))}</td>
                                                <td className="py-3 px-2 text-slate-300">{formatTime(new Date(log.timestamp))}</td>
                                                <td className="py-3 px-2 text-right">
                                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${log.type === 'start' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'
                                                        }`}>
                                                        {log.type === 'start' ? 'Kommen' : 'Gehen'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right Column: Employee Mgmt */}
                <div className="space-y-6">
                    <div className="glass-panel p-6">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                            Mitarbeiter
                        </h2>

                        {/* List Employees */}
                        <div className="space-y-3 mb-6 max-h-64 overflow-y-auto pr-2">
                            {employees.length === 0 ? (
                                <p className="text-sm text-slate-500 font-light text-center py-4">Keine Mitarbeiter angelegt.</p>
                            ) : (
                                employees.map(emp => (
                                    <div key={emp.id} className="p-3 bg-white/5 border border-white/10 rounded-lg group">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="font-medium">{emp.name}</span>
                                            <form action={deleteEmployeeAction}>
                                                <input type="hidden" name="employeeId" value={emp.id} />
                                                <button type="submit" className="text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                                                </button>
                                            </form>
                                        </div>

                                        <form action={updateEmployeeCardAction} className="flex gap-2">
                                            <input type="hidden" name="employeeId" value={emp.id} />
                                            <input
                                                type="text"
                                                name="cardId"
                                                defaultValue={emp.cardId || ""}
                                                placeholder="Karten-ID (Scannen)"
                                                className="input-field py-1 px-2 text-xs bg-black/30 w-full"
                                            />
                                            <button type="submit" className="btn py-1 px-3 text-xs w-auto">Fixieren</button>
                                        </form>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Add Employee Form */}
                        <div className="pt-4 border-t border-white/10 border-dashed">
                            <h3 className="text-sm font-medium mb-3 text-slate-300">Neuen Mitarbeiter anlegen</h3>
                            <form action={addEmployeeAction} className="flex flex-col gap-3">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Name"
                                    className="input-field py-2 text-sm"
                                    required
                                />
                                <input
                                    type="text"
                                    name="cardId"
                                    placeholder="Karten-ID (Optional)"
                                    className="input-field py-2 text-sm"
                                />
                                <button type="submit" className="btn py-2 text-sm">Hinzufügen</button>
                            </form>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
