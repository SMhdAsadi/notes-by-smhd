# Notes by SMhd — Likes Worker

Tiny Cloudflare Worker + D1 backend powering the one-tap heart button on blog posts.

## Setup (one-time)

1. Log in to Cloudflare (if needed):
   ```bash
   npx wrangler login
   ```

2. Create the D1 database and copy the returned `database_id` into `worker/wrangler.toml`:
   ```bash
   cd worker
   npx wrangler d1 create notes-by-smhd-likes
   ```

3. Apply the schema:
   ```bash
   npx wrangler d1 execute notes-by-smhd-likes --remote --file=./schema.sql
   ```

4. Deploy the Worker:
   ```bash
   npx wrangler deploy
   ```

5. Put the deployed URL (or custom route like `https://likes.notesbysmhd.ir`) into `config/_default/params.toml`:
   ```toml
   [likes]
     enabled = true
     endpoint = 'https://likes.notesbysmhd.ir'
   ```
