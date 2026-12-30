// Body of projects/maks.html, between the film and the project navigation.
// The tools run in assets/js/maks.js, their layout is in assets/css/maks.css.
export function maksBody({ p, a, b, img, esc, n }) {
  const pic = (name, alt, sizes) => img(a, p.slug, name, { alt, sizes });
  return `<section class="wrap t-open" aria-labelledby="p-h">
  <p class="label"><a class="crumb" href="${b}work.html">Work</a> / ${n} &mdash; ${esc(p.kind)}</p>
  <h1 id="p-h" class="t-h">MAKS. Change the box, <em>the grid holds.</em></h1>
  <p class="lead">130 products, more than five factories, one set of rules. Pull an edge of the box, then lift its print off to see the grid move with it.</p>
</section>
<section class="wrap" aria-label="Packaging grid tool">
  <div class="bench">
    <div class="stage" id="stage" role="group" aria-label="A MAKS box you can turn and resize">
      <div class="space">
        <div class="body" id="cube"><svg id="grip"><g id="g-dim"></g>
          <g id="b-w" class="grip" tabindex="0" role="slider" aria-label="Box width" aria-valuemin="180" aria-valuemax="340"><rect class="hit"/><rect class="bar" width="8" height="48" rx="4"/></g>
          <g id="b-h" class="grip" tabindex="0" role="slider" aria-label="Box height" aria-valuemin="180" aria-valuemax="300"><rect class="hit"/><rect class="bar" width="48" height="8" rx="4"/></g></svg></div>
        <div class="body" id="sheet" aria-hidden="true"><svg></svg><svg></svg></div>
      </div>
      <button type="button" class="act" id="lift">Lift the print off</button>
      <label class="turn">Turn<input type="range" id="turn" min="10" max="65" value="32"></label>
    </div>
    <form class="ctl" id="ctl">
      <div class="seg" id="prod" role="group" aria-label="Product"></div>
      <div class="nm"><label for="nm">Name on the box</label><input type="text" id="nm" maxlength="24" autocomplete="off"></div>
      <div class="nums">
        <div class="num"><label for="bw">Width</label><span><button type="button" data-step="w:-5" aria-label="Width, 5 mm less">&minus;</button><input type="number" id="bw" min="180" max="340" inputmode="numeric"><i>mm</i><button type="button" data-step="w:5" aria-label="Width, 5 mm more">+</button></span></div>
        <div class="num"><label for="bh">Height</label><span><button type="button" data-step="h:-5" aria-label="Height, 5 mm less">&minus;</button><input type="number" id="bh" min="180" max="300" inputmode="numeric"><i>mm</i><button type="button" data-step="h:5" aria-label="Height, 5 mm more">+</button></span></div>
      </div>
      <div class="facts" aria-label="What the grid works out"><p>From that size the grid sets</p><dl><div><dt>Margin</dt><dd id="r-m"></dd></div><div><dt>Photo area</dt><dd id="r-p"></dd></div><div><dt>Spec tile</dt><dd id="r-t"></dd></div></dl></div>
    </form>
  </div>
  <p class="bench-note">A simplified version of the tool I built for the project.</p>
  <noscript><p class="bench-note">The tool needs JavaScript. The photographs below show the finished boxes.</p></noscript>
</section>
<section class="p-story wrap" aria-label="About the project">
  <dl class="p-meta">
    <div><dt class="label">Client</dt><dd>${esc(p.name)}</dd></div>
    <div><dt class="label">Sector</dt><dd>${esc(p.sector)}</dd></div>
    <div><dt class="label">Scope</dt><dd>${p.scope.map(esc).join('<br>')}</dd></div>
  </dl>
  <div class="p-text"><p class="lead">${esc(p.intro)}</p></div>
</section>
<figure class="t-full">${pic('blower-corner', 'Corner of the MAKS blower box with five spec tiles', '100vw')}</figure>
<section class="wrap t-two">
  <div><h2 class="h2">Same corner, <em>next box.</em></h2><p>The spec tiles stay bottom left from the blower to the polisher. Stack the boxes and you can still read them.</p></div>
  <figure>${pic('polisher-trolley', 'Eight MAKS polisher boxes on a red trolley', '(max-width: 860px) 100vw, 58vw')}</figure>
</section>
<section class="wave" aria-label="Softness tool">
  <div class="wrap wave-top"><h2 class="h2">The softness <em>limit</em></h2><p>Every bend is part of a circle. Its radius never goes under 0.55 of the stroke, so the line can turn tight and still look soft. Pull it and see where it stops.</p></div>
  <svg id="wv" viewBox="0 0 1440 540" role="group" aria-label="A line you can pull"></svg>
  <div class="wrap wave-ctl">
    <div class="range" role="group" aria-label="Bend radius"><p><b>Bend radius,</b> times the stroke</p>
      <div class="vals" aria-hidden="true"><span id="v-lo"></span><span id="v-hi"></span></div>
      <div class="track" id="soft"><input type="range" id="s-lo" min="55" max="200" aria-label="Tightest bend, percent of the stroke"><input type="range" id="s-hi" min="55" max="200" aria-label="Widest bend, percent of the stroke"></div></div>
    <div class="range"><p><b>Stroke,</b> in pixels</p>
      <div class="vals" aria-hidden="true"><span id="v-s"></span></div>
      <div class="track" id="thick"><input type="range" id="ws" min="40" max="110" aria-label="Stroke"></div></div>
    <button type="button" class="orb" id="wn">New line</button>
  </div>
</section>
<section class="wrap t-obj" aria-label="Concept objects">
  <figure>${pic('phone-stickers', 'MAKS stickers on a phone in a blue work shirt pocket', '(max-width: 560px) 100vw, 50vw')}<figcaption>Concept: stickers on a phone.</figcaption></figure>
  <figure>${pic('fridge-magnet', "MAKS fridge magnet holding a child's drawing", '(max-width: 560px) 100vw, 50vw')}<figcaption>Concept: fridge magnet.</figcaption></figure>
</section>`;
}
