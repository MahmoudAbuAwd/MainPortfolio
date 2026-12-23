import { NextResponse } from "next/server"

/*
 * Spotify "now playing" (adapted from st4nz/portfolio, MIT).
 * Needs SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and SPOTIFY_REFRESH_TOKEN.
 * Without them it answers 204 and the hero simply hides the card.
 */
const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token"
const NOW_PLAYING_ENDPOINT = "https://api.spotify.com/v1/me/player/currently-playing"
const RECENTLY_PLAYED_ENDPOINT = "https://api.spotify.com/v1/me/player/recently-played?limit=1"

export const dynamic = "force-dynamic"

type Track = {
  name: string
  artists: { name: string }[]
  album: { images: { url: string }[] }
  external_urls: { spotify: string }
  duration_ms: number
  preview_url: string | null
}

async function getAccessToken(clientId: string, clientSecret: string, refreshToken: string) {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64")
  const res = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Basic ${basic}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
    cache: "no-store",
  })
  const data = (await res.json()) as { access_token?: string }
  return data.access_token
}

const shape = (track: Track, isPlaying: boolean, progressMs: number) => ({
  isPlaying,
  title: track.name,
  artist: track.artists.map((a) => a.name).join(", "),
  albumImageUrl: track.album.images[0]?.url,
  songUrl: track.external_urls.spotify,
  progressMs,
  durationMs: track.duration_ms,
  previewUrl: track.preview_url,
})

export async function GET() {
  const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env
  if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) {
    return new NextResponse(null, { status: 204 })
  }

  const headers = { "Cache-Control": "public, s-maxage=1, stale-while-revalidate=2" }
  try {
    const token = await getAccessToken(SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN)
    if (!token) return NextResponse.json({ isPlaying: false }, { headers })
    const auth = { Authorization: `Bearer ${token}` }

    const now = await fetch(NOW_PLAYING_ENDPOINT, { headers: auth, cache: "no-store" })
    if (now.status === 200) {
      const song = (await now.json()) as { is_playing: boolean; progress_ms: number; item: Track | null }
      if (song.item) return NextResponse.json(shape(song.item, song.is_playing, song.progress_ms), { headers })
    }

    const recent = await fetch(RECENTLY_PLAYED_ENDPOINT, { headers: auth, cache: "no-store" })
    if (recent.status !== 200) return NextResponse.json({ isPlaying: false }, { headers })
    const data = (await recent.json()) as { items: { track: Track }[] }
    const track = data.items[0]?.track
    if (!track) return NextResponse.json({ isPlaying: false }, { headers })
    return NextResponse.json(shape(track, false, track.duration_ms), { headers })
  } catch {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 })
  }
}
