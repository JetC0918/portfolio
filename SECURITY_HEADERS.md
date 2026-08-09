# Security headers and hosting

`public/_headers` is the source-of-truth policy for Cloudflare Pages and other
hosts that support the `_headers` convention. Vite copies it to `dist/_headers`.
GitHub Pages does not interpret this file, so put the site behind a
response-header-capable CDN or reverse proxy when publishing there.

The policy is intentionally same-origin: it blocks framing, plugins,
cross-origin form posts, and unexpected script/connect sources. The current
CSS build needs `style-src 'unsafe-inline'`; do not add inline scripts or
third-party script sources without a CSP review.

## Netlify

Create `netlify.toml` and keep the values aligned with `public/_headers`:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "DENY"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=(), payment=()"
    Content-Security-Policy = "default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'"
```

## Vercel

Create `vercel.json` with the same policy:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=(), payment=()" },
        { "key": "Content-Security-Policy", "value": "default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'" }
      ]
    }
  ]
}
```

Do not rely on an HTML meta tag as a substitute for response headers. The
static fallback is an external same-origin asset so `script-src 'self'` remains
valid on hosts that enforce this policy.
