# Penflow AI Word — Standalone Live Web App (`/app/`)

This directory is 100% self-contained (zero relative `../` asset references) so it can be deployed directly onto its own dedicated domain (for example, `https://app.techzoneit.top/`).

## Features
- Real Penflow Cloud Google OAuth 2.0 (PKCE) Sign-In + Web Studio API Key Sign-In
- Browser `localStorage` session & encrypted API key persistence
- Live multi-provider AI generation (Google Gemini, OpenAI, Claude, DeepSeek, Groq, OpenRouter, Mistral, Together) via user API keys
- All 56+ master document templates loadable via `?template=<id>` (e.g. `?preview=1&template=question-paper`)
- Clear Windows Desktop App prompt when clicking AI Studio Browser Bridge

## Hosting Checklist (Custom Domain)
1. Upload the contents of `website/app/` to your web host (Cloudflare Pages, Netlify, Vercel, Nginx, etc.).
2. Ensure `.wasm` files are served with `Content-Type: application/wasm` (included in `_headers`).
3. Add your live app URL (e.g., `https://app.yourdomain.com/`) to **Supabase Dashboard -> Authentication -> URL Configuration -> Redirect URLs** for Google Sign-In.
4. Update `meta.liveAppUrl` in `website/js/data.js` to point the marketing website to your live app domain.
