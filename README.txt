YOANNA ZABCHEVA — PORTFOLIO STARTER

QUICK TEST
1. Unzip the folder.
2. Open index.html in a browser. For best testing (especially video), use a local server:
   - In VS Code: install/use "Live Server", then right-click index.html > Open with Live Server.
   - Or run: python -m http.server 8000
     then visit http://localhost:8000
3. Open Video projects. The first card is "Просто фаза".

CURRENT VIDEO ASSETS
The video and thumbnail are loaded from your public Cloudflare R2 links, so the files are not duplicated in this ZIP:
- mv/Просто Фаза.mp4 (remote URL embedded in video-projects/index.html)
- mv/thumbnail-Просто фаза.png (remote URL embedded in video-projects/index.html)

SITE STRUCTURE
index.html                 Homepage
video-projects/index.html  Video gallery
film-photography/index.html  Photography section placeholder
drawings/index.html        Art projects placeholder
style.css                  Shared styling
script.js                  Theme, email copy, hover preview, modal playback

ADDING MORE VIDEO PROJECTS
In video-projects/index.html, duplicate the <article class="video-card">...</article> block.
Change:
- the image src to the new thumbnail URL
- the <source src="..."> to the new MP4 URL
- the alt text, aria-label and project title
Keep the class names and data attributes unchanged.

ADDING BTS PHOTOS
Create assets/bts/ and put your images there. Then in script.js replace:
  const photos = [];
with for example:
  const photos = ['assets/bts/set-01.jpg', 'assets/bts/set-02.jpg'];
(Use paths relative to the homepage; script.js is loaded from the page root or parent path.)

NOTES
- Theme preference is remembered in the browser.
- Hover preview is muted. Clicking opens a larger player with sound and controls.
- If the remote video does not play, check that the R2 public URL is reachable and that the object is served as video/mp4 with byte-range requests enabled.
- Photography and Art pages are intentionally clean placeholders until you add images/projects.
