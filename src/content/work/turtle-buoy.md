---
title: Turtle Buoy
slug: turtle-buoy
headline: "A turtle-shaped buoy that keeps electronics dry and floats upright, built as the base for river sensors."
context: "LACI Product Design Fellowship, Demo Day model, 2026"
year: "2026"
order: 1.5
featured: true
label: "CAD and waterproofing"
summary: "A river buoy that keeps sensors dry."
hero: "/work/turtle-buoy-assets/closed.webp"
card: "/work/turtle-buoy-assets/hero-loop-poster.webp"
cardVideo: "/work/turtle-buoy-assets/hero-loop.mp4"
heroVideo: "/work/turtle-buoy-assets/hero-loop.mp4"
heroPoster: "/work/turtle-buoy-assets/hero-loop-poster.webp"
heroAlt: "The closed turtle buoy floating in water in an isometric view, then a section plane sweeps in from the side to open it, showing the Arduino on its tray, the battery, the steel ballast and the O-ring at the seam"
jumps:
  - { label: "Skip to where it could go", to: "why-river" }
  - { label: "Skip to the drawings", to: "the-drawings" }
short:
  - { lead: "The question.", text: "What if the LA River had its own buoys, like the ocean does?" }
  - { lead: "What I built.", text: "A sealed, floating housing for an Arduino and battery, modeled in SolidWorks and checked with interference detection and mass properties." }
skills: [CAD, Seal and ballast, Interaction design]
contributions:
  - { skill: "CAD", text: "Modeled 7 parts and an assembly in SolidWorks: revolves, equations, split lines, cosmetic threads, drawings" }
  - { skill: "Seal and ballast", text: "Sized an O-ring seal from squeeze guidelines and set steel ballast so it floats upright" }
  - { skill: "Interaction design", text: "Sketched ways the river could talk back: a text reply for kayakers or open data for river groups" }
facts:
  - { label: "Project", value: "LACI Product Design Fellowship · Demo Day" }
  - { label: "Role", value: "Designer, solo" }
  - { label: "Duration", value: "1 weekend, Dec 2026" }
  - { label: "SolidWorks", value: "Revolve · Global Variables · Revolved Cut · Split Line · Cosmetic Thread · Assembly · Interference Detection · Mass Properties · Override Mass · Section View · Drawings" }
  - { label: "Parts", value: "Bottom and top shell · O-ring · Tray · Arduino · LiPo battery · Steel disc" }
---

## Why I made it

I've been curious about how to keep electronics dry in water, and how public data can help people make decisions. The <a href="https://laci.org/" target="_blank" rel="noopener">LACI</a> Product Design Fellowship ends with an individual SolidWorks project, so I used mine to explore both. This winter's El Niño could be one of the strongest on record, and most LA River data is built for agencies, not the people along it.

I already rely on sensors like this. Before I surf, I check <a href="https://medium.com/surfline-labs/surf-forecast-accuracy-b563605f104c" target="_blank" rel="noopener">Surfline</a> and <a href="https://www.ndbc.noaa.gov/" target="_blank" rel="noopener">offshore buoy data</a>. The river has nothing like that. This buoy is the first step: a sealed, upright housing for electronics and sensors that collect river data to help people make decisions.

<div id="the-model" style="scroll-margin-top:88px"></div>

## The model

There are seven parts. I sketched each one around the same origin and revolved it, so they dropped into the assembly already lined up. The dome threads onto a collar and squeezes a stock O-ring until the flanges meet flat. The board sits on a drop-in tray with the battery taped underneath, so the electronics lift out together.

<figure class="v3d-fig wide">
  <div class="v3d" data-model="buoy" data-src="/work/turtle-buoy-assets/buoy.glb"><canvas aria-label="3D model of the turtle buoy. Drag to turn it, and use the slider to pull the parts apart."></canvas><p class="v3d-load">Loading the 3D model…</p><span class="v3d-part" hidden></span></div>
  <div class="v3d-ui">
    <div class="v3d-views" role="group" aria-label="View"><button type="button" data-view="whole" aria-pressed="true">Buoy</button><button type="button" data-view="stack">All parts</button></div>
    <label class="v3d-slide"><span>Assembled</span><input class="v3d-explode" type="range" min="0" max="100" value="0" aria-label="Pull the parts apart" /><span>Apart</span></label>
  </div>
  <figcaption>Drag to turn it. Slide to see the parts in assembly order.</figcaption>
</figure>

## How I built it

The idea came from my blender cup. I can leave it upside down full of smoothie and it doesn't leak. The two pieces thread together and squeeze an O-ring that sits in one of them, and a ledge keeps it from going too far.

<figure class="pair">
  <img src="/work/turtle-buoy-assets/cup-full.webp" alt="My NutriBullet cup full of smoothie ingredients, standing upside down on its threaded blade base without leaking"/>
  <img src="/work/turtle-buoy-assets/cup.webp" alt="The empty blender cup's threaded rim held up in front of the SolidWorks cutaway of the buoy"/>
  <figcaption>The blender cup, and the cup in front of the model.</figcaption>
</figure>

<figure class="wide">
  <img src="/work/turtle-buoy-assets/process.webp" alt="Four SolidWorks steps in a grid: the bottom shell wireframe with its flange and collar sketch, the dome's thin revolve sketch with the L-shaped flange, the tray's closed profile being revolved, and shaded cosmetic threads inside the dome ring"/>
  <figcaption>Bottom shell, dome, tray, and cosmetic threads. Each part is one sketch revolved around the same axis.</figcaption>
</figure>

I did the turtle shell last. It's a hexagon and six spokes projected onto the dome with split lines, then colored face by face. Getting the split lines to land on the outside of the dome took me a few tries. It doesn't add any material, so the mass didn't change.

## Staying dry

Face seals want about 20 to 30 percent squeeze. I put that into global variables so the groove sizes itself off the O-ring, which came out to 2.25 mm deep and 4.2 mm wide. Then I ran interference detection. The only overlap in the whole assembly is the O-ring against the dome, 447 mm³, and that lines up with my hand calculation.

<figure class="wide">
  <img src="/work/turtle-buoy-assets/equations-groove.webp" alt="Left: the SolidWorks Global Variables table with oring_cs = 3, squeeze = 0.25, groove_d = 2.25, and groove_w = 4.20. Right: the groove sketch, whose width and depth are both driven by those equations."/>
  <figcaption>Four variables drive the groove. Change the O-ring and the groove resizes.</figcaption>
</figure>

<figure class="medium">
  <img src="/work/turtle-buoy-assets/interference.webp" alt="Interference Detection result: Interference1, 447.17 cubic millimeters, between the dome shell and the O-ring, shown as a red ring in the cutaway"/>
  <figcaption>The only interference is the designed squeeze.</figcaption>
</figure>

## Floating upright

My first mass check said 188 g, because every part was still set to the density of water. Once I set real materials, added the real weights of the board and battery, and put a 32 g steel disc at the bottom, it came to 250 g with the center of mass 9 mm below center. By my hand calculation it should float with the seam just above the water and right itself if it tips. I haven't tested that in real water yet, and that's where I'd want the APC's help.

<figure class="wide">
  <img src="/work/turtle-buoy-assets/mass.webp" alt="SolidWorks Mass Properties dialog for the buoy assembly (250.25 grams, center of mass Y = -9.17 mm) next to the cutaway model showing the steel ballast disc at the bottom"/>
  <figcaption>Mass Properties next to the cutaway. The steel disc at the bottom pulls the center of mass down.</figcaption>
</figure>

<div id="the-drawings" style="scroll-margin-top:88px"></div>

## The drawings

<figure class="wide">
  <img src="/work/turtle-buoy-assets/drawing-1.webp" alt="Drawing sheet 1: front view, Section A-A, and a 4:1 detail of the O-ring groove with 4.2 and 2.25 dimensions"/>
  <figcaption>Front view, Section A-A, and a 4:1 detail of the seal. Laid out with AI assistance from my model; my native SolidWorks drawing is in progress.</figcaption>
</figure>

<div id="why-river" style="scroll-margin-top:88px"></div>

## Where it could go

Others are already doing parts of this. In New York, <a href="https://www.floodnet.nyc/" target="_blank" rel="noopener">FloodNet</a> puts low-cost, open-source sensors on flood-prone streets and shares the readings on a public dashboard. In Paris, researchers built a <a href="https://www.euronews.com/green/2021/09/04/swimming-in-sewage-how-can-we-fix-europe-s-smelly-rivers" target="_blank" rel="noopener">sensor buoy that checks bacteria in the Seine</a>, and the city's swimming spots now fly flags based on water quality.

I'd start on the Elysian Valley stretch of the LA River, where <a href="https://www.latimes.com/travel/story/2022-07-14/kayak-los-angeles-river-elysian-valley-sepulveda-basin" target="_blank" rel="noopener">kayakers launch each summer</a>. The water is calm there, so it's a good place to test the sensors and see whether people care what the river reports. Later it could sit by river surf waves like the <a href="https://www.muenchen.de/en/sights/eisbach-surferwelle" target="_blank" rel="noopener">Eisbach in Munich</a> or <a href="https://bendparksandrec.org/bend-whitewater-park/" target="_blank" rel="noopener">Bend, Oregon</a>, where the wave depends on the flow.

### One shell, different insides

The shell, seal, and ballast stay the same. What goes inside depends on who it's for.

<div class="cols3" style="grid-template-columns:1fr 1fr">
  <div><h4>Paddle buoy</h4><p><b>For kayakers.</b> Is it cold? Is it rough? A temperature probe and a motion sensor.</p></div>
  <div><h4>Wave buoy</h4><p><b>For river surfers.</b> Is the wave working? Flow readings, paired with a nearby gauge.</p></div>
  <div><h4>Storm buoy</h4><p><b>For people near the banks.</b> Is the river rising? Paired with a level sensor mounted on a bridge.</p></div>
  <div><h4>River health buoy</h4><p><b>For river groups.</b> Is the water clean? Turbidity and conductivity sensors.</p></div>
</div>

Every version also carries a humidity sensor inside the shell, to answer one more question: is it still dry? Readings would go out every few minutes over LoRa or cellular.

## What I learned

- **How O-rings actually work.** I didn't know much about them going in. The ring only seals if it's squeezed the right amount, so the groove has to be sized around it. That's why I drove the groove from the O-ring with equations.
- **Using the origin on purpose.** I sketched all seven parts around the same origin and axis, so mating them was simple: line up the front, top, and right planes, and each part drops into place.
- **Mass properties, and checking the inputs.** It said 188 g until I set real materials and the real weights of the board and battery. Once those were right, it showed me where the center of mass was and how much steel I needed at the bottom.

## Where the APC can help

LACI's Advanced Prototyping Center (APC) is where I'd take this next. Right now it's a model, and I'd want the APC's advice on best practices for housing electronics outdoors in water, like handling condensation and sealing where cables come through. The first experiment I'd run is small. Print the shells, dunk them to test the seal, and float the whole thing to see if the ballast works the way the model says.

<div class="cols3" style="grid-template-columns:1fr 1fr">
  <div><h4>1. Leak testing</h4><p>Prove it stays dry before any electronics go in, starting with a paper towel inside and a dunk tank.</p></div>
  <div><h4>2. Material and print sealing</h4><p>Is ABS right for sun and river water, and how do we make a printed shell watertight?</p></div>
  <div><h4>3. Real threads</h4><p>The model only has cosmetic threads. Prototype a printable profile, pitch, and clearance that squeezes the O-ring.</p></div>
  <div><h4>4. Float test</h4><p>Put the steel ballast in real water and check it floats upright where the model predicts: 250 g, center of mass 9 mm low.</p></div>
</div>

After that I'd add the first sensor and get the first reading from the river.
