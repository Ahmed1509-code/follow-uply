'use client';

import { useState } from 'react';

interface Props {
    threadId: string;
    recipient: string;
    subject: string;
    snippet: string;
    daysAgo: number;
}

export default function GenerateFollowUp({ threadId, recipient, subject, snippet, daysAgo }: Props) {
    const [loading, setLoading] = useState(false);
    const [draft, setDraft] = useState<string | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    const handleGenerate = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ recipient, subject, snippet, daysAgo }),
            });

            const data = await res.json();
            if (data.error) throw new Error(data.error);

            setDraft(data.draft);
            setIsOpen(true);
        } catch (e) {
            alert("Error generating draft. Check console.");
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (draft) {
            navigator.clipboard.writeText(draft);
            alert("Copied to clipboard!");
        }
    };

    return (
        <>
            <button
                onClick={handleGenerate}
                disabled={loading}
                className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
                {loading ? "Generating..." : "Generate Follow-Up"}
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-semibold text-gray-900">Draft Follow-Up</h3>
                            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
                                ✕
                            </button>
                        </div>

                        <div className="p-6">
                            <textarea
                                className="w-full h-48 p-4 border rounded-md text-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50 text-sm leading-relaxed"
                                value={draft || ''}
                                readOnly
                            />

                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md text-sm font-medium"
                                >
                                    Close
                                </button>
                                <button
                                    onClick={copyToClipboard}
                                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium shadow-sm flex items-center gap-2"
                                >
                                    <span>Copy Text</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
