"use client";

import { useState } from "react";
import { generateLetter } from "@/app/actions/cover-letter";
import ReactMarkdown from "react-markdown";
import { Loader2, Send, Copy, FileText, Check } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function LetterGenerator() {
    const [resume, setResume] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [generatedText, setGeneratedText] = useState("");
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleGenerate = async () => {
        if (!resume || !jobDescription) return;
        setLoading(true);
        setGeneratedText("");

        const result = await generateLetter(resume, jobDescription);

        if (result.success && result.data) {
            setGeneratedText(result.data.generatedText);
        } else {
            alert(result.error || "Something went wrong");
        }
        setLoading(false);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex h-[calc(100vh-2rem)] gap-6 p-6">
            {/* Left: Input Form */}
            <div className="flex-1 flex flex-col gap-6 bg-[#0f172a]/30 backdrop-blur-md rounded-2xl border border-slate-800 p-6">
                <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-5 h-5 text-blue-400" />
                    <h2 className="text-xl font-semibold">Inputs</h2>
                </div>

                <div className="flex-1 flex flex-col gap-4">
                    <div className="flex-1 flex flex-col">
                        <label className="text-sm font-medium text-slate-400 mb-2">Your Resume</label>
                        <textarea
                            className="flex-1 w-full p-4 bg-slate-900/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all placeholder:text-slate-600"
                            placeholder="Paste your resume content here..."
                            value={resume}
                            onChange={(e) => setResume(e.target.value)}
                        />
                    </div>

                    <div className="flex-1 flex flex-col">
                        <label className="text-sm font-medium text-slate-400 mb-2">Job Description</label>
                        <textarea
                            className="flex-1 w-full p-4 bg-slate-900/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all placeholder:text-slate-600"
                            placeholder="Paste the job description here..."
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                        />
                    </div>
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={loading || !resume || !jobDescription}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20"
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Generating...
                        </>
                    ) : (
                        <>
                            <Send className="w-5 h-5" />
                            Generate Cover Letter
                        </>
                    )}
                </button>
            </div>

            {/* Right: Output Area */}
            <div className="flex-1 flex flex-col bg-[#0f172a]/30 backdrop-blur-md rounded-2xl border border-slate-800 overflow-hidden relative">
                <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                        <span className="ml-2 text-sm font-medium text-slate-400">Generated Cover Letter</span>
                    </div>
                    {generatedText && (
                        <button
                            onClick={handleCopy}
                            className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white"
                            title="Copy to clipboard"
                        >
                            {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                        </button>
                    )}
                </div>

                <div className="flex-1 overflow-y-auto p-8 prose prose-invert max-w-none">
                    {generatedText ? (
                        <ReactMarkdown>{generatedText}</ReactMarkdown>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-slate-900/50 flex items-center justify-center">
                                <FileText className="w-8 h-8 opacity-20" />
                            </div>
                            <p className="text-center max-w-[200px]"> Fill in the details on the left to generate your letter.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
