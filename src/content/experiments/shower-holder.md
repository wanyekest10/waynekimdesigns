---
title: Shower Handle Holder
headline: "Can a clamp-on holder give my handheld shower a better angle, aimed at me instead of the curtain?"
facts: ["Object", "2 days, December 2026", "Onshape · PLA"]
hero: "/experiments/shower-holder-assets/hero.webp"
heroAlt: "The purple 3D-printed holder clamped on the shower curtain rod: a split clamp with two screw holes on top and a cup with a slot for the hose"
---

My first Onshape project, exploring CAD tools through Onshape.

My handheld shower could only hang where it sprayed straight at the curtain. I wanted a holder that clamps onto the curtain rod, aimed at me, with no drilling.

<figure class="pair portrait" style="max-width: var(--measure)">
  <img src="/experiments/shower-holder-assets/before.webp" alt="The handheld shower resting on the curtain rod with its handle against the bar"/>
  <img src="/experiments/shower-holder-assets/after.webp" alt="The handheld shower standing upright in the purple holder on the curtain rod"/>
  <figcaption>Before, leaning on the rod. After, held upright in the holder.</figcaption>
</figure>

I measured the rod, the handle and the hose, then built the model on variables so one number could fix the fit.

<figure><img src="/experiments/shower-holder-assets/onshape.webp" alt="The Onshape Part Studio: a feature list starting with variables for rod diameter, collar diameter, fit, wall, cup height and hose diameter, next to the two-part holder model"/><figcaption>Variables at the top of the feature list: rod, collar, fit, wall, cup height, hose.</figcaption></figure>

It's a split clamp, squeezed by two M3 screws, with a slotted cup the hose slides into.

<figure class="v3d-fig">
  <div class="v3d" data-model="shower" data-src="/experiments/shower-holder-assets/holder.glb"><canvas aria-label="3D model of the shower handle holder on the rod. Drag to turn it, and use the slider to pull the parts apart."></canvas><p class="v3d-load">Loading the 3D model…</p><span class="v3d-part" hidden></span></div>
  <div class="v3d-ui">
    <div class="v3d-views" role="group" aria-label="View"><button type="button" data-view="whole" aria-pressed="true">Whole</button><button type="button" data-view="cup">Cup</button></div>
    <label class="v3d-slide"><span>Assembled</span><input class="v3d-explode" type="range" min="0" max="100" value="0" aria-label="Pull the parts apart" /><span>Apart</span></label>
  </div>
  <figcaption>Drag to turn it, pull it apart, and tap a part to name it. Two halves, two screws, two nuts.</figcaption>
</figure>

The first print fit, but the head's weight slowly spun the clamp under the rod. A few wraps of electrical tape fixed it.

<figure class="medium"><img src="/experiments/shower-holder-assets/spun.webp" alt="Version one after the shower head's weight rotated the clamp around the rod, leaving the cup hanging below it"/><figcaption>Version one, after the weight spun it under the rod.</figcaption></figure>

Two days to get the form factor right before the holidays. Next: a water-resistant version, and the same questions carry into [Turtle Buoy](/work/turtle-buoy/).
