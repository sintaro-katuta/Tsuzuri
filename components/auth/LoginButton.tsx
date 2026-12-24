'use client'

import { createClient } from '@/lib/supabase/client'

import { useSearchParams } from 'next/navigation'

export default function LoginButton({ className }: { className?: string }) {
    const searchParams = useSearchParams()
    const next = searchParams.get('next')

    const handleLogin = async () => {
        const supabase = createClient()
        const callback = new URL('/auth/callback', location.origin)
        if (next) callback.searchParams.set('next', next)
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: callback.href,
                queryParams: {
                    prompt: 'select_account',
                },
            },
        })
    }

    return (
        <button className={`btn btn-primary ${className || ''}`} onClick={handleLogin}>
            Googleでログイン
        </button>
    )
}
