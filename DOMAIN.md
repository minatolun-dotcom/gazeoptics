# Gaze Optics — Custom Domain (`gaze.lengkhawm.online`)

The site is hosted on GitHub Pages and deployed by the workflow in
`.github/workflows/deploy.yml` on every push to `main`.
The target address is **https://gaze.lengkhawm.online/** — a subdomain of
`lengkhawm.online`, whose DNS is managed at Cloudflare
(nameservers `elisa.ns.cloudflare.com` and `damon.ns.cloudflare.com`).

The site code is already set up for this domain (`base: './'`, so assets load
from any address). Two one-time settings outside the code finish the switch.

## 1. Add the DNS record (Cloudflare)

In the Cloudflare dashboard for `lengkhawm.online` → **DNS → Records → Add record**:

| Type  | Name   | Target                        | Proxy status           |
|-------|--------|-------------------------------|------------------------|
| CNAME | `gaze` | `minatolun-dotcom.github.io`  | **DNS only** (grey cloud) |

Use DNS only, not Proxied. GitHub Pages needs to answer the certificate check
directly. Delete any other record for `gaze` first.

## 2. Tell GitHub Pages about the domain

This site deploys with GitHub Actions. In that mode a `CNAME` file in the repo
is ignored — the domain must be set in the repository settings (or the API):

- **Web:** repo **Settings → Pages → Custom domain** → enter
  `gaze.lengkhawm.online` → **Save**. When the DNS check passes, tick
  **Enforce HTTPS** (GitHub issues the certificate, usually within minutes).
- **API (same as the web setting):**
  ```bash
  gh api -X PUT repos/minatolun-dotcom/gazeoptics/pages -f cname=gaze.lengkhawm.online
  ```

`public/CNAME` is kept in the repo only as a fallback for a branch-based
deploy; the Actions deploy ignores it.

> Once the custom domain is set, `https://minatolun-dotcom.github.io/gazeoptics/`
> redirects to `https://gaze.lengkhawm.online/`. Add the DNS record first so the
> site never points at a dead address.

## 3. Files already updated for the domain

- `index.html` — canonical link, `og:url`, `og:image`, JSON-LD `url`
- `public/robots.txt` — `Sitemap:` line
- `public/sitemap.xml` — `<loc>`
- `public/CNAME` — `gaze.lengkhawm.online`

## 4. Verify

```bash
dig +short CNAME gaze.lengkhawm.online      # -> minatolun-dotcom.github.io.
curl -sI https://gaze.lengkhawm.online/ | head -n 3   # -> HTTP/2 200
```

Then submit `https://gaze.lengkhawm.online/` in
[Google Search Console](https://search.google.com/search-console) and submit
its sitemap `https://gaze.lengkhawm.online/sitemap.xml`.

Moving back to the GitHub Pages URL: clear the custom domain in
**Settings → Pages** (or `gh api -X PUT repos/minatolun-dotcom/gazeoptics/pages -f cname=`).
