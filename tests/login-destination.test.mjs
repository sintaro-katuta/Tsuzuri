import { test } from 'node:test'
import assert from 'node:assert/strict'
import { loginDestination } from '../lib/login-destination.ts'

const origin = 'https://trips.example'

test('the login callback preserves a local trip path, query and fragment', () => {
    const path = '/trips/spring?day=2&view=map#station'
    assert.equal(loginDestination(origin, path).href, origin + path)
})

test('the login callback falls back to the dashboard for non-site paths', () => {
    for (const path of [null, '', 'trips', 'https://other.example/', '//other.example/', '/\\other.example']) {
        assert.equal(loginDestination(origin, path).href, origin + '/dashboard')
    }
})
