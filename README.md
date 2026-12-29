# hamedshojaei.com

Static site: dark ground, Mozilla Headline and Mozilla Text, deep green `#163a2c` surfaces and a little burnt orange `#d0692f`.

Pages: `index.html` (home: the lift, see below), `work.html` (all projects), `about.html`, `contact.html`, and one page per project in `projects/`.

## Home: the lift

The home page is a 3D stack of rooms, one per project, each with its film playing on a screen (Three.js, vendored at `assets/js/vendor/three.module.min.js`). Scrolling, swiping, the arrow keys or the ticks bottom right move a camera between floors; it leans and pulls back on the way, then settles. The counter reads 7/7 for the first project and counts down. "Explore" flies the camera into the screen and lands it exactly on the film frame centred at the top of each project page (`.stage-frame` in `site.css`; `landingRect()` in `lift.js` must use the same size rule), then opens the page with the film at the same moment. Behaviour is in `assets/js/lift.js`, layout in `assets/css/lift.css`. Without WebGL the page still works, showing the current project's still.

## Edit

All copy, image choices and which projects are featured (`featured: true`) are in `src/projects.mjs`. Page templates are in `src/build.mjs`, styles in `assets/css/site.css`. After any change:

```
node src/build.mjs
```

## The MAKS page

`projects/maks.html` has two working tools in place of a gallery (`page: 'tools'` in `src/projects.mjs`). Its copy is in `src/maks.mjs`, the tools in `assets/js/maks.js`, the layout in `assets/css/maks.css`. Box artwork uses Archivo (`assets/fonts/OFL-Archivo.txt`).

## Films

`assets/video/loop-<project>.mp4` (16:10) and `loop-<project>-v.mp4` (4:5) are slow loops made from the project stills only (about 2.3 s per shot, soft fades; in the home and Work grids they play only while hovered). The other files in `assets/video/` are compressed versions of Hamed's own films.

## Preview

```
python3 -m http.server 4321 --directory site
```

Then open http://localhost:4321.

## Go live

The site is hosted on Vercel (project `hamedshojaei`) and connected to the GitHub repo `Gazrasepah/hamedshojaei-website`. After `node src/build.mjs`, commit and push to `main`; Vercel publishes it to hamedshojaei.com in about a minute. Vercel runs `node src/build.mjs` on every deploy (`vercel.json`), so a change to `src/projects.mjs` made straight on github.com goes live too; `src/` and this README are removed after the build and never served.

Fonts: Mozilla Headline (headings) and Mozilla Text (body), both variable and self-hosted under the SIL Open Font License (`assets/fonts/OFL.txt`). Hamed's name in the homepage hero stays in Bodoni Moda, roman and italic (`assets/fonts/OFL-Bodoni-Moda.txt`). Neither has an italic, so the key word in a headline is set heavy instead. Share pictures are rendered from `src/share.html` and `src/share-project.html`.
