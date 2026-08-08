# Security Headers Configuration for Deployment

The checked-in `public/_headers` file is the active Cloudflare Pages policy.
It is copied into `dist/` by Vite and should be preserved by the deployment
adapter. GitHub Pages does not interpret `_headers`; when using GitHub Pages,
put this site behind a reverse proxy/CDN that applies the same policy, or use a
host that supports response headers.

The policy intentionally blocks framing, plugin content, cross-origin form
posts, and unexpected script/connect sources. `style-src 'unsafe-inline'` is
kept for the current static styling strategy; do not add inline scripts or
third-party script sources without reviewing the CSP.

# For Netlify: Add this to netlify.toml in project root
# [[headers]]
#   for = "/*"
#   [headers.values]
#     X-Frame-Options = "DENY"
#     X-Content-Type-Options = "nosniff"
#     Referrer-Policy = "strict-origin-when-cross-origin"
#     Permissions-Policy = "camera=(), microphone=(), geolocation=()"

# For Vercel: Add this to vercel.json in project root
# {
#   "headers": [
#     {
#       "source": "/(.*)",
#       "headers": [
#         { "key": "X-Frame-Options", "value": "DENY" },
#         { "key": "X-Content-Type-Options", "value": "nosniff" },
#         { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
#         { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
#       ]
#     }
#   ]
# }

# For Cloudflare Pages, the checked-in `public/_headers` file is the source of truth:
#
# /*
#   X-Content-Type-Options: nosniff
#   X-Frame-Options: DENY
#   Referrer-Policy: strict-origin-when-cross-origin
#   Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
#   Content-Security-Policy: default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'
#
# Do not rely on HTML meta tags as a substitute for response headers.
