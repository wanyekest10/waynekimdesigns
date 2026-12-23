---
title: Shower Handle Holder
headline: "Can a clamp-on holder give my handheld shower a better angle, aimed at me instead of the curtain?"
facts: ["Object", "2 days, December 2026", "My first Onshape project"]
hero: "/experiments/shower-holder-assets/hero.webp"
heroAlt: "The purple 3D-printed holder clamped on the shower curtain rod: a split clamp with two screw holes on top and a cup with a slot for the hose"
---

A small fix for a small shower, and a way to get comfortable in Onshape after SolidWorks and Fusion.

## The spray

My shower is small. The only place to hang the handheld pointed the spray straight at the curtain. I wanted a holder that clamps onto the curtain rod, for a better angle without drilling into the wall.

<figure class="pair portrait">
  <img src="/experiments/shower-holder-assets/before.webp" alt="The handheld shower resting on the curtain rod with its handle against the bar"/>
  <img src="/experiments/shower-holder-assets/after.webp" alt="The handheld shower standing upright in the purple holder on the curtain rod"/>
  <figcaption>Before, leaning on the rod. After, held upright in the holder.</figcaption>
</figure>

## In Onshape

I measured everything first: rod 25.75 mm, the handle's collar 23 mm wide and 30 mm long, hose 13 mm. Then I built the model on variables, so I could tune the first print by changing one number instead of hunting through sketches.

<figure class="wide"><img src="/experiments/shower-holder-assets/onshape.webp" alt="The Onshape Part Studio: a feature list starting with variables for rod diameter, collar diameter, fit, wall, cup height and hose diameter, next to the two-part holder model"/><figcaption>Variables at the top of the feature list: rod, collar, fit, wall, cup height, hose.</figcaption></figure>

The holder is a split clamp with a 1 mm gap, so two M3 screws can squeeze it onto the rod. Nuts sit captive underneath, so it only needs an Allen key. The cup has a slot on one side, so the hose slides in without unscrewing anything.

<figure class="v3d-fig wide">
  <div class="v3d" data-model="shower" data-src="/experiments/shower-holder-assets/holder.glb"><canvas aria-label="3D model of the shower handle holder on the rod. Drag to turn it, and use the slider to pull the parts apart."></canvas><p class="v3d-load">Loading the 3D model…</p><span class="v3d-part" hidden></span></div>
  <div class="v3d-ui">
    <div class="v3d-views" role="group" aria-label="View"><button type="button" data-view="whole" aria-pressed="true">Whole</button><button type="button" data-view="cup">Cup</button></div>
    <label class="v3d-slide"><span>Assembled</span><input class="v3d-explode" type="range" min="0" max="100" value="0" aria-label="Pull the parts apart" /><span>Apart</span></label>
  </div>
  <figcaption>Drag to turn it, pull it apart, and tap a part to name it. Two halves, two screws, two nuts.</figcaption>
</figure>

<figure><img src="/experiments/shower-holder-assets/measure.webp" alt="Photo of the handle's collar and hose, marked up with the handle at about 27 mm, the collar at 23 mm and 30 mm long, and the hose at 13 mm"/><figcaption>The measurements it was built around.</figcaption></figure>

## It spun

The first print fit on the first try: the collar dropped into the cup and the handle sat on the rim. But the head hangs 45 mm off the rod, and that leverage slowly turned the whole clamp until it hung underneath. PLA on a polished rod barely grips.

<figure class="wide"><img src="/experiments/shower-holder-assets/spun.webp" alt="Version one after the shower head's weight rotated the clamp around the rod, leaving the cup hanging below it"/><figcaption>Version one, after the weight spun it under the rod.</figcaption></figure>

A few wraps of electrical tape on the rod fixed it. It's held upright since.

## Parting thought

A two-day project to get the form factor right before the holidays. Next I want to explore a water-resistant version, and the same questions carry into [Turtle Buoy](/work/turtle-buoy/) early next year.
