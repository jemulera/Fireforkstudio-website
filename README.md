# Firefork Studio LLC website

Static website for `fireforkstudio.com`, designed for free GitHub Pages hosting. No frameworks, databases, API keys, or build steps needed.

## Publish on GitHub Pages
1. Create a NEW **public** GitHub repository named `fireforkstudio-website` (keep the ShiftDex app repository private).
2. Upload `index.html`, `styles.css`, `script.js`, `favicon.svg`, and `CNAME` to the repository root. Do not upload the ZIP itself as the only file.
3. In repository **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
4. In Pages settings, set the custom domain to `fireforkstudio.com` (already included in CNAME).
5. In Porkbun DNS for `fireforkstudio.com`, remove only the old default *web parking* A/ALIAS records conflicting with the root site, then add these four root A records (Host blank):
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
6. Optional but recommended: Add a CNAME record with Host `www` and Answer `<your-github-username>.github.io`. Replace `<your-github-username>` with your actual GitHub username.
7. When the certificate becomes available, enable **Enforce HTTPS** in GitHub Pages.
8. Visit `https://fireforkstudio.com` from a private/incognito browser to verify the page works publicly.

**Email safety:** Do not delete or change Zoho Mail's MX records or SPF/DKIM TXT records. Those are unrelated to GitHub Pages hosting and are needed to keep business email working.

## Editing
Change text in `index.html` and styling in `styles.css`. The site deliberately says ShiftDex is *in development* and makes no unverified launch promises. The app mockup is conceptual artwork, not an actual screenshot.

## Future improvements
Add an app-specific privacy policy, terms of service, a real support address when configured, and actual screenshots before ShiftDex launches.
