import { Check, Loader2 } from "lucide-react";

interface PricingCardProps {
    name: string;
    price: string;
    description: string;
    features: string[];
    ctaText: string;
    isPopular?: boolean;
    onCtaClick?: () => void;
    disabled?: boolean;
}

export default function PricingCard({
    name,
    price,
    description,
    features,
    ctaText,
    isPopular = false,
    onCtaClick,
    disabled = false,
}: PricingCardProps) {
    return (
        <div
            className={`relative rounded-2xl p-8 bg-white border ${isPopular
                    ? "border-indigo-600 shadow-xl scale-105 z-10"
                    : "border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                } flex flex-col`}
        >
            {isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                </div>
            )}

            <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
                <p className="text-gray-500 text-sm mt-1">{description}</p>
            </div>

            <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">{price}</span>
                {price !== "Free" && <span className="text-gray-500">/mo</span>}
            </div>

            <ul className="space-y-4 mb-8 flex-1">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-indigo-600 shrink-0" />
                        <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                ))}
            </ul>

            <button
                onClick={onCtaClick}
                disabled={disabled}
                className={`w-full py-2.5 px-4 rounded-lg font-medium transition-all ${disabled
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : isPopular
                            ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
                            : "bg-white text-indigo-600 border border-indigo-600 hover:bg-indigo-50"
                    }`}
            >
                {ctaText}
            </button>
        </div>
    );
}
