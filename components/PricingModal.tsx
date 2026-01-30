"use client";

import { X } from "lucide-react";

interface PricingModalProps {
    isOpen: boolean;
    onClose: () => void;
    planName?: string;
}

export default function PricingModal({ isOpen, onClose, planName = "Pro" }: PricingModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden p-8 text-center animate-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="mx-auto w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl">🚀</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {planName} Early Access
                </h3>

                <p className="text-gray-600 mb-6">
                    Payments are coming soon! We are currently in closed beta. Join the waitlist to be notified when spots open up.
                </p>

                <button
                    onClick={onClose}
                    className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors"
                >
                    Got it, thanks!
                </button>
            </div>
        </div>
    );
}
