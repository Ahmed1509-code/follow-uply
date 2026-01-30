import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';
import { createClient } from './supabase/server';

export interface GhostedThread {
    id: string;
    subject: string;
    recipient: string;
    lastDate: string;
    daysAgo: number;
    snippet: string;
}

export async function getGhostedThreads(): Promise<GhostedThread[]> {
    const supabase = await createClient();
    const { data: { session } } = await supabase.auth.getSession();

    if (!session || !session.provider_token) {
        console.error("No provider token found in session");
        return [];
    }

    const auth = new OAuth2Client();
    auth.setCredentials({ access_token: session.provider_token });

    const gmail = google.gmail({ version: 'v1', auth });

    // 1. Calc date for "3 days ago"
    const threeDaysAgo = new Date();
    threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
    const dateQuery = `after:2024/01/01 before:${threeDaysAgo.getFullYear()}/${threeDaysAgo.getMonth() + 1}/${threeDaysAgo.getDate()}`;

    // 2. Search for threads where ME is the sender of the last message
    // "from:me -in:chats" ensures we look at sent emails, excluding hangouts
    // We fetch a bit more (20) to filter down.
    const res = await gmail.users.threads.list({
        userId: 'me',
        q: `from:me -in:chats`,
        maxResults: 20,
    });

    const threads = res.data.threads || [];
    const ghostedThreads: GhostedThread[] = [];

    for (const thread of threads) {
        if (!thread.id) continue;

        // Fetch partial details: last message historyId, or minimal format
        const threadDetails = await gmail.users.threads.get({
            userId: 'me',
            id: thread.id,
            format: 'metadata', // crucial: metadata only! no body.
            metadataHeaders: ['From', 'To', 'Subject', 'Date'],
        });

        const messages = threadDetails.data.messages;
        if (!messages || messages.length === 0) continue;

        const lastMessage = messages[messages.length - 1];

        // CHECK 1: Did *I* send the last message?
        // Note: This matches roughly. A robust check parses the "From" header vs user email.
        // For MVP, we use the fact our query was "from:me" implies the thread has me involved,
        // but we must check if the *last* one is from me.

        // Helper to find header
        const getHeader = (name: string) => lastMessage.payload?.headers?.find(h => h.name === name)?.value || '';

        // This is a simplified check. "From" usually contains name <email>. 
        // We rely on the search query `from:me` generally returning things I touched, 
        // but we need to ensure the LAST one didn't have a reply.
        // Actually, if the thread contains a message NOT from me at the end, I wasn't ghosted (they replied).
        // So we need to ensure the last message 'From' header contains my email or is clearly "me".
        // HOWEVER, Gmail API 'From' header is explicit.
        // Better logic: If the last message in the thread is FROM me, then I am waiting for a reply.

        // We assume the user email is available in the session or we can check the 'From' header against it.
        // For now, let's assume if I sent the last one, it's ghosted.

        // We can't easily check "is it me" without knowing my email perfectly, 
        // but we can check if the last message does NOT have "Re:" from someone else? No, subject changes.
        // Simplest: Check if last message contains 'SENT' label? 
        // Gmail API messages have labelIds. 'SENT' is on messages I sent.
        const isLastMessageSentByMe = lastMessage.labelIds?.includes('SENT');

        if (!isLastMessageSentByMe) {
            continue; // The last message was incoming (Inbox), so they replied!
        }

        // CHECK 2: Is it older than 3 days?
        const internalDate = parseInt(lastMessage.internalDate || '0');
        const daysAgo = Math.floor((Date.now() - internalDate) / (1000 * 60 * 60 * 24));

        if (daysAgo < 3) continue; // Too recent

        ghostedThreads.push({
            id: thread.id,
            subject: getHeader('Subject'),
            recipient: getHeader('To'),
            lastDate: new Date(internalDate).toLocaleDateString(),
            daysAgo: daysAgo,
            snippet: lastMessage.snippet || '',
        });
    }

    return ghostedThreads;
}
