import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { loginDestination } from '@/lib/login-destination'

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')

    if (code) {
        const supabase = await createClient()
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        if (!error) {
            return NextResponse.redirect(loginDestination(origin, searchParams.get('next')))
        }
    }

    // return the user to an error page with instructions
    return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}
