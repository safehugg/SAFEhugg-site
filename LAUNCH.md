# Launch day checklist

Do these in order on the day safehugg.com moves to this site.

1. In `site/index.html`, remove `<meta name="robots" content="noindex,nofollow">` so search engines can list the site.
2. Add `site/robots.txt` allowing all crawlers, and a `site/sitemap.xml`.
3. In `site/_redirects`, add above the catch-all line:
   `https://safehugg-site.netlify.app/*  https://www.safehugg.com/:splat  301!`
4. Confirm the Privacy and Terms pages exist as views named `privacy` and `terms`
   (old `/privacy-policy` and `/terms-conditions` addresses already point at them), and that the
   footer links go to `#privacy` and `#terms`.
5. Push once. Then, in Netlify, add `safehugg.com` under Domain management (keep DNS with the current provider).
6. DNS provider: point the bare domain's A record and the `www` CNAME at the values Netlify shows.
   Leave email, `www2`, the partner and portal addresses and everything else unchanged.
7. On safehugg.com: one sign-up and login, one payment, one contact form entry.
