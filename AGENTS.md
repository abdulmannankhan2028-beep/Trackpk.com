<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture decisions
- Preserve the uploaded storefront as the source of truth; keep migration changes scoped to the requested homepage presentation so existing routes and behaviors stay intact.

- Product photos resolve by per-slot file name (product-NN-main / product-NN-photo-N) with a per-slot .placeholder.webp placeholder (excluded from the photo glob); hero photos live in src/hero-images and never fall back to product photos — so the owner can drag-and-drop each photo independently.
- Each product has a fixed `number` (its photo folder NN); listings use `visibleProducts`, ordered by LISTING_ORDER numbers, while `products` keeps every product — so removing or reordering products never renames photo folders.
- Blog articles live in src/data/blog-posts.ts (slug, photo, sections) and render at /blog/$slug via shared BlogCards — add posts as data, not new routes.
- vite.config.ts is a native Vite + TanStack Start + React + Nitro (cloudflare-module, output in dist/) setup with no Lovable build wrapper — the owner asked for a vendor-neutral build.
- Only install UI packages that a file in src imports; unused shadcn components were removed on purpose.
