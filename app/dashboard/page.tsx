import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { getGhostedThreads } from '@/lib/gmail'
import GenerateFollowUp from '@/components/GenerateFollowUp'

export default async function Dashboard() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/')
    }

    // Fetch threads (Server-Side)
    const threads = await getGhostedThreads().catch(e => {
        console.error("Gmail Error:", e);
        return [];
    });

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <header className="max-w-5xl mx-auto mb-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">FollowUply Dashboard</h1>
                    <div className="text-sm text-gray-500">
                        User: <span className="font-mono text-indigo-600 font-semibold">{user.email}</span>
                    </div>
                </div>

                {/* Pricing Banner */}
                <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 flex items-center justify-between">
                    <div>
                        <p className="text-indigo-900 font-medium">Unlock the full power of FollowUply</p>
                        <p className="text-indigo-700 text-sm">Get AI-generated drafts, unlimited thread scanning, and more.</p>
                    </div>
                    <a
                        href="/pricing"
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-md transition-colors whitespace-nowrap"
                    >
                        Upgrade to Pro
                    </a>
                </div>
            </header>

            <main className="max-w-5xl mx-auto">
                {threads.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-12 text-center">
                        <h2 className="text-xl font-medium text-gray-900 mb-4">You are all caught up!</h2>
                        <p className="text-gray-500">No ghosted threads found from the last few days.</p>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {threads.map(thread => (
                            <div key={thread.id} className="bg-white rounded-lg shadow p-6 border-l-4 border-indigo-500 flex justify-between items-center hover:shadow-md transition-shadow">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <h3 className="font-semibold text-gray-900">{thread.recipient}</h3>
                                        <span className="px-2 py-0.5 rounded text-xs bg-red-100 text-red-700 font-medium">Last: {thread.daysAgo} days ago</span>
                                    </div>
                                    <p className="font-medium text-gray-800">{thread.subject}</p>
                                    <p className="text-sm text-gray-500 truncate max-w-xl">{thread.snippet}</p>
                                </div>
                                <GenerateFollowUp
                                    threadId={thread.id}
                                    recipient={thread.recipient}
                                    subject={thread.subject}
                                    snippet={thread.snippet}
                                    daysAgo={thread.daysAgo}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
