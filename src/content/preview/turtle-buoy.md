---
title: Turtle Buoy
slug: turtle-buoy
headline: "A sealed, floating housing for an Arduino, modeled in SolidWorks as the first step toward a turtle buoy you can text about the LA River."
context: "LACI Product Design Fellowship, Demo Day model, 2026"
year: "2026"
label: "CAD"
summary: "A waterproof, self-righting buoy housing modeled in SolidWorks."
hero: "/work/turtle-buoy-assets/closed.webp"
heroAlt: "The turtle buoy modeled in SolidWorks: a 100 mm sphere with a green scute-pattern dome and a sand-colored flange at the seam"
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
  - { skill: "Interaction design", text: "Framed the buoy as a river you can text, starting with paddlers in Elysian Valley" }
facts:
  - { label: "Project", value: "LACI Product Design Fellowship · Demo Day" }
  - { label: "Role", value: "Designer, solo" }
  - { label: "Duration", value: "1 weekend, Dec 2026" }
  - { label: "SolidWorks", value: "Revolve · Revolve-Thin · Global Variables · Revolved Cut · Split Line · Cosmetic Thread · Assembly · Interference Detection · Mass Properties · Override Mass · Section View · Drawings" }
  - { label: "Parts", value: "Bottom shell · Dome · 99.5 × 3 mm O-ring · Tray · Arduino MKR WiFi 1010 · 2000 mAh LiPo · Ø36 × 4 mm steel disc" }
---

## The question

LA has two stretches of river people can paddle. At the Elysian Valley put-in, a kayaker decides whether to go by looking at the water. I wanted to give them a way to ask: text a turtle floating at the launch, and it texts back what the river is doing. Before any of that, something has to live in the water. That housing is what I modeled.

<figure class="pair">
  <img src="/work/turtle-buoy-assets/cup.webp" alt="My NutriBullet blender cup held up in front of the SolidWorks cutaway of the buoy"/>
  <img src="/work/turtle-buoy-assets/cutaway.webp" alt="3/4 cutaway of the turtle buoy: scute-pattern dome, Arduino on its tray, battery under the tray, steel ballast at the bottom, orange O-ring at the seam"/>
  <figcaption>It started with my blender cup: threads pull the lid down, a gasket seals, a ledge stops it. The buoy uses all three.</figcaption>
</figure>

<div id="the-model" style="scroll-margin-top:88px"></div>

## The model

Seven parts, each sketched around one shared origin and revolved, so they drop into the assembly already lined up. The dome threads onto a collar and squeezes a stock O-ring. The flanges meet flat as a hard stop. A drop-in tray holds the board, with the battery taped under its floor, so the electronics lift out as one piece.

<figure class="pair portrait">
  <img src="/work/turtle-buoy-assets/exploded.webp" alt="Linear exploded view of the seven parts: dome, Arduino, tray, battery, steel disc, O-ring, bottom shell"/>
  <img src="/work/turtle-buoy-assets/ballast.webp" alt="The ballast sketch: an 18 by 4 mm rectangle placed 43 mm below the origin, revolved into a disc"/>
  <figcaption>The parts in assembly order, and the ballast sketch placed from the origin.</figcaption>
</figure>

## Staying dry

Face seals want 20 to 30 percent squeeze. I wrote that as global variables so the groove sizes itself from the O-ring: 2.25 mm deep, 4.2 mm wide. Linking the dimension snapped the sketch from 2.79 to 2.25. Interference detection then found one overlap in the whole assembly, O-ring against dome, 447 mm³. My hand calculation said about 447.

<figure class="trio row">
  <img src="/work/turtle-buoy-assets/globals.webp" alt="SolidWorks Global Variables: oring_cs 3, squeeze 0.25, groove_d 2.25, groove_w 4.20"/>
  <img src="/work/turtle-buoy-assets/groove-279.webp" alt="The groove sketch before linking: depth reads 2.79 while typing groove_d"/>
  <img src="/work/turtle-buoy-assets/groove-225.webp" alt="The groove sketch after linking: 4.20 wide and 2.25 deep, both driven by equations"/>
  <figcaption>Equations drive the groove. Change the O-ring and the seal updates.</figcaption>
</figure>

<figure class="wide">
  <img src="/work/turtle-buoy-assets/interference.webp" alt="Interference Detection: one result, dome shell versus O-ring, 447.17 cubic millimeters, shown as a red ring in the cutaway"/>
  <figcaption>The only interference is the designed squeeze.</figcaption>
</figure>

## Floating upright

The first mass check said 188 g because every part defaulted to the density of water. I set real materials, overrode the board and battery with their real weights, and made the ballast steel. Now it's 250 g with the center of mass 9 mm below center, so it sits with the seam just above the water and rights itself.

<figure class="wide stack">
  <img src="/work/turtle-buoy-assets/mass.webp" alt="Mass Properties of the assembly: 250.25 grams, center of mass Y = -9.17 mm"/>
  <img src="/work/turtle-buoy-assets/mass-viz.webp" alt="Assembly Visualization ranking parts by mass: steel ballast 32 g, bottom shell 73 g, dome 66 g, battery 38 g"/>
  <figcaption>250 g total. Assembly Visualization shows where the weight sits.</figcaption>
</figure>

## How I built it

<figure class="quad">
  <img src="/work/turtle-buoy-assets/shell-wire.webp" alt="Bottom shell wireframe with the flange and collar drawn as one L-shaped sketch"/>
  <img src="/work/turtle-buoy-assets/dome-sketch.webp" alt="Dome sketch: a thin revolve arc plus the L-shaped flange dimensioned 44.3, 58 and 5"/>
  <img src="/work/turtle-buoy-assets/tray.webp" alt="The tray as one closed 8-line profile being revolved"/>
  <img src="/work/turtle-buoy-assets/threads.webp" alt="Shaded cosmetic threads inside the dome's thread ring"/>
  <figcaption>Revolve and shell for the bottom, a thin revolve for the dome, one closed profile for the tray, and cosmetic threads. The real thread profile is a question for the fabrication team.</figcaption>
</figure>

The turtle shell came last: a hexagon and six spokes projected onto the dome with split lines, then colored face by face. It adds no material, so the mass and float numbers stay the same.

<div id="the-drawings" style="scroll-margin-top:88px"></div>

## The drawings

<figure class="wide stack">
  <img src="/work/turtle-buoy-assets/drawing-1.webp" alt="Drawing sheet 1: front view, Section A-A, and a 4:1 detail of the O-ring groove with 4.2 and 2.25 dimensions"/>
  <img src="/work/turtle-buoy-assets/drawing-2.webp" alt="Drawing sheet 2: linear exploded front view with balloons and a bill of materials"/>
  <img src="/work/turtle-buoy-assets/drawing-3.webp" alt="Drawing sheet 3: exploded isometric of the turtle buoy with six assembly steps"/>
  <figcaption>How it seals, what's inside, and how it goes together. Drawing package laid out with AI assistance from my model; my native SolidWorks drawing is in progress.</figcaption>
</figure>

## Next

If selected for Demo Day, I'd work with the fabrication team to design a real thread, print it, leak-test it, and check that it floats where the model says. Then the first sensor, a water temperature probe through a sealed gland, and the first text from the river.
