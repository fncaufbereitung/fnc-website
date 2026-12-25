# FNC Autoaufbereitung – deployment

The current Flask/Gunicorn service can continue to serve the redesigned site on `main`. No Python changes are required.

## Static deployment on Render

1. Create a NEW Static Site on Render using the existing repository `fncaufbereitung/fnc-website` and branch `main`.
2. Leave the root directory empty. Build command: `sh build-static.sh`. Publish directory: `dist`. Enable auto-deploy.
3. Test the new onrender.com URL (home, all images, CSS/JS, robots.txt, sitemap.xml, links, consent controls and slider).
4. Compare the static-site cost/limits in the dashboard. Do not select paid options.
5. After verifying the static site, migrate only `fnc-autoaufbereitung.de` and its existing www alias, if present, from the old web service to the new static site. Configure DNS only if Render says it is necessary. Confirm the domain and HTTPS certificate are verified and the public site is served correctly before suspending the old service.
6. Do not change any unrelated service or domain. The Flask service can be retained as a fallback.

Google Analytics (G-PJR9E7HB77) loads only after optional analytics consent; WhatsApp, phone and directions clicks are events, not confirmed bookings.

Rollback source: branch `backup-before-redesign-2026-12-25` (original commit `446747873284d301b499fbe613a583de1bcf0a7f`).
