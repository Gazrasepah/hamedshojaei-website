# hamedshojaei.com

Static site, no dependencies. The design is the Figma page "Website UI — grid edition (Jan 2027)".

- `src/content.mjs`: all copy, page layouts and picture choices. Edit this.
- `src/build.mjs`: writes `index.html` (Work), `play.html`, `about.html` and `projects/*.html`.
- `assets/css/grid.css`, `assets/js/grid.js`: styles, films and the clients sheet.
- `assets/img/<project>/<name>.webp` and `<name>-m.webp`: each picture cropped for wide screens and for phones.
- `assets/video/<name>.mp4` with a `<name>.jpg` poster: films, muted and looping.

```
node src/build.mjs            # fails if a picture or film is missing
node src/build.mjs --draft    # builds anyway and lists what is missing
```

A push to `main` goes live on Vercel.

`12go/` is a separate page with its own files: `assets/css/site.css`, `assets/js/site.js`, `assets/share.jpg` and the Bodoni Moda fonts.
