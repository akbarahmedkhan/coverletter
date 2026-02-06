import Link from "next/link";
import { FileText, Zap, Shield, Sparkles, ArrowRight } from "lucide-react";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function LandingPage() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#020617]">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-4000" />

      {/* Header */}
      <header className="relative z-10 container mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight">CoverLetterGen</span>
        </div>

        <div className="flex items-center gap-4">
          <SignInButton mode="modal">
            <button className="px-6 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Sign In
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="px-6 py-2.5 text-sm font-medium bg-white text-black hover:bg-slate-200 rounded-full transition-all shadow-xl">
              Get Started
            </button>
          </SignUpButton>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-6 pt-20 pb-32 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-sm font-medium text-blue-300">Powered by Next-Gen AI</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500 leading-tight">
          Generate <span className="text-blue-500">Viral</span> Cover <br className="hidden md:block" /> Letters in Seconds
        </h1>

        <p className="max-w-2xl mx-auto text-xl text-slate-400 mb-12 leading-relaxed">
          Stop spending hours writing cover letters. Our AI career coach scans your resume and job description to create unique, high-converting cover letters that land interviews.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <SignUpButton mode="modal">
            <button className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-lg transition-all shadow-2xl shadow-blue-500/20 flex items-center justify-center gap-2 group">
              Start Generating for Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </SignUpButton>
          <Link href="#features" className="w-full sm:w-auto px-10 py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-lg border border-slate-800 transition-all">
            See Examples
          </Link>
        </div>

        {/* Feature Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 text-left">
          <div className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 backdrop-blur-sm">
            <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-4">Blazing Fast</h3>
            <p className="text-slate-400 leading-relaxed">Generate a customized cover letter in under 5 seconds. Perfect for mass applications with quality.</p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 backdrop-blur-sm">
            <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold mb-4">ATS Optimized</h3>
            <p className="text-slate-400 leading-relaxed">Our AI ensures your letter includes relevant keywords that help you bypass HR filtering systems.</p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 backdrop-blur-sm">
            <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-xl font-bold mb-4">Unique Voice</h3>
            <p className="text-slate-400 leading-relaxed">Every letter is generated from scratch based on YOUR profile and the SPECIFIC job. No generic templates.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 bg-[#020617] py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <FileText className="w-5 h-5" />
            <span className="font-bold">CoverLetterGen</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 CoverLetterGen AI. All rights reserved.</p>
          <div className="flex gap-6 text-slate-500 text-sm">
            <Link href="#" className="hover:text-white">Privacy</Link>
            <Link href="#" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
