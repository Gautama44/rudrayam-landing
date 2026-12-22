# Production security headers

Vercel applies the headers in `vercel.json` to every landing route.

The Content Security Policy uses exact origins and an exact SHA-256 hash for
the static JSON-LD block. It does not allow `unsafe-eval` or wildcard sources.

`style-src 'unsafe-inline'` is currently required because the React landing
components set bounded inline CSS custom properties for card colors and
animation delays. Removing it requires moving those dynamic style attributes
to an allowlisted class system first.

`connect-src` permits only the same origin and the production
`asia-south1` Cloud Functions origin. Additions must correspond to a reviewed
production integration and must not use a wildcard.
