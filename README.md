# Yoanna Zabcheva portfolio
Static site for Cloudflare Pages. Upload these files to the root of the GitHub repository connected to Pages. Use Framework preset **None**, no build command, output directory `/` or `.`.

## Add future projects
Edit `projects.json` in GitHub and add an object to `projects`. Required fields: `id`, `title`, `category` (`music-video` or `short-film`), `credit`, `thumbnail`, `video`. Optional: `preview` (short muted hover clip), `heroVideo`, `year`. Commit; Pages deploys automatically. Projects are sorted into category sections from the JSON file.

## Important setup to finish
- The exact `Просто фаза` thumbnail and MP4 URLs are populated from the URLs shared in chat.
- The other four media URLs are example object-key paths based on a likely `mv/` and `sf/` folder structure. Verify/edit them in `projects.json` to match the exact case-sensitive R2 object names.
- Homepage hero uses the Wild Heart video file as an autoplaying muted loop. For a more polished opening, provide a short Wild Heart showreel cut and set `heroVideo` to its R2 URL.
- Replace `hello@example.com` and the generic Instagram URL in `projects.json`.
- Use MP4/H.264 for broad browser support. Make sure R2 custom domain is public and media objects have correct content types.
