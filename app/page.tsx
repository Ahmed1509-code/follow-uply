"use client";

import { useState } from "react";
import LoginButton from "@/components/LoginButton";
import AccessModal from "@/components/AccessModal";
import { Mail, Shield, Clock, Zap, CheckCircle2, ArrowRight } from "lucide-react";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              F
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">FollowUply</span>
          </div>
          <div className="flex items-center gap-6">
            <LoginButton className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
              Member Login
            </LoginButton>
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-sm font-semibold bg-gray-900 text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-all shadow-sm hover:shadow-md"
            >
              Request Access
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-16">
        {/* Hero Section */}
        <section className="max-w-4xl mx-auto px-6 text-center mb-24 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 mb-8">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600"></span>
            <span className="text-xs font-semibold text-indigo-700 uppercase tracking-wide">Private Beta Now Open</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-gray-900 mb-8 leading-[1.1]">
            Recover Ghosted Emails <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              Without The Awkwardness
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Automatic detection of unanswered threads. AI-generated polite nudges.
            Recover lost deals without manually chasing your inbox.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="group h-12 px-8 rounded-full bg-indigo-600 text-white font-semibold text-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200 flex items-center gap-2"
            >
              Request Access
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <p className="mt-4 text-sm text-gray-400">Trusted by early users • Privacy-first • Read-only access</p>
        </section>

        {/* Features Grid */}
        <section className="max-w-6xl mx-auto px-6 mb-32">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Clock className="w-6 h-6 text-indigo-600" />,
                title: "Save Hours Weekly",
                desc: "Stop manually checking sent folders. We automatically flag threads that need attention."
              },
              {
                icon: <Zap className="w-6 h-6 text-violet-600" />,
                title: "Human-in-the-Loop AI",
                desc: "We draft the follow-up, you review it. Nothing is sent without your approval."
              },
              {
                icon: <Shield className="w-6 h-6 text-teal-600" />,
                title: "Privacy First",
                desc: "We only scan metadata to find ghosted threads. Your email content stays private."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-indigo-100 transition-colors">
                <div className="bg-white w-12 h-12 rounded-xl border border-gray-100 flex items-center justify-center mb-6 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Social Proof / Benefit */}
        <section className="max-w-5xl mx-auto px-6 mb-32">
          <div className="bg-gray-900 rounded-3xl p-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-20 translate-x-1/3 -translate-y-1/3"></div>

            <div className="relative z-10 text-center sm:text-left sm:flex items-center justify-between gap-12">
              <div className="max-w-lg mb-8 sm:mb-0">
                <h2 className="text-3xl font-bold text-white mb-6">Stop letting revenue slip through the cracks.</h2>
                <ul className="space-y-4">
                  {[
                    "Increase response rates by 40%",
                    "Never forget a crucial follow-up",
                    "Look professional, not desperate"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="shrink-0 bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 max-w-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">JD</div>
                  <div>
                    <p className="text-white font-medium text-sm">John D.</p>
                    <p className="text-gray-400 text-xs">Sales Director</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm italic">
                  "FollowUply recovered 3 stalled deals in my first week. It's like having a dedicated assistant watching my outbox."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to regain control of your inbox?</h2>
          <p className="text-gray-600 mb-8">Join the private beta and start recovering leads today.</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="h-12 px-8 rounded-full bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-all shadow-lg"
          >
            Request Access
          </button>
          <p className="mt-6 text-xs text-gray-400 uppercase tracking-widest">Invite Only • Limited Spots</p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} FollowUply. All rights reserved.</p>
        </div>
      </footer>

      <AccessModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
