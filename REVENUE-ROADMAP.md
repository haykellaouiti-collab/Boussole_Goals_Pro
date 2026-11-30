# Dodo Payments Revenue Edition — build notes

## Storefront added
- `premium.html`: pricing concepts, product descriptions, revenue experiments and checkout UI scaffold.
- `trip-planner.html`: printable worksheet, user-side text field, no backend persistence.
- `packing-checklist.html`: editable checklist worksheet.
- `expense-tracker.html`: print-friendly expense log.

## Suggested offers (hypothesis prices; not market validated)
- Plus Monthly: USD $3.99
- Plus Annual: USD $29.99
- Trip Pack: USD $7 one-time
- Explorer Bundle: USD $12 one-time

Validate prices with experiments; these are starting hypotheses, not pricing research.

## Dodo payment integration must still be built
- Replace API stub with official SDK Checkout Sessions and server-side allowlisted product IDs.
- Store purchase entitlements in durable database (not LocalStorage).
- Verify webhook signature against raw payload; process idempotently.
- Handle subscription lifecycle, cancellations, refunds and payment failures.
- Protect endpoint with origin validation and rate limiting.
- Keep secrets in Vercel environment variables.
- Run sandbox test suite before production.

## Revenue channels
1. Subscription for exports and multi-trip convenience.
2. One-time printable and editable trip planning packs.
3. Clearly disclosed affiliate recommendations, only where relevant and trustworthy.
4. Localized editorial SEO pages; avoid thin mass-produced pages.
5. Optional gift membership and referral program after checkout lifecycle is stable.

Safety information, compass tools and essential emergency numbers should remain free.
