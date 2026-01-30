"use client";

import { X } from "lucide-react";

interface AccessModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AccessModal({ isOpen, onClose }: AccessModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden p-8 text-center animate-in zoom-in-95 duration-200 border border-gray-100">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="mx-auto w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                    <span className="text-2xl" role="img" aria-label="lock">🔒</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                    FollowUply is Invite-Only
                </h3>

                <p className="text-gray-600 mb-8 leading-relaxed">
                    We onboard users manually to ensure reliability and privacy. <br />
                    To request access, please contact us.
                </p>

                <a
                    href="mailto:ahmad.tarek2005@gmail.com?subject=FollowUply%20%E2%80%93%20Access%20Request&body=Hi%2C%0D%0A%0D%0AI%E2%80%99d%20like%20to%20request%20access%20to%20FollowUply.%0D%0A%0D%0AMy%20email%3A%0D%0AMy%20use%20case%3A%0D%0A%0D%0AThanks%21"
                    className="block w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
                >
                    Request Access
                </a>

                <p className="mt-4 text-xs text-gray-400">
                    Already have an invite? <button onClick={onClose} className="text-indigo-600 hover:underline">Log in here</button>
                </p>
            </div>
        </div>
    );
}
