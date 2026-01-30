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
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">FollowUply Dashboard</h1>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                                Private Beta
                            </span>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                                Paid Access
                            </span>
                        </div>
                    </div>

                    <div className="text-sm text-gray-500 text-right">
                        <p>Logged in as</p>
                        <span className="font-mono text-gray-900 font-medium">{user.email}</span>
                    </div>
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
