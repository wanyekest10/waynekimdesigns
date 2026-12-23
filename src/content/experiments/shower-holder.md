---
title: Shower Handle Holder
headline: "Can a clamp-on holder give my handheld shower a better angle, aimed at me instead of the curtain?"
facts: ["Object", "2 days, December 2026", "My first Onshape project"]
hero: "/experiments/shower-holder-assets/render.webp"
heroAlt: "Render of the purple 3D-printed holder clamped on a shower curtain rod: a split clamp with two screw holes on top and a cup with a slot for the hose"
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

<figure class="pair portrait">
  <img style="object-fit: contain; background: var(--panel)" src="/experiments/shower-holder-assets/exploded.webp" alt="Exploded render: the top half with the cup, the bottom half of the clamp, two M3 screws above and two nuts below"/>
  <img style="object-fit: contain; background: var(--panel)" src="/experiments/shower-holder-assets/measure.webp" alt="Photo of the handle's collar and hose, marked up with the handle at about 27 mm, the collar at 23 mm and 30 mm long, and the hose at 13 mm"/>
  <figcaption>Two halves, two screws, two nuts. The measurements it was built around.</figcaption>
</figure>

## It spun

The first print fit on the first try: the collar dropped into the cup and the handle sat on the rim. But the head hangs 45 mm off the rod, and that leverage slowly turned the whole clamp until it hung underneath. PLA on a polished rod barely grips.

<figure class="wide"><img src="/experiments/shower-holder-assets/spun.webp" alt="Version one after the shower head's weight rotated the clamp around the rod, leaving the cup hanging below it"/><figcaption>Version one, after the weight spun it under the rod.</figcaption></figure>

A few wraps of electrical tape on the rod fixed it. It's held upright since.

## Parting thought

A two-day project to get the form factor right before the holidays. Next I want to explore a water-resistant version, and the same questions carry into [Turtle Buoy](/work/turtle-buoy/) early next year.
