# Portfolio

Static site: no build step. Deploy with Cloudflare Pages (connect this repo, build command empty, output directory `/`).

1. Edit `config.js` (name, R2 public URL, email, links, about text).
2. In Cloudflare R2: bucket > Settings > enable the public `r2.dev` URL (or a custom domain).
3. Add a project: upload `folder/video.mp4` + `folder/thumbnail.png` to R2, then add one entry to `projects.json`
   (category is `music-videos` or `short-films`). Commit; no other changes needed.
