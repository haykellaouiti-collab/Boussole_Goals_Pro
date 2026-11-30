# Deployment notes

This project is static HTML; deploy with Vercel from GitHub (root directory this folder, framework preset Other, build command blank, output directory `.`). Before publishing replace all `YOUR-DOMAIN.example` placeholders with the real domain and audit privacy/legal text.

The real nearby places use Overpass/OpenStreetMap; attribution and service limits apply. Search uses public Nominatim directly for user-triggered requests; its public API is low-volume only and is not suitable for autocomplete or heavy traffic.

Do not consider this package a guarantee of AdSense acceptance, legal compliance, or a production payment integration. Test accessibility, browser compatibility, privacy, and APIs first.
