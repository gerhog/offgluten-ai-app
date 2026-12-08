# Private design preview

## Latest verified release — 2026-12-08

- Source: `92eb6007711890e3d7cdaa5ffa3cde161fafadd2`, fourth-section shared-background refinement completed by Codex.
- Active link: `/srv/offgluten-preview/current` -> `releases/20261208-92eb600` (relative target required).
- Previous release `releases/20261208-6420eb2` and older versions retained for rollback.
- Built locally with the static-preview script; topic/feedback interactions and desktop alignment verified before and after deployment. External unauthenticated401, internal static200, API404, n8n readinessok.
- Deployment details below describe the original setup; this section supersedes its original source/release identifiers.

## Deployment

- URL: `https://preview.offgluten.ru/` (root renders hero C).
- Source checkout: `/Users/paulhead/projects/offgluten-ai-app`.
- Source branch at first deployment: `feat/site-hero-preview`.
- Deployed source revision: `3e0478deba74bd83d974216976699581a0da87dd`.
- Server release: `/srv/offgluten-preview/releases/20261103-3e0478d`.
- Current release link: `/srv/offgluten-preview/current`.
- Container: `offgluten-preview`, pinned to `nginx@sha256:0e52bd054126cdc040b1276c0af347aeb02a41b9cfe305d6094767ac30e97949`.
- Container serves static files only, as UID 101, with read-only mounts/rootfs, dropped capabilities, a 64 MiB limit, 0.5 CPU limit and localhost-only port `127.0.0.1:3080`.
- Host Nginx vhost: `/etc/nginx/sites-available/preview.offgluten.ru`.
- HTTPS Basic Auth username: `offgluten`. Password is not stored in Git; server stores only its hash in `/etc/nginx/.htpasswd-offgluten-preview`.
- Certificate: Let's Encrypt, expires 2027-02-01 at first deployment. Webroot `/var/www/letsencrypt`; Nginx reload hook installed in `/etc/letsencrypt/renewal-hooks/deploy/`.

## Scope

This is an isolated static design review, not a migration of the real application from Vercel/Supabase. Only committed preview components, brand assets and styles are exported. No `.env`, backend routes, auth cookies, n8n keys, Supabase keys, chat data or medical uploads are transferred.

`/chat/` and `/login/` deliberately render explanatory preview stubs. The scanner and product catalog also remain explicit demo pages. The real application and n8n are unchanged. Both robots.txt and HTML metadata prohibit indexing, with X-Robots-Tag additionally enforced by host Nginx. All site content requires HTTPS Basic Auth except the ACME challenge path, which exposes only challenge files.

## Build the next snapshot

Run from a Mac with the source checkout dependencies already installed:

```sh
bash ops/preview/build-static-preview.sh /Users/paulhead/projects/offgluten-ai-app FULL_COMMIT_SHA
```

The script uses a new temporary build directory and an immutable Git archive allowlist. Static-only templates are suffixed `.template` to keep them out of application TypeScript checks. No source working-tree files are changed. No environment variables are required. A source commit existing locally is sufficient; preview changes need not be merged into main.

The first release was built using the equivalent steps manually; subsequent builds should use this script. Do not run a full Next.js build on the 2 GiB server.

## Release procedure

1. Verify the selected commit/build and inspect source changes for new dependencies on backend services.
2. Upload the static archive, extract into a new release directory under `/srv/offgluten-preview/releases/`, and verify file permissions allow container UID 101 to read it.
3. Atomically switch `current` using a newly created sibling symlink and rename. Keep the previous release for rollback. The container mounts the parent directory and sees the changed symlink without a restart.
4. Verify HTTPS without credentials returns 401, with credentials returns 200, assets load, routes behave correctly and `/api/chat` remains 404.
5. Verify `https://n8n.offgluten.ru/healthz/readiness` remains healthy.
6. Record the deployed source SHA and release directory in this file and project memory.

Do not log credentials, publish the password, or connect real medical-data flows to the static preview. Container logs and password files remain server-side.

## Rollback

Point `current` to a retained prior static release using the same atomic symlink procedure. To disable preview entirely, stop `offgluten-preview` and remove only the preview vhost symlink after verifying its exact path, then test and reload Nginx. Do not touch n8n's vhost or containers. The first release has no prior website release to roll back to.
