---
title: Turtle Buoy
slug: turtle-buoy
headline: "A sealed, floating housing for an Arduino, modeled in SolidWorks as the first step toward a turtle buoy you can text about the LA River."
context: "LACI Product Design Fellowship, Demo Day model, 2026"
year: "2026"
label: "CAD"
summary: "A waterproof, self-righting buoy housing modeled in SolidWorks."
hero: "/work/turtle-buoy-assets/closed.webp"
heroVideo: "/work/turtle-buoy-assets/hero-loop.mp4"
heroPoster: "/work/turtle-buoy-assets/hero-loop-poster.webp"
heroAlt: "The closed turtle buoy floating in water in an isometric view, then a section plane sweeps in from the side to open it, showing the Arduino on its tray, the battery, the steel ballast and the O-ring at the seam"
jumps:
  - { label: "Skip to the model", to: "the-model" }
  - { label: "Skip to the drawings", to: "the-drawings" }
short:
  - { lead: "The question.", text: "What if paddlers could text the LA River to ask how it's doing?" }
  - { lead: "What I built.", text: "The hard part underneath: a sealed, floating housing for an Arduino and battery, modeled in SolidWorks and checked with interference detection and mass properties." }
skills: [CAD, Engineering, Interaction design]
contributions:
  - { skill: "CAD", text: "Modeled 7 parts and an assembly in SolidWorks: revolves, thin features, equations, split lines, cosmetic threads, drawings" }
  - { skill: "Engineering", text: "Sized an O-ring seal from squeeze guidelines and set steel ballast so it floats upright" }
  - { skill: "Interaction design", text: "Framed the interaction: a paddler texts a number at the put-in and gets plain-language conditions back" }
facts:
  - { label: "Project", value: "LACI Product Design Fellowship · Demo Day" }
  - { label: "Role", value: "Designer, solo" }
  - { label: "Duration", value: "1 weekend, Dec 2026" }
  - { label: "SolidWorks", value: "Revolve · Revolve-Thin · Global Variables · Revolved Cut · Split Line · Cosmetic Thread · Assembly · Interference Detection · Mass Properties · Override Mass · Section View · Drawings" }
  - { label: "Parts", value: "Bottom shell · Dome · 99.5 × 3 mm O-ring · Tray · Arduino MKR WiFi 1010 · 2000 mAh LiPo · Ø36 × 4 mm steel disc" }
---

## The question

The LA River fed the Tongva long before a 1938 flood got it poured into a concrete channel. For years people didn't even count it as a river. In 2010 the EPA ruled it navigable, kayak tours began the next summer, and now two stretches open to paddlers each summer: two miles in the Sepulveda Basin and two and a half through Elysian Valley. The <a href="https://www.latimes.com/travel/story/2022-07-14/kayak-los-angeles-river-elysian-valley-sepulveda-basin" target="_blank" rel="noopener">LA Times photos</a> show what paddling it looks like: rapids, rocks, and tall reeds a few minutes from downtown.

At the Elysian Valley put-in, a kayaker decides whether to go by looking at the water. I wanted to give them a way to ask: text a turtle floating at the launch, and it texts back what the river is doing. Before any of that, something has to live in the water. That housing is what I modeled.

<figure class="pair">
  <img src="/work/turtle-buoy-assets/cup-full.webp" alt="My NutriBullet cup full of smoothie ingredients, standing upside down on its threaded blade base without leaking"/>
  <img src="/work/turtle-buoy-assets/cup.webp" alt="The empty blender cup's threaded rim held up in front of the SolidWorks cutaway of the buoy"/>
  <figcaption>It started with my blender cup: threads pull the lid down, a gasket seals, a ledge stops it. The buoy uses all three.</figcaption>
</figure>

## How it would work

Nothing here is built yet. v1 is the housing that would make it possible.

<div class="cols3">
  <div><h4>1. The turtle senses</h4><p>A water temperature probe through a sealed port, and a motion sensor that feels how much the buoy is rocking, a stand-in for how fast and rough the water is.</p></div>
  <div><h4>2. It reports in</h4><p>Every few minutes it sends readings over LoRa or cellular, since there's no WiFi in the river. A server adds the recreation zone's open or closed status.</p></div>
  <div><h4>3. You text it</h4><p>A paddler texts a phone number posted at the put-in. The reply comes back in plain words, something like "62°F and calm right now. The zone is open."</p></div>
</div>

<div id="the-model" style="scroll-margin-top:88px"></div>

## The model

Seven parts, each sketched around one shared origin and revolved, so they drop into the assembly already lined up. The dome threads onto a collar and squeezes a stock O-ring. The flanges meet flat as a hard stop. A drop-in tray holds the board, with the battery taped under its floor, so the electronics lift out as one piece.

<figure class="v3d-fig">
  <div class="v3d" data-model="buoy" data-src="/work/turtle-buoy-assets/buoy.glb"><canvas aria-label="3D model of the turtle buoy. Drag to turn it, and use the slider to pull the parts apart."></canvas><p class="v3d-load">Loading the 3D model…</p><span class="v3d-part" hidden></span></div>
  <div class="v3d-ui">
    <div class="v3d-views" role="group" aria-label="View"><button type="button" data-view="whole" aria-pressed="true">Buoy</button><button type="button" data-view="stack">All parts</button></div>
    <label class="v3d-slide"><span>Assembled</span><input class="v3d-explode" type="range" min="0" max="100" value="0" aria-label="Pull the parts apart" /><span>Apart</span></label>
  </div>
  <figcaption>Drag to turn it. Slide to pull the parts apart in assembly order, and tap a part to name it.</figcaption>
</figure>

<figure class="medium">
  <img src="/work/turtle-buoy-assets/exploded.webp" alt="Linear exploded view of the seven parts: dome, Arduino, tray, battery, steel disc, O-ring, bottom shell"/>
  <figcaption>The seven parts in assembly order.</figcaption>
</figure>

## How I built it

<figure class="quad">
  <img src="/work/turtle-buoy-assets/shell-wire.webp" alt="Bottom shell wireframe with the flange and collar drawn as one L-shaped sketch"/>
  <img src="/work/turtle-buoy-assets/dome-sketch.webp" alt="Dome sketch: a thin revolve arc plus the L-shaped flange dimensioned 44.3, 58 and 5"/>
  <img src="/work/turtle-buoy-assets/tray.webp" alt="The tray as one closed 8-line profile being revolved"/>
  <img src="/work/turtle-buoy-assets/threads.webp" alt="Shaded cosmetic threads inside the dome's thread ring"/>
  <figcaption>Revolve and shell for the bottom, a thin revolve for the dome, one closed profile for the tray, and cosmetic threads. The real thread profile is a question for the APC.</figcaption>
</figure>

The turtle shell came last: a hexagon and six spokes projected onto the dome with split lines, then colored face by face. It adds no material, so the mass and float numbers stay the same.

## Staying dry

Face seals want 20 to 30 percent squeeze. I wrote that as global variables so the groove sizes itself from the O-ring: 2.25 mm deep, 4.2 mm wide. Interference detection then found one overlap in the whole assembly, O-ring against dome, 447 mm³. My hand calculation said about 447.

<figure class="wide">
  <img src="/work/turtle-buoy-assets/equations-groove.webp" alt="Left: the SolidWorks Global Variables table with oring_cs = 3, squeeze = 0.25, groove_d = oring_cs times (1 minus squeeze) = 2.25, and groove_w = 1.4 times oring_cs = 4.20. Right: the groove sketch, whose 4.20 width and 2.25 depth are both marked with a sigma, meaning they are driven by those equations."/>
  <figcaption>Four variables (left) drive the groove sketch (right). A 3 mm O-ring at 25% squeeze gives a groove 2.25 deep and 4.2 wide. Change the O-ring and the groove resizes.</figcaption>
</figure>

<figure class="wide">
  <img src="/work/turtle-buoy-assets/interference.webp" alt="Interference Detection: one result, dome shell versus O-ring, 447.17 cubic millimeters, shown as a red ring in the cutaway"/>
  <figcaption>The only interference is the designed squeeze.</figcaption>
</figure>

## Floating upright

The first mass check said 188 g because every part defaulted to the density of water. I set real materials, overrode the board and battery with their real weights, and made the ballast steel. Now it's 250 g with the center of mass 9 mm below center. My hand calculation predicts it sits with the seam just above the water and rights itself when tipped. Testing that in real water is where I'd want the APC's help.

<figure class="wide stack">
  <img src="/work/turtle-buoy-assets/mass.webp" alt="Mass Properties of the assembly: 250.25 grams, center of mass Y = -9.17 mm"/>
  <img src="/work/turtle-buoy-assets/mass-viz.webp" alt="Assembly Visualization ranking parts by mass: steel ballast 32 g, bottom shell 73 g, dome 66 g, battery 38 g"/>
  <figcaption>250 g total. Assembly Visualization shows where the weight sits.</figcaption>
</figure>

<div id="the-drawings" style="scroll-margin-top:88px"></div>

## The drawings

<figure class="wide">
  <img src="/work/turtle-buoy-assets/drawing-1.webp" alt="Drawing sheet 1: front view, Section A-A, and a 4:1 detail of the O-ring groove with 4.2 and 2.25 dimensions"/>
  <figcaption>How it seals: front view, Section A-A, and a 4:1 detail of the O-ring groove. Laid out with AI assistance from my model; my native SolidWorks drawing is in progress.</figcaption>
</figure>

## What I learned

- **Equations make a design changeable.** Driving the groove from the O-ring size means a different O-ring is a one-number change, and the seal follows.
- **A hard stop matters more than tight tolerances.** The flanges meeting flat set the squeeze every time the dome is closed, no matter how hard someone twists.
- **One origin, no mates.** Sketching every part around the same origin and axis meant all seven parts dropped into the assembly already lined up.
- **Check your defaults.** Mass properties said 188 g until I set real materials. The model is only as honest as its inputs.

## Where the APC can help

LACI's Advanced Prototyping Center (APC) is where this would go next. v1 is a model. To turn it into something that floats in the river, I'd start with one small experiment: print the shells, dunk-test the seal, and float-test the ballast against the model's prediction.

<div class="cols3" style="grid-template-columns:1fr 1fr">
  <div><h4>1. Leak testing</h4><p>Prove it stays dry before any electronics go in, starting with a paper towel inside and a dunk tank.</p></div>
  <div><h4>2. Material and print sealing</h4><p>Is ABS right for sun and river water, and how do we make a printed shell watertight?</p></div>
  <div><h4>3. Real threads</h4><p>The model only has cosmetic threads. Prototype a printable profile, pitch, and clearance that squeezes the O-ring.</p></div>
  <div><h4>4. Float test</h4><p>Put the steel ballast in real water and check it floats upright where the model predicts: 250 g, center of mass 9 mm low.</p></div>
</div>

After that, the first sensor, a water temperature probe through a sealed gland, and the first text from the river.
