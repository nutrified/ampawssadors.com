# Changelog

## 2026-12-14

- Replaced Plausible on the homepage and contest pages with OpenPanel pageviews and outbound links. Production hosts only. Strip URL queries, fragments and outbound link text.


## 2026-12-14 · Cloudflare Pages

- Publish the site, contest, public organization list and gallery links with sh build-pages.sh. Deploy the site directory together with functions from the repository root.
- Save dog and cat signups in the SIGNUPS KV binding. Prior form submissions remain at Netlify. No automatic mail is sent.
