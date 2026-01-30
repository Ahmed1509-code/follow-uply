'use client'

import { createClient } from '@/lib/supabase/client'

interface LoginButtonProps {
    className?: string;
    children?: React.ReactNode;
}

export default function LoginButton({ className, children }: LoginButtonProps) {
    const handleLogin = async () => {
        const supabase = createClient()

        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${location.origin}/auth/callback`,
                scopes: 'https://www.googleapis.com/auth/gmail.readonly',
                queryParams: {
                    access_type: 'offline',
                    prompt: 'consent',
                },
            },
        })
    }

    return (
        <button
            onClick={handleLogin}
            className={className || "px-8 py-3 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors shadow-lg"}
        >
            {children || "Login with Google"}
        </button>
    )
}
