import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { FileText, LayoutDashboard, PlusCircle, History, ChevronRight } from "lucide-react";
import { getLetters } from "@/app/actions/cover-letter";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const letters = await getLetters();

    return (
        <div className="flex h-screen bg-[#020617] text-slate-200">
            {/* Sidebar */}
            <aside className="w-72 border-r border-slate-800 bg-[#0f172a]/20 backdrop-blur-3xl flex flex-col overflow-hidden">
                <div className="p-6">
                    <Link href="/dashboard" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20">
                            <FileText className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                            CoverLetterGen
                        </span>
                    </Link>
                </div>

                <div className="px-4 mb-6">
                    <Link
                        href="/dashboard"
                        className="flex items-center gap-3 px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg shadow-blue-600/20 font-medium"
                    >
                        <PlusCircle className="w-5 h-5" />
                        New Cover Letter
                    </Link>
                </div>

                <div className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
                    <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                        <History className="w-3 h-3" />
                        Recent Letters
                    </div>

                    {letters.length === 0 ? (
                        <div className="px-4 py-8 text-center">
                            <p className="text-sm text-slate-600 italic">No letters yet</p>
                        </div>
                    ) : (
                        letters.map((letter) => (
                            <Link
                                key={letter.id}
                                href={`/dashboard/letter/${letter.id}`}
                                className="group flex flex-col gap-1 px-4 py-3 hover:bg-slate-800/50 rounded-xl transition-all border border-transparent hover:border-slate-700/50"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-slate-300 group-hover:text-white truncate">
                                        {letter.jobDescription.substring(0, 20)}...
                                    </span>
                                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 transition-colors" />
                                </div>
                                <span className="text-[10px] text-slate-500">
                                    {new Date(letter.createdAt).toLocaleDateString()}
                                </span>
                            </Link>
                        ))
                    )}
                </div>


            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden relative flex flex-col">
                {/* Header with User Profile */}
                <header className="flex justify-end items-center px-8 py-4 z-20">
                    <div className="flex items-center gap-4 bg-slate-900/40 backdrop-blur-md border border-slate-800 px-4 py-2 rounded-2xl shadow-xl">
                        <div className="flex flex-col items-end mr-1">
                            <span className="text-xs font-semibold text-slate-200">My Account</span>
                            <span className="text-[10px] text-slate-500 uppercase tracking-tight">Premium Member</span>
                        </div>
                        <UserButton afterSignOutUrl="/" />
                    </div>
                </header>

                {/* Subtle background glow */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[128px] -z-10" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[128px] -z-10" />

                <div className="flex-1 overflow-hidden">
                    {children}
                </div>
            </main>
        </div>
    );
}
