# International builds — KAN-82

Run these commands from `frontend`. None deploys the site.

| Command | Output | Public behavior |
| --- | --- | --- |
| `npm run build` | `dist-i18n-workers/` | Indexable only with `WORKERS_CI_BRANCH=main`; otherwise a noindex preview. |
| `npm run build:i18n:preview` | `dist-i18n-preview/` | EN/ES, all pages noindex, empty sitemap and no sitemap directive. |
| `npm run build:i18n:candidate` | `dist-i18n-candidate/` | EN/ES with indexable public routes, bilingual sitemap and localized HTTP 404. Local candidate only. |

The bilingual builds reject `VITE_SHOW_INTERNAL_ROUTES=true`. Use the existing frontend API configuration; there is no new API proxy or environment secret. Keep the candidate out of the current deployment workflow until the release is authorized.

## Local Cloudflare verification

With Wrangler available, run these in separate shells (validated with Wrangler 4.173.1):

```powershell
wrangler dev --local --config wrangler.toml --ip 127.0.0.1 --port 5213 --persist-to "$env:TEMP/kyoru-f03-normal"
wrangler dev --local --config wrangler.i18n.toml --ip 127.0.0.1 --port 5212 --persist-to "$env:TEMP/kyoru-f03-preview"
wrangler dev --local --config wrangler.i18n.toml --env candidate --ip 127.0.0.1 --port 5211 --persist-to "$env:TEMP/kyoru-f03-candidate"
```

Use the Cloudflare configuration above to test HTTP status and redirects. Vite dev and preview alone are not substitutes for it. `wrangler.toml` serves the result of `npm run build`. The alternate configuration is for testing the separately built pilot and candidate.

The bilingual documents are generated from the existing route registry and metadata catalogs, using the compiled Vite HTML as a template. React and the generated HTML read the same localized head model. The body remains client-rendered; the build does not prerender page content. Cloudflare matches static paths case-sensitively and uses the closest `404.html` for misses. Internal paths and historical redirects are not in the bilingual sitemap.

## Workers Builds cutover — F04.2, authorization required

`npm run build` invokes `npm run build:i18n:workers`. It writes the indexable candidate to `dist-i18n-workers/` only when Workers Builds sets `WORKERS_CI_BRANCH=main`. It writes the noindex preview to the same directory otherwise. The bilingual builds export only the reviewed files in `releaseAssets.mjs` and the generated application.

1. In Cloudflare, confirm the full active version ID and linked Git SHA. Record the live version for rollback. The pre-release checks do not authorize Git writes until that ID and the other release requirements are confirmed.
2. Keep the prepared `package.json` and `wrangler.toml` changes together: the build output and the deployed directory must match.
3. Keep the confirmed Workers Builds settings: production branch `main`, root `/frontend`, build `npm install && npm run build`, deploy `npx wrangler deploy`, non-production version `npx wrangler versions upload`. Both Wrangler commands use the official `wrangler.toml` without asset overrides. Verify the configuration and branch selection in the next CI log.
4. Use the approved `frontend → main` PR flow. Check preview noindex, all CI checks and the explicit file inventory before merging. After merge, observe the existing automatic deployment; don't deploy twice. Verify the 26 routes, SEO, 404, redirects and media on the official domain, then fast-forward the permanent branches when safe and add the outcomes to Jira.
5. If launch breaks critical behavior, use the previously recorded known-good version in Cloudflare **Deployments → Rollback** (or `wrangler rollback <VERSION_ID>` after authorization), and verify the public domain. Follow with a reviewed Git revert PR of the activation or faulty merge to keep source and hosting aligned; restore any approved dashboard settings changed for the launch. Never force-push. If platform rollback is unavailable, use a revert PR through the normal build pipeline instead.
