# Dodo Payments — setup required (not live-ready)

Use Dodo Checkout Sessions via official SDK/server integration. Configure `DODO_API_KEY`, `DODO_PRODUCT_ID`, `DODO_ENVIRONMENT=test_mode` and `SITE_URL` as Vercel environment variables. Keep keys server-side only.

Implement and verify webhook signature using raw request body before granting premium entitlement. Never trust the return URL or browser status to prove payment. Allowlist product IDs on server, add rate limiting and idempotency, validate origin, and store entitlements in a durable database (the static app's localStorage is not a payment entitlement store). Test sandbox first.

Suggested premium offering: saved trip packs/export, offline country emergency guide, custom POI categories, ad-free UX, multi-trip bookmarks. Keep essential emergency numbers freely available.
