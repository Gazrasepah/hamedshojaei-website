# hamedshojaei.com

Static site: dark ground, Mozilla Headline and Mozilla Text, deep green `#163a2c` surfaces and a little burnt orange `#d0692f`.

Pages: `index.html` (home: four featured projects, then all six), `work.html` (all projects), `about.html`, `contact.html`, and one page per project in `projects/`.

## Edit

All copy, image choices and which projects are featured (`featured: true`) are in `src/projects.mjs`. Page templates are in `src/build.mjs`, styles in `assets/css/site.css`. After any change:

```
node src/build.mjs
```

## Films

`assets/video/loop-<project>.mp4` (16:10) and `loop-<project>-v.mp4` (4:5) are slow loops made from the project stills only (about 2.3 s per shot, soft fades; in the home and Work grids they play only while hovered). The other files in `assets/video/` are compressed versions of Hamed's own films.

## Preview

```
python3 -m http.server 4321 --directory site
```

Then open http://localhost:4321.

## Go live

The site is hosted on Vercel (project `hamedshojaei`) and connected to the GitHub repo `Gazrasepah/hamedshojaei-website`. After `node src/build.mjs`, commit and push to `main`; Vercel publishes it to hamedshojaei.com in about a minute. `src/` and this README are kept off the live site by `.vercelignore`.

Fonts: Mozilla Headline (headings) and Mozilla Text (body), both variable and self-hosted under the SIL Open Font License (`assets/fonts/OFL.txt`). Hamed's name in the homepage hero stays in Bodoni Moda, roman and italic (`assets/fonts/OFL-Bodoni-Moda.txt`). Neither has an italic, so the key word in a headline is set heavy instead. Share pictures are rendered from `src/share.html` and `src/share-project.html`.
