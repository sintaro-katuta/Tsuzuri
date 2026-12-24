// Seed only the disposable Supabase instance on the GitHub-hosted runner.
import { randomBytes, randomUUID } from 'node:crypto'
import { appendFileSync, readFileSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'

const local = JSON.parse(readFileSync(0, 'utf8'))
const key = local.PUBLISHABLE_KEY || local.ANON_KEY
if (process.env.GITHUB_ACTIONS !== 'true' || !process.env.GITHUB_ENV ||
    local.API_URL !== 'http://127.0.0.1:54321' || !key || /[\r\n]/.test(key)) {
    throw new Error('Expected a local Supabase instance on the CI runner.')
}

const email = `ci-${randomUUID()}@example.com`
const password = randomBytes(32).toString('hex')
for (const value of [key, email, password]) console.log(`::add-mask::${value}`)
const client = createClient(local.API_URL, key, {
    auth: { autoRefreshToken: false, persistSession: false },
    global: { fetch: (url, init) => fetch(url, { ...init, redirect: 'error' }) },
})
const { data, error } = await client.auth.signUp({ email, password })
if (error || !data.session) {
    throw new Error(`Local test account setup failed (${error?.code ?? 'no session'}).`)
}

appendFileSync(process.env.GITHUB_ENV, [
    `NEXT_PUBLIC_SUPABASE_URL=${local.API_URL}`,
    `NEXT_PUBLIC_SUPABASE_ANON_KEY=${key}`,
    `TEST_USER_EMAIL=${email}`,
    `TEST_USER_PASSWORD=${password}`,
    '',
].join('\n'))
