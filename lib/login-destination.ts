// Use the site's origin for both the fallback and the requested return path.
export function loginDestination(origin: string, next: string | null): URL {
    const fallback = new URL('/dashboard', origin)
    if (!next?.startsWith('/') || next.startsWith('//') || next.includes('\\') ||
        [...next].some(char => char.charCodeAt(0) < 32)) {
        return fallback
    }
    const destination = new URL(next, fallback)
    return destination.origin === fallback.origin ? destination : fallback
}
