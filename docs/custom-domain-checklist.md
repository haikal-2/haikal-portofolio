# Custom Domain Setup Checklist (Vercel)

1. Purchase or select your custom domain (e.g., `haikalimani.dev` or `muhammadhaikal.com`).
2. Open Vercel Dashboard → Project `haikal-portfolio` → **Settings → Domains** → add both apex (`example.com`) and `www` (`www.example.com`), redirecting `www` → apex (or vice versa).
3. Update DNS records at your registrar using the exact values Vercel shows (`A` record for apex, `CNAME` for `www`).
4. Wait for TLS certificate provisioning (`Valid Configuration` in Vercel).
5. Set environment variable `NEXT_PUBLIC_SITE_URL=https://your-domain.com` in Vercel → **Settings → Environment Variables** and redeploy so `canonical`, `sitemap.xml`, `robots.txt`, and `Person` JSON-LD match the custom domain.
6. Verify the new domain in Google Search Console and submit `https://your-domain.com/sitemap.xml`.
7. Test link previews using Open Graph debuggers (LinkedIn Post Inspector, X/Twitter Card Validator).
