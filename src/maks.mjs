// Body of projects/maks.html, between the film and the project navigation.
// The tools run in assets/js/maks.js, their layout is in assets/css/maks.css.
export function maksBody({ p, a, b, img, esc, n }) {
  const pic = (name, alt, sizes) => img(a, p.slug, name, { alt, sizes });
  return `<section class="wrap t-open" aria-labelledby="p-h">
  <p class="label"><a class="crumb" href="${b}work.html">Work</a> / ${n} &mdash; ${esc(p.kind)}</p>
  <h1 id="p-h" class="t-h">MAKS. Change the box, <em>the grid holds.</em></h1>
  <p class="lead">130 products, more than five factories, one set of rules. Pick a product or resize the box.</p>
</section>
<section class="wrap" aria-label="Packaging grid tool">
  <div class="bench">
    <form class="ctl" id="ctl">
      <fieldset><legend>Product</legend><div class="seg" id="prod"></div></fieldset>
      <fieldset><legend>Show</legend><div class="seg" id="mode"><button type="button" data-m="print" aria-pressed="true">Print</button><button type="button" data-m="grid" aria-pressed="false">Grid</button><button type="button" data-m="both" aria-pressed="false">Both</button></div></fieldset>
      <label for="bw">Width <output id="ow"></output></label><input type="range" id="bw" min="180" max="340" step="5">
      <label for="bh">Height <output id="oh"></output></label><input type="range" id="bh" min="180" max="300" step="5">
      <label for="nm">Name on the box</label><input type="text" id="nm" maxlength="24" autocomplete="off">
      <p class="rule" id="rule" aria-live="polite"></p>
    </form>
    <div class="table"><svg id="box" viewBox="0 0 265 210" role="img" aria-label="Front and side of a MAKS box"></svg></div>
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
<section class="wave" aria-label="Soft wave tool">
  <div class="wrap wave-in">
    <div class="wave-top"><h2 class="h2">Pull the line. <em>It stays soft.</em></h2><p>Drag the line. The bend radius never drops below 0.55 of the stroke, so a wave stops before it turns sharp.</p></div>
    <svg id="wv" viewBox="0 0 1200 460" aria-label="Editable wave"></svg>
    <div class="wave-ctl"><label for="ws">Stroke</label><input type="range" id="ws" min="24" max="80" value="54"><button type="button" class="dark" id="wn">New wave</button></div>
  </div>
</section>
<section class="wrap t-obj" aria-label="Concept objects">
  <figure>${pic('phone-stickers', 'MAKS stickers on a phone in a blue work shirt pocket', '(max-width: 560px) 100vw, 50vw')}<figcaption>Concept: stickers on a phone.</figcaption></figure>
  <figure>${pic('fridge-magnet', "MAKS fridge magnet holding a child's drawing", '(max-width: 560px) 100vw, 50vw')}<figcaption>Concept: fridge magnet.</figcaption></figure>
</section>`;
}
