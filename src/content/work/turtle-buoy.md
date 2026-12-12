---
title: Turtle Buoy
slug: turtle-buoy
headline: "A turtle-shaped buoy: a waterproof, floating home for sensors in the LA River."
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
  - { lead: "The question.", text: "Ocean buoys tell surfers and boaters what the water is doing. What if the LA River had them too?" }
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

I've been curious about how to keep electronics dry in water, and how public data can help people make decisions. The <a href="https://laci.org/" target="_blank" rel="noopener">LACI</a> Product Design Fellowship ends with an individual SolidWorks project, so I used mine to explore both. El Niño is here this winter, one of the strongest on record, and most LA River data is built for agencies, not the people along it.

I already rely on sensors like this. Before I surf, I check <a href="https://medium.com/surfline-labs/surf-forecast-accuracy-b563605f104c" target="_blank" rel="noopener">Surfline</a> and <a href="https://www.ndbc.noaa.gov/" target="_blank" rel="noopener">offshore buoy data</a>. The river has nothing like that. This buoy is the first step: a sealed, upright housing for electronics and sensors that collect river data to help people make decisions.

<details class="fold-section">
<summary>Concept inspiration</summary>

<figure class="wide">
  <div class="inspo">
    <div><img src="/work/turtle-buoy-assets/inspo-pool-toy.webp" alt="A red treasure-chest pool toy floating underwater with keys and trinkets sinking below it"/><h4>Waterproof housing and materials</h4><p>I first thought about designing a pool toy, which raised the question of keeping things dry in water.</p></div>
    <div><img src="/work/turtle-buoy-assets/inspo-surf-data.webp" alt="A yellow CDIP wave buoy in the ocean beside a Surfline surf report"/><h4>How people engage with data</h4><p>I check Surfline and offshore buoy data to decide whether, and where, I surf.</p></div>
    <div><img src="/work/turtle-buoy-assets/inspo-la-river.webp" alt="The LA River on a calm day, and the same river flooded with fast brown water"/><h4>The LA River and El Niño</h4><p>Storms already flood it, and El Niño is here. What would people along it want to know?</p></div>
  </div>
  <figcaption>Photos: <a href="https://goliathgames.us/?p=7291" target="_blank" rel="noopener">Wahu Mystery Key Treasure Challenge, Goliath Games</a> / wave buoy, <a href="https://cdip.ucsd.edu/" target="_blank" rel="noopener">CDIP, Scripps</a> / surf report, <a href="https://www.surfline.com/" target="_blank" rel="noopener">Surfline</a> / LA River calm and flooding, <a href="https://www.theguardian.com/us-news/2024/feb/06/los-angeles-river-pictures-rain-storms-flooding" target="_blank" rel="noopener">The Guardian</a>.</figcaption>
</figure>

</details>

<figure class="wide">
  <div class="storyboard">
    <img src="/work/turtle-buoy-assets/tx-person.webp" alt="Concept illustration: a person at home by the window, checking their phone before heading out"/>
    <div class="chat" role="img" aria-label="Text thread: the person asks how the river is this morning, and the turtle replies that flow is low and steady, the rec zone at Elysian Valley is open today, and it is good to launch a kayak.">
      <p class="q">How's the river this morning?</p>
      <div class="a"><img src="/work/turtle-buoy-assets/tx-avatar.webp" alt=""/><p>Flow is low and steady, and the rec zone at Elysian Valley is open today. Good to launch your kayak.</p></div>
    </div>
    <img src="/work/turtle-buoy-assets/tx-river.webp" alt="Concept illustration: the turtle buoy floating in the LA River, sending a signal"/>
  </div>
  <figcaption>Imagined scenario: anyone can ask the river how it's doing and make their own call.</figcaption>
</figure>

<div id="the-model" style="scroll-margin-top:88px"></div>

## The model

There are seven parts, each modeled on its own in SolidWorks and then put together in an assembly. The dome threads onto a collar and squeezes a stock O-ring until the flanges meet flat. The board sits on a drop-in tray with the battery taped underneath, so the electronics lift out together.

**Key decisions**

- **Flanges meet flat as a hard stop,** so the O-ring gets the same squeeze every time, no matter how hard someone twists.
- **Threads instead of screws,** so it opens by hand to swap the battery, with fewer parts to lose.
- **A drop-in tray,** so the electronics come out without disturbing the seal.
- **Steel ballast at the bottom,** so the center of mass sits low and it rights itself.

<figure class="wide">
  <video src="/work/turtle-buoy-assets/explode-loop.mp4" poster="/work/turtle-buoy-assets/explode-loop-poster.webp" autoplay muted loop playsinline aria-label="The buoy pulls apart into its seven parts, labeled: dome with turtle shell, Arduino MKR WiFi 1010, drop-in tray, LiPo battery, steel ballast disc, O-ring, and bottom shell. Then it closes back up." style="width:100%;height:auto;display:block;border-radius:6px"></video>
  <figcaption>The seven parts, in assembly order.</figcaption>
</figure>

## How I built it

The idea came from my blender cup. I can leave it upside down full of smoothie and it doesn't leak. The two pieces thread together and squeeze an O-ring that sits in one of them, and a ledge keeps it from going too far.

<figure class="pair natural">
  <img src="/work/turtle-buoy-assets/cup-parts.webp" alt="The blender cup taken apart: the cup with threads on its rim and a ledge below them, the O-ring, and the lid"/>
  <img src="/work/turtle-buoy-assets/cup.webp" alt="The empty blender cup's threaded rim held up in front of the SolidWorks cutaway of the buoy"/>
  <figcaption>The cup taken apart: threads on the rim, the O-ring, and the lid. Then the cup in front of the model.</figcaption>
</figure>

<figure class="wide">
  <img src="/work/turtle-buoy-assets/process.webp" alt="Four SolidWorks steps in a grid: the bottom shell wireframe with its flange and collar sketch, the dome's thin revolve sketch with the L-shaped flange, the tray's closed profile being revolved, and shaded cosmetic threads inside the dome ring"/>
  <figcaption>Bottom shell, dome, tray, and cosmetic threads. Each part is one sketch revolved around the same axis.</figcaption>
</figure>

I did the turtle shell last: a hexagon and six spokes projected onto the dome with split lines, then colored face by face. It adds no material, so the mass didn't change.

## Staying dry

I sized the O-ring groove using the <a href="https://www.parker.com/us/en/divisions/o-ring-and-engineered-seals-division/resources/oring-ehandbook.html" target="_blank" rel="noopener">Parker O-Ring Handbook</a>'s guidance for face seals: about 25% squeeze. I put that into global variables so the groove sizes itself off the O-ring, which came out to 2.25 mm deep and 4.2 mm wide. Then I ran interference detection. The only overlap in the whole assembly is the O-ring against the dome, 447 mm³, and that lines up with my hand calculation.

<figure class="wide">
  <img src="/work/turtle-buoy-assets/equations-groove.webp" alt="Left: the SolidWorks Global Variables table with oring_cs = 3, squeeze = 0.25, groove_d = 2.25, and groove_w = 4.20. Right: the groove sketch, whose width and depth are both driven by those equations."/>
  <figcaption>Four variables drive the groove. Change the O-ring and the groove resizes.</figcaption>
</figure>

<figure class="medium">
  <svg viewBox="0 0 500 176" width="500" height="176" role="img" aria-label="Animation: with the lid open, the 3 mm O-ring sticks 0.75 mm above the 2.25 mm groove. When the lid closes it squeezes the ring 0.75 mm, which is 25 percent, and the ring spreads sideways into the 4.2 mm wide groove." style="display:block; width:100%; height:auto; max-width:560px; margin:0 auto; background:#FAF8F3; border-radius:12px;"><text x="20" y="36" font-size="20" font-weight="500" fill="#141414">Lid open<animate attributeName="opacity" dur="5s" repeatCount="indefinite" keyTimes="0;0.25;0.4;0.75;0.9;1" values="1;1;0;0;1;1" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1"/></text><text x="20" y="36" font-size="20" font-weight="500" fill="#141414" opacity="0">Lid closed<animate attributeName="opacity" dur="5s" repeatCount="indefinite" keyTimes="0;0.25;0.4;0.75;0.9;1" values="0;0;1;1;0;0" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1"/></text><rect x="14" y="100" width="146" height="62" fill="#D9D6CB"/><rect x="40" y="100" width="92.4" height="49.5" fill="#FAF8F3" stroke="#8C8A82" stroke-width="1"/><rect x="14" y="56" width="146" height="22" fill="#8C8A82" rx="2"><animate attributeName="y" dur="5s" repeatCount="indefinite" keyTimes="0;0.25;0.4;0.75;0.9;1" values="56;56;78;78;56;56" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1"/></rect><ellipse cx="86.2" cy="116.5" rx="33" ry="33" fill="#141414"><animate attributeName="cy" dur="5s" repeatCount="indefinite" keyTimes="0;0.25;0.4;0.75;0.9;1" values="116.5;116.5;124.75;124.75;116.5;116.5" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1"/><animate attributeName="rx" dur="5s" repeatCount="indefinite" keyTimes="0;0.25;0.4;0.75;0.9;1" values="33;33;44;44;33;33" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1"/><animate attributeName="ry" dur="5s" repeatCount="indefinite" keyTimes="0;0.25;0.4;0.75;0.9;1" values="33;33;24.75;24.75;33;33" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1"/></ellipse><g><animate attributeName="opacity" dur="5s" repeatCount="indefinite" keyTimes="0;0.25;0.4;0.75;0.9;1" values="1;1;0;0;1;1" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1"/><line x1="144" y1="83.5" x2="144" y2="100" stroke="#2B63C2" stroke-width="2"/><line x1="139" y1="83.5" x2="149" y2="83.5" stroke="#2B63C2" stroke-width="2"/><line x1="139" y1="100" x2="149" y2="100" stroke="#2B63C2" stroke-width="2"/></g><text x="190" y="72" font-size="18" fill="#3C3B37">Ring: 3 mm thick</text><text x="190" y="98" font-size="18" fill="#3C3B37">Groove: 2.25 mm deep</text><text x="190" y="128" font-size="18" fill="#2B63C2">0.75 mm sticks up<animate attributeName="opacity" dur="5s" repeatCount="indefinite" keyTimes="0;0.25;0.4;0.75;0.9;1" values="1;1;0;0;1;1" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1"/></text><text x="190" y="128" font-size="18" fill="#2B63C2" opacity="0">Squeezed 0.75 mm (25%)<animate attributeName="opacity" dur="5s" repeatCount="indefinite" keyTimes="0;0.25;0.4;0.75;0.9;1" values="0;0;1;1;0;0" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1"/></text><text x="190" y="154" font-size="18" fill="#3C3B37" opacity="0">Spreads into the 4.2 mm width<animate attributeName="opacity" dur="5s" repeatCount="indefinite" keyTimes="0;0.25;0.4;0.75;0.9;1" values="0;0;1;1;0;0" calcMode="spline" keySplines="0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1;0 0 1 1"/></text></svg>
  <figcaption>Lid open, the 3 mm ring sticks up 0.75 mm. Lid closed, it squeezes 25% and spreads into the groove.</figcaption>
</figure>

<figure class="medium">
  <img src="/work/turtle-buoy-assets/interference.webp" alt="Interference Detection result: Interference1, 447.17 cubic millimeters, between the dome shell and the O-ring, shown as a red ring in the cutaway"/>
  <figcaption>The only interference is the designed squeeze.</figcaption>
</figure>

## Floating upright

With real materials, the real weights of the board and battery, and a 32 g steel disc at the bottom, it comes to 250 g with the center of mass 9 mm below center. By my hand calculation it should float with the seam just above the water and right itself if it tips.

<figure class="wide">
  <img src="/work/turtle-buoy-assets/mass.webp" alt="SolidWorks Mass Properties dialog for the buoy assembly (250.25 grams, center of mass Y = -9.17 mm) next to the cutaway model showing the steel ballast disc at the bottom"/>
  <figcaption>Mass Properties next to the cutaway. The steel disc at the bottom pulls the center of mass down.</figcaption>
</figure>

<div id="the-drawings" style="scroll-margin-top:88px"></div>

## The drawings

<figure class="pair natural">
  <img src="/work/turtle-buoy-assets/drawing-1.webp" alt="Drawing sheet 1: front view, Section A-A, and a 4:1 detail of the O-ring groove with 4.2 and 2.25 dimensions"/>
  <img src="/work/turtle-buoy-assets/drawing-2.webp" alt="Drawing sheet 2: exploded front view of all seven parts with numbered balloons, and a bill of materials listing bottom shell, dome shell, O-ring, tray, MKR WiFi 1010, LiPo battery, and ballast disc"/>
  <figcaption>Sheet 1: front view, Section A-A, and a 4:1 detail of the seal. Sheet 2: exploded view with balloons and a bill of materials. Both laid out with AI assistance from my model; my native SolidWorks drawings are in progress.</figcaption>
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

## Where the APC can help

LACI's Advanced Prototyping Center (APC) is where I'd take this next. I'd want their advice on housing electronics in water, like condensation and sealing cable entries, and to start small: print the shells, float them, and dunk them.

<div class="cols3" style="grid-template-columns:1fr 1fr">
  <div><h4>1. Real threads</h4><p>The model only has cosmetic threads. Prototype a printable profile, pitch, and clearance that squeezes the O-ring.</p></div>
  <div><h4>2. Material and print sealing</h4><p>Is ABS right for sun and river water, and how do we make a printed shell watertight?</p></div>
  <div><h4>3. Float test</h4><p>Put the steel ballast in real water and check it floats upright where the model predicts: 250 g, center of mass 9 mm low.</p></div>
  <div><h4>4. Leak testing</h4><p>Prove it stays dry before any electronics go in, starting with a paper towel inside and a dunk tank.</p></div>
  <div><h4>5. Signal through the shell</h4><p>Can the data get out through plastic and water, and reach the shore?</p></div>
</div>

After that I'd add the first sensor and get the first reading from the river.

## What I learned

- **How O-rings work.** They only seal when squeezed the right amount, so I sized the groove around the O-ring with equations.
- **Using the origin on purpose.** All seven parts share one origin and axis, so mating them was just lining up planes.
- **Split lines take patience.** Getting the turtle shell lines onto the outside of the dome took several tries and taught me how projection direction works.
- **Checking the inputs.** Mass properties said 188 g until I set real materials and weights. Then it showed me the center of mass and how much steel I needed.
