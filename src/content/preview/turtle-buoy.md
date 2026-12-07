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
  - { label: "Skip to why the LA River", to: "why-river" }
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

<div id="the-model" style="scroll-margin-top:88px"></div>

## The model

Seven parts, each sketched around one shared origin and revolved, so they drop into the assembly already lined up. The dome threads onto a collar and squeezes a stock O-ring, and the flanges meet flat as a hard stop. A drop-in tray holds the board with the battery taped underneath, so the electronics lift out as one piece.

<figure class="v3d-fig wide">
  <div class="v3d" data-model="buoy" data-src="/work/turtle-buoy-assets/buoy.glb"><canvas aria-label="3D model of the turtle buoy. Drag to turn it, and use the slider to pull the parts apart."></canvas><p class="v3d-load">Loading the 3D model…</p><span class="v3d-part" hidden></span></div>
  <div class="v3d-ui">
    <div class="v3d-views" role="group" aria-label="View"><button type="button" data-view="whole" aria-pressed="true">Buoy</button><button type="button" data-view="stack">All parts</button></div>
    <label class="v3d-slide"><span>Assembled</span><input class="v3d-explode" type="range" min="0" max="100" value="0" aria-label="Pull the parts apart" /><span>Apart</span></label>
  </div>
  <figcaption>Drag to turn it. Slide to see the parts in assembly order.</figcaption>
</figure>

## How I built it

The idea came from my blender cup. It sits upside down full of smoothie and doesn't leak: threads pull the lid down, a gasket seals, and a ledge stops it. The buoy uses all three.

<figure class="pair">
  <img src="/work/turtle-buoy-assets/cup-full.webp" alt="My NutriBullet cup full of smoothie ingredients, standing upside down on its threaded blade base without leaking"/>
  <img src="/work/turtle-buoy-assets/cup.webp" alt="The empty blender cup's threaded rim held up in front of the SolidWorks cutaway of the buoy"/>
  <figcaption>The blender cup, and the cup in front of the model.</figcaption>
</figure>

<figure class="wide">
  <img src="/work/turtle-buoy-assets/process.webp" alt="Four SolidWorks steps in a grid: the bottom shell wireframe with its flange and collar sketch, the dome's thin revolve sketch with the L-shaped flange, the tray's closed profile being revolved, and shaded cosmetic threads inside the dome ring"/>
  <figcaption>Bottom shell, dome, tray, and cosmetic threads. Each part is one sketch revolved around the same axis.</figcaption>
</figure>

The turtle shell came last: a hexagon and six spokes projected onto the dome with split lines, then colored face by face. It adds no material, so the mass stays the same.

## Staying dry

Face seals want 20 to 30 percent squeeze. I wrote that as global variables, so the groove sizes itself from the O-ring. Interference detection then checks the result: the only overlap in the whole assembly is the O-ring against the dome.

<div class="stats">
  <div class="focal"><b>447 mm³</b><p>O-ring squeeze found by interference detection. My hand calculation said about 447.</p></div>
  <div><b>2.25 × 4.2 mm</b><p>Groove depth and width, driven by equations.</p></div>
</div>

<figure class="wide">
  <img src="/work/turtle-buoy-assets/equations-groove.webp" alt="Left: the SolidWorks Global Variables table with oring_cs = 3, squeeze = 0.25, groove_d = 2.25, and groove_w = 4.20. Right: the groove sketch, whose width and depth are both driven by those equations."/>
  <figcaption>Four variables drive the groove. Change the O-ring and the groove resizes.</figcaption>
</figure>

<figure class="medium">
  <img src="/work/turtle-buoy-assets/interference.webp" alt="Interference Detection result: Interference1, 447.17 cubic millimeters, between the dome shell and the O-ring, shown as a red ring in the cutaway"/>
  <figcaption>The only interference is the designed squeeze.</figcaption>
</figure>

## Floating upright

The first mass check said 188 g because every part defaulted to the density of water. With real materials, the real weights of the board and battery, and a steel ballast disc, my hand calculation predicts it floats with the seam just above the water and rights itself when tipped. Testing that in real water is where I'd want the APC's help.

<div class="stats">
  <div class="focal"><b>250 g</b><p>Total mass, with a 32 g steel disc at the bottom.</p></div>
  <div><b>−9 mm</b><p>Center of mass below the sphere's center, so it rights itself.</p></div>
</div>

<figure class="medium">
  <img src="/work/turtle-buoy-assets/mass-numbers.webp" alt="SolidWorks Mass Properties of the buoy: mass 250.25 grams, center of mass Y = -9.17 mm"/>
  <figcaption>Mass Properties for the full assembly.</figcaption>
</figure>

<div id="the-drawings" style="scroll-margin-top:88px"></div>

## The drawings

<figure class="wide">
  <img src="/work/turtle-buoy-assets/drawing-1.webp" alt="Drawing sheet 1: front view, Section A-A, and a 4:1 detail of the O-ring groove with 4.2 and 2.25 dimensions"/>
  <figcaption>Front view, Section A-A, and a 4:1 detail of the seal. Laid out with AI assistance from my model; my native SolidWorks drawing is in progress.</figcaption>
</figure>

<div id="why-river" style="scroll-margin-top:88px"></div>

## Why the LA River

Since the EPA ruled the LA River navigable in 2010, two stretches open to kayakers each summer, including two and a half miles through Elysian Valley (<a href="https://www.latimes.com/travel/story/2022-07-14/kayak-los-angeles-river-elysian-valley-sepulveda-basin" target="_blank" rel="noopener">see the LA Times photos</a>). Paddlers decide whether to launch by looking at the water. The idea: text a turtle floating at the put-in, and it texts back what the river is doing.

<figure class="medium" aria-label="Schematic map of the Elysian Valley recreation zone: put-in at Rattlesnake Park on Fletcher Drive, the Taylor Yard bridge midway, and the take-out near the 5 freeway">
<svg viewBox="0 0 900 600" role="img" aria-hidden="true" style="width:100%;height:auto;font-family:inherit;background:#F4F4F2;border-radius:6px">
<path d="M 640 0 C 600 150, 470 210, 400 310 S 230 480, 150 600" fill="none" stroke="#DADAD6" stroke-width="16"/>
<text x="560" y="40" font-size="22" fill="#6E6E6B">I-5</text>
<path d="M 150 60 C 260 130, 330 200, 420 280 S 620 420, 760 560" fill="none" stroke="#7FA7C9" stroke-width="22" stroke-linecap="round"/>
<text x="470" y="245" font-size="24" fill="#002BBA" transform="rotate(38 470 245)">Los Angeles River</text>
<line x1="470" y1="290" x2="560" y2="360" stroke="#141414" stroke-width="6"/>
<text x="580" y="350" font-size="22" fill="#141414">Taylor Yard bridge</text>
<circle cx="176" cy="80" r="26" fill="#2E5034" stroke="#FFFFFF" stroke-width="5"/>
<text x="220" y="72" font-size="26" fill="#141414" font-weight="500">Put-in, turtle #1</text>
<text x="220" y="102" font-size="21" fill="#6E6E6B">Rattlesnake Park, Fletcher Dr</text>
<circle cx="740" cy="540" r="14" fill="#FFFFFF" stroke="#141414" stroke-width="4"/>
<text x="560" y="590" font-size="21" fill="#141414">Take-out near the 5</text>
<text x="30" y="585" font-size="18" fill="#6E6E6B">Schematic, not to scale</text>
</svg>
<figcaption>The Elysian Valley stretch, about 2.5 miles. Turtle #1 sits where everyone launches.</figcaption>
</figure>

### How it would work

Nothing here is built yet. v1 is the housing that would make it possible.

<div class="cols3">
  <div><h4>1. The turtle senses</h4><p>A water temperature probe through a sealed port, and a motion sensor that feels how much the buoy is rocking, a stand-in for how fast and rough the water is.</p></div>
  <div><h4>2. It reports in</h4><p>Every few minutes it sends readings over LoRa or cellular, since there's no WiFi in the river. A server adds the recreation zone's open or closed status.</p></div>
  <div><h4>3. You text it</h4><p>A paddler texts a phone number posted at the put-in. The reply comes back in plain words, something like "62°F and calm right now. The zone is open."</p></div>
</div>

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
