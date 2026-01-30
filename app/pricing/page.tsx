"use client";

import { useState } from "react";
import PricingCard from "@/components/PricingCard";
import PricingModal from "@/components/PricingModal";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PricingPage() {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState("");

    const handleUpgrade = (plan: string) => {
        setSelectedPlan(plan);
        setModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            {/* Back to Dashboard */}
            <div className="max-w-7xl mx-auto mb-8">
                <Link
                    href="/dashboard"
                    className="inline-flex items-center text-gray-600 hover:text-indigo-600 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Dashboard
                </Link>
            </div>

            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
                    Simple, transparent pricing
                </h1>
                <p className="text-xl text-gray-600">
                    Choose the plan that fits your outreach needs. Upgrade anytime.
                </p>
            </div>

            <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 items-start">
                {/* Free Plan */}
                <PricingCard
                    name="Free"
                    price="Free"
                    description="For casual networking"
                    features={[
                        "Detect ghosted threads (>3 days)",
                        "View thread previews",
                        "Manual email drafting",
                        "Connect 1 Gmail account"
                    ]}
                    ctaText="Current Plan"
                    disabled={true}
                />

                {/* Pro Plan */}
                <PricingCard
                    name="Pro"
                    price="$9"
                    description="For serious follow-ups"
                    isPopular={true}
                    features={[
                        "Everything in Free",
                        "AI-generated follow-up drafts",
                        "Unlimited thread scanning",
                        "Draft refinement (Rewrite)",
                        "Priority support"
                    ]}
                    ctaText="Start Free Trial"
                    onCtaClick={() => handleUpgrade("Pro")}
                />

                {/* Power Plan */}
                <PricingCard
                    name="Power"
                    price="$19"
                    description="For power networkers"
                    features={[
                        "Everything in Pro",
                        "Custom tone presets (Coming Soon)",
                        "Bulk actions (Coming Soon)",
                        "Early access to new features",
                        "Dedicated account manager"
                    ]}
                    ctaText="Get Access"
                    onCtaClick={() => handleUpgrade("Power")}
                />
            </div>

            <div className="mt-16 text-center">
                <p className="text-gray-500">
                    Questions? Contact us at <a href="#" className="font-medium text-indigo-600">help@followuply.com</a>
                </p>
            </div>

            <PricingModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                planName={selectedPlan}
            />
        </div>
    );
}
