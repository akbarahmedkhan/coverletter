import { getLetterById } from "@/app/actions/cover-letter";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { FileText, Calendar, Briefcase, User } from "lucide-react";

export default async function LetterDetailsPage({
    params,
}: {
    params: { id: string };
}) {
    const { id } = await params;
    const letter = await getLetterById(id);

    if (!letter) {
        notFound();
    }

    return (
        <div className="h-full overflow-y-auto p-12 custom-scrollbar">
            <div className="max-w-4xl mx-auto space-y-12">
                {/* Header */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 text-blue-400 text-sm font-medium tracking-wider uppercase">
                        <Calendar className="w-4 h-4" />
                        Generated on {new Date(letter.createdAt).toLocaleDateString()}
                    </div>
                    <h1 className="text-4xl font-bold text-white">Cover Letter Details</h1>
                </div>

                {/* Inputs Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-4 text-slate-300">
                            <Briefcase className="w-5 h-5 text-purple-400" />
                            <h3 className="font-semibold">Job Description</h3>
                        </div>
                        <p className="text-sm text-slate-400 line-clamp-6 leading-relaxed">
                            {letter.jobDescription}
                        </p>
                    </div>
                    <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-4 text-slate-300">
                            <User className="w-5 h-5 text-green-400" />
                            <h3 className="font-semibold">Your Resume</h3>
                        </div>
                        <p className="text-sm text-slate-400 line-clamp-6 leading-relaxed">
                            {letter.resumeText}
                        </p>
                    </div>
                </div>

                {/* The Result */}
                <div className="bg-[#0f172a]/30 border border-slate-800 rounded-[2rem] overflow-hidden shadow-2xl">
                    <div className="px-8 py-6 border-b border-slate-800 bg-slate-900/20 flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center">
                            <FileText className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">The Cover Letter</h2>
                            <p className="text-xs text-slate-500 uppercase tracking-widest font-medium">Final Generated Result</p>
                        </div>
                    </div>
                    <div className="p-12 prose prose-invert max-w-none">
                        <ReactMarkdown>{letter.generatedText}</ReactMarkdown>
                    </div>
                </div>
            </div>
        </div>
    );
}
