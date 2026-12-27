---
title: Toilet Paper Elevator
slug: toilet-paper-elevator
headline: "An e-ink screen above the toilet paper that turns a household's use into an elevator ride past landmarks."
context: "Personal project, 2026"
order: 1
year: "2026"
featured: true
label: "Physical computing and fabrication"
summary: "Toilet paper use, measured in landmarks."
tocLabels:
  "A daily habit nobody in the house ever sees": "The habit"
  "Measuring the roll in feet climbed": "Why an elevator"
  "Designing the display": "The display"
  "Magnets in the roll count every square": "How it counts"
  "Modeling and printing the pod": "Modeling the pod"
  "Visitors got curious and started talking": "What happened"
cardVideo: "/work/tpe-assets/card-loop.mp4"
hero: "/work/tpe-assets/hero-wall.webp"
card: "/work/tpe-assets/card-still.webp"
heroVideo: "/work/tpe-assets/how-it-works.mp4"
heroPoster: "/work/tpe-assets/how-it-works-poster.jpg"
heroAlt: "A new roll goes on, the e-ink screen climbs from 4 ft to 44 ft, then arrives at the Hollywood Sign and moves on past the Statue of Liberty and the Eiffel Tower"
jumps:
  - { label: "Skip to how it works", to: "how-it-works" }
  - { label: "Why an elevator", to: "why-an-elevator" }
short:
  - { lead: "The question.", text: "How do you make an invisible, private, slightly taboo habit visible, without making anyone in the house feel watched?" }
  - { lead: "What I built.", text: "A sleeve inside the roll counts every square. A quiet e-ink screen above the holder turns the total into a climb: 4 ft up, next stop, the Hollywood Sign." }
skills: [Physical computing, Fabrication, Interaction design]
contributions:
  - { skill: "Physical computing", text: "Wired the Hall effect sensor, e-paper screen, and LiPo to an Arduino and wrote the counting code" }
  - { skill: "Fabrication", text: "Modeled the pod, sleeve, and raceway in Fusion 360, test-printed the fits, and iterated the wire housing five times" }
  - { skill: "Interaction design", text: "Designed the screens and the states between them, then tested them with people" }
facts:
  - { label: "Project", value: "Personal project" }
  - { label: "Role", value: "Designer and builder, solo" }
  - { label: "Duration", value: "14-day sprint, 2026" }
  - { label: "Stack", value: "Arduino MKR · Hall effect sensor · Waveshare 4.2\" e-paper · 3.7V LiPo" }
  - { label: "Tools", value: "Arduino IDE · Fusion 360 · Prusa MK3S" }
---

## A daily habit nobody in the house ever sees

The bathroom is one of the few idle spaces left in a day. We sit and wait, or reach for our phone. Everyone in a home uses toilet paper there every day, and nobody sees how much. I wanted to make that habit visible and a little playful, in the one room where people least want to feel observed.

<figure class="wide tpe-mech" aria-label="Animation: the roll turns, its four magnets pass the Hall sensor, the square count climbs, and the e-paper screen updates from ground floor to the Hollywood Sign">
  <div class="m-stage">
    <div class="m-roll-wrap">
      <svg viewBox="0 0 340 290" role="img" aria-hidden="true"></svg>
      <p class="m-legend"><span><i class="lg-sensor"></i>Hall sensor</span><span><i class="lg-mag"></i>4 magnets in the sleeve</span></p>
      <p class="m-later" hidden>Months later</p>
      <dl class="m-read"><div><dt>Squares</dt><dd data-k="squares">0</dd></div><div><dt>Feet up</dt><dd data-k="feet">0</dd></div></dl>
    </div>
    <div class="m-screen"><div class="m-bezel"><img src="/work/tpe-assets/screen-g.png" alt="" /><span class="m-flash"></span></div></div>
  </div>
  <figcaption>Each magnet that passes the sensor counts a square, and squares become feet climbed.</figcaption>
</figure>
<script src="/work/tpe-assets/mechanism.js" defer></script>

Because it's such a private room, I gave myself a few rules from the start. The display had to count for the whole household, stay anonymous, and never single anyone out or ask for attention. It also couldn't preach about sustainability, because that would turn a curious object into a lecture.

Those rules decided what got cut. The first thing to go was a per-session trip summary. It was interesting data, and exactly the kind that makes someone feel watched.

<div id="why-an-elevator" style="scroll-margin-top:88px"></div>

## Measuring the roll in feet climbed

A first version measured miles from City Hall to the Santa Monica Pier, but a household barely moved the needle. Height moves every day, so the screen climbs from the ground floor past eighteen landmarks, from the <span class="peek" tabindex="0">Hollywood Sign<span class="peek-pics" aria-hidden="true"><img src="/work/tpe-assets/screens/arrival-00.webp" alt="" loading="lazy" /></span></span> to the <span class="peek" tabindex="0">Eiffel Tower<span class="peek-pics" aria-hidden="true"><img src="/work/tpe-assets/screens/arrival-12.webp" alt="" loading="lazy" /></span></span> to the <span class="peek" tabindex="0">Burj Khalifa<span class="peek-pics" aria-hidden="true"><img src="/work/tpe-assets/screens/arrival-17.webp" alt="" loading="lazy" /></span></span>.

<figure class="ba ride-top">
  <div class="ba-col">
    <span class="ba-tag">Squares become feet become floors</span>
    <div class="ba-diagram"><img src="/work/tpe-assets/roll-vs-floors.svg" alt="Diagram: one roll feeds a line straight up to 98 ft, beside a 10-floor building of the same height"/></div>
    <p class="ba-note">One roll unrolls to about 98 ft, roughly 10 floors. Every square pulled lifts the household a little higher.</p>
  </div>
  <div class="ba-col">
    <span class="ba-tag">Ride the climb</span>
    <div class="flip" data-frames='[{"src": "/work/tpe-assets/screens/climb-00.webp", "kind": "climb", "label": "Ground floor"}, {"src": "/work/tpe-assets/screens/climb-01.webp", "kind": "climb", "label": "Climbing to Hollywood Sign"}, {"src": "/work/tpe-assets/screens/arrival-00.webp", "kind": "arrival", "label": "Now arriving: Hollywood Sign"}, {"src": "/work/tpe-assets/screens/climb-02.webp", "kind": "climb", "label": "Climbing to Christ the Redeemer"}, {"src": "/work/tpe-assets/screens/arrival-01.webp", "kind": "arrival", "label": "Now arriving: Christ the Redeemer"}, {"src": "/work/tpe-assets/screens/climb-03.webp", "kind": "climb", "label": "Climbing to Colosseum"}, {"src": "/work/tpe-assets/screens/arrival-02.webp", "kind": "arrival", "label": "Now arriving: Colosseum"}, {"src": "/work/tpe-assets/screens/climb-04.webp", "kind": "climb", "label": "Climbing to Leaning Tower of Pisa"}, {"src": "/work/tpe-assets/screens/arrival-03.webp", "kind": "arrival", "label": "Now arriving: Leaning Tower of Pisa"}, {"src": "/work/tpe-assets/screens/climb-05.webp", "kind": "climb", "label": "Climbing to Taj Mahal"}, {"src": "/work/tpe-assets/screens/arrival-04.webp", "kind": "arrival", "label": "Now arriving: Taj Mahal"}, {"src": "/work/tpe-assets/screens/climb-06.webp", "kind": "climb", "label": "Climbing to Statue of Liberty"}, {"src": "/work/tpe-assets/screens/arrival-05.webp", "kind": "arrival", "label": "Now arriving: Statue of Liberty"}, {"src": "/work/tpe-assets/screens/climb-07.webp", "kind": "climb", "label": "Climbing to Big Ben"}, {"src": "/work/tpe-assets/screens/arrival-06.webp", "kind": "arrival", "label": "Now arriving: Big Ben"}, {"src": "/work/tpe-assets/screens/climb-08.webp", "kind": "climb", "label": "Climbing to Motherland Monument"}, {"src": "/work/tpe-assets/screens/arrival-07.webp", "kind": "arrival", "label": "Now arriving: Motherland Monument"}, {"src": "/work/tpe-assets/screens/climb-09.webp", "kind": "climb", "label": "Climbing to Great Pyramid of Giza"}, {"src": "/work/tpe-assets/screens/arrival-08.webp", "kind": "arrival", "label": "Now arriving: Great Pyramid of Giza"}, {"src": "/work/tpe-assets/screens/climb-10.webp", "kind": "climb", "label": "Climbing to Washington Monument"}, {"src": "/work/tpe-assets/screens/arrival-09.webp", "kind": "arrival", "label": "Now arriving: Washington Monument"}, {"src": "/work/tpe-assets/screens/climb-11.webp", "kind": "climb", "label": "Climbing to Space Needle"}, {"src": "/work/tpe-assets/screens/arrival-10.webp", "kind": "arrival", "label": "Now arriving: Space Needle"}, {"src": "/work/tpe-assets/screens/climb-12.webp", "kind": "climb", "label": "Climbing to Golden Gate Bridge"}, {"src": "/work/tpe-assets/screens/arrival-11.webp", "kind": "arrival", "label": "Now arriving: Golden Gate Bridge"}, {"src": "/work/tpe-assets/screens/climb-13.webp", "kind": "climb", "label": "Climbing to Eiffel Tower"}, {"src": "/work/tpe-assets/screens/arrival-12.webp", "kind": "arrival", "label": "Now arriving: Eiffel Tower"}, {"src": "/work/tpe-assets/screens/climb-14.webp", "kind": "climb", "label": "Climbing to Empire State Building"}, {"src": "/work/tpe-assets/screens/arrival-13.webp", "kind": "arrival", "label": "Now arriving: Empire State Building"}, {"src": "/work/tpe-assets/screens/climb-15.webp", "kind": "climb", "label": "Climbing to One World Trade Center"}, {"src": "/work/tpe-assets/screens/arrival-14.webp", "kind": "arrival", "label": "Now arriving: One World Trade Center"}, {"src": "/work/tpe-assets/screens/climb-16.webp", "kind": "climb", "label": "Climbing to Lotte World Tower"}, {"src": "/work/tpe-assets/screens/arrival-15.webp", "kind": "arrival", "label": "Now arriving: Lotte World Tower"}, {"src": "/work/tpe-assets/screens/climb-17.webp", "kind": "climb", "label": "Climbing to Shanghai Tower"}, {"src": "/work/tpe-assets/screens/arrival-16.webp", "kind": "arrival", "label": "Now arriving: Shanghai Tower"}, {"src": "/work/tpe-assets/screens/climb-18.webp", "kind": "climb", "label": "Climbing to Burj Khalifa"}, {"src": "/work/tpe-assets/screens/arrival-17.webp", "kind": "arrival", "label": "Now arriving: Burj Khalifa"}, {"src": "/work/tpe-assets/screens/climb-19.webp", "kind": "climb", "label": "Climbing to the Moon"}]'>
      <div class="flip-screen"><img src="/work/tpe-assets/screens/climb-00.webp" alt="The final screens, starting at the ground floor" /></div>
      <input class="flip-range" type="range" min="0" value="0" step="1" aria-label="Ride the climb, ground floor to the Burj Khalifa" />
      <p class="flip-read"><b></b><span></span></p>
    </div>
  </div>
</figure>

## Designing the display

The screen is a small state machine. It starts on G, climbs while nobody's looking, and shows an arrival screen for one visit when the count passes a landmark.

<div class="flow shots" role="list" aria-label="Screen states">
  <div class="step"><img src="/work/tpe-assets/screens/climb-00.webp" alt="Start screen: G, ground floor, 0 squares, first stop Hollywood Sign" loading="lazy" /><span class="n">01</span><b>Start</b><small>G, ground floor. First stop, the Hollywood Sign.</small></div>
  <span class="to" aria-hidden="true">→</span>
  <div class="step"><img src="/work/tpe-assets/screens/climb-01.webp" alt="Climbing screen: feet up, squares since the start date, previous stop and next stop" loading="lazy" /><span class="n">02</span><b>Climbing</b><small>Feet up, with the stops behind and ahead.</small></div>
  <span class="to" aria-hidden="true">→</span>
  <div class="step focal"><img src="/work/tpe-assets/screens/arrival-00.webp" alt="Arrival screen: Now arriving, Hollywood Sign, Los Angeles, 45 ft tall" loading="lazy" /><span class="n">03</span><b>Arriving</b><small>Passed a landmark. Shown for one visit.</small></div>
</div>
<p class="flow-note">↻ After an arrival, it goes back to climbing toward the next stop.</p>

The slow e-paper refresh is on purpose. The number never flashes or animates while you're in the room, and it's just different the next time you look.

<div class="code-fold screen-fold" data-note="Why the screen looks the way it does, and how testing changed it." data-btn="Show the screen details">

<figure class="anno" aria-label="The climbing screen with five numbered callouts">
  <div class="anno-img">
    <img src="/work/tpe-assets/screens/climb-01.webp" alt="The climbing screen: 25 ft up, 76 squares since Oct 11, previous stop Ground floor, next stop Hollywood Sign, Los Angeles, USA, 45 ft tall" loading="lazy" />
    <span class="pin" style="left:33%;top:24%">1</span>
    <span class="pin" style="left:29%;top:44%">2</span>
    <span class="pin" style="left:50%;top:63%">3</span>
    <span class="pin" style="left:37%;top:71%">4</span>
    <span class="pin" style="left:75%;top:85%">5</span>
  </div>
  <ol class="anno-list">
    <li>The big number is set in Inter Bold, so the climb reads at a glance from the seat.</li>
    <li>Squares and the start date sit under it, so the number has a scale and a starting point.</li>
    <li>The stop you just passed sits next to the one ahead, so you always see where you are between two places.</li>
    <li>Place names are set in IBM Plex Serif, so landmarks read as destinations and numbers read as data.</li>
    <li>Landmarks are "ft tall" and your climb is "ft up," so the two numbers never get confused.</li>
  </ol>
  <figcaption>The climbing screen, annotated. Arrival screens show one landmark at a time, never two names at once.</figcaption>
</figure>

**How testing changed the screens**

I tested the first screens with people and iterated. The final version adds the stop you just passed, the squares and start date, and a city and height for each landmark.

Landmarks people already know replaced the world's tallest buildings.

<figure class="ba solo">
  <div class="ba-col">
    <span class="ba-tag">Before and after</span>
    <div class="cmp" style="--pos:50%">
      <img src="/work/tpe-assets/screens/climb-01.webp" alt="The final climbing screen: ft up, squares and start date, previous stop and next stop with its height"/>
      <img class="cmp-top" src="/work/tpe-assets/screen-early-climb-orange.webp" alt="An early climbing screen in an orange printed frame: 26 ft up, next stop Hollywood Sign, 19 ft to go, 80 squares so far"/>
      <span class="cmp-lb l">First version</span><span class="cmp-lb r">Final</span>
      <span class="cmp-bar" aria-hidden="true"><span class="cmp-knob">↔</span></span>
      <input class="cmp-in" type="range" min="0" max="100" value="50" aria-label="Compare the first screen with the final screen"/>
    </div>
    <p class="ba-note">Drag to compare. The early screen sat on the bare module, before testing with people.</p>
  </div>
</figure>

</div>

<div class="code-fold" data-note="The arrival check: how the screen decides to show a landmark, and only once.">

```cpp
void endSession() {
  stats.lifetimeMm += sessionMm;
  int passed = passedIndex(heightFt());
  if (passed > stats.lastShown) {   // a new landmark
    stats.arrivalIdx = passed;      // show the arrival
    stats.lastShown = passed;       // only once
  } else {
    stats.arrivalIdx = -1;          // back to climbing
  }
  saveStats();
  render();
}
```

</div>

<div id="how-it-works" style="scroll-margin-top:88px"></div>

## Magnets in the roll count every square

A sleeve inside the roll holds four magnets, and a Hall effect sensor pulses each time one goes by. An Arduino counts the squares, works out the height, and draws the screen. I picked magnets and a Hall sensor on purpose: they only know the roll turned. There's no camera, no microphone, and nothing that knows who is in the room, so the privacy rules are built into the hardware, not just the screen.

I measured my own roll: 300 squares of 100 mm, wound from a 64 mm radius down to a 21 mm core. Each magnet is a quarter turn, so the code shrinks the paper per pulse as the roll gets thinner.

Tearing jerks the roll and adds phantom pulses, so each pulse is scaled down to match real pulls. Once a roll has turned past its full length, the code assumes a new one went on.

<div class="code-fold" data-note="The roll math: how much paper each magnet pulse adds as the roll gets thinner.">

```cpp
const float R_FULL_MM = 64.0;   // full roll, measured
const float R_CORE_MM = 21.0;   // empty tube, measured
const float COUNT_SCALE = 0.67; // tearing adds pulses

float mmForNextPulse() {
  float turns = stats.rollPulses / (float)MAGNETS;
  // the roll gets thinner as it turns
  float r = R_FULL_MM - turns * PAPER_THICKNESS_MM;
  if (r < R_CORE_MM) r = R_CORE_MM;
  return 2.0 * PI * r / MAGNETS;  // one quarter turn
}
```

</div>

<figure class="grid3 two">
  <div><img src="/work/tpe-assets/parts-early.webp" alt="The e-paper module, breadboard, Arduino, and a tube with an orange printed insert holding magnets"/><p>The first parts on the bench: screen, Arduino, and magnet insert.</p></div>
  <div><video src="/work/tpe-assets/sensor-test.mp4" poster="/work/tpe-assets/sensor-test-poster.jpg" autoplay muted loop playsinline aria-label="A green LED blinking each time a magnet in the sleeve passes the sensor"></video><p>First test: an LED blinks each time a magnet passes the sensor.</p></div>
  <div><img src="/work/tpe-assets/measure-tube.webp" alt="Calipers measuring the inside of a cardboard tube at 39 mm"/><p>Measuring the inside of the tube the sleeve fits into.</p></div>
  <div><img src="/work/tpe-assets/full-vs-empty.webp" alt="A full roll on the holder above an empty tube with an early cardboard insert holding a magnet"/><p>A full roll and an empty tube: the two sizes the code works between.</p></div>
</figure>

## Modeling and printing the pod

I designed the pod in Fusion and printed everything in gray. The LiPo sits trapped in a closed shell, and the display's own screws and brass standoffs hold it together.

<figure class="wide">
  <img src="/work/tpe-assets/exploded-b.webp" alt="The printed parts laid out beside the electronics: the gray shell, the magnet sleeve, a printed washer, the e-paper screen on its carrier, and the wiring"/>
  <figcaption>The printed parts, laid out with the screen, Arduino, and wiring.</figcaption>
</figure>

<figure class="v3d-fig wide">
  <div class="v3d" data-src="/work/tpe-assets/tpe.glb"><canvas aria-label="3D model of Toilet Paper Elevator. Drag to turn it, and use the slider to pull the parts apart."></canvas><p class="v3d-load">Loading the 3D model…</p><span class="v3d-part" hidden></span></div>
  <div class="v3d-ui">
    <div class="v3d-views" role="group" aria-label="View"><button type="button" data-view="whole" aria-pressed="true">Whole</button><button type="button" data-view="pod">Pod</button><button type="button" data-view="sensor">Sensor</button></div>
    <label class="v3d-slide"><span>Assembled</span><input class="v3d-explode" type="range" min="0" max="100" value="0" aria-label="Pull the parts apart" /><span>Apart</span></label>
  </div>
  <figcaption>Drag to turn the model, pull it apart, and tap any part to name it.</figcaption>
</figure>

Each part went from a model to a quick test print before the real one.

<div class="code-fold photo-fold" data-note="Three parts, each from Fusion to print." data-btn="Show all three">

<figure class="grid3 two">
  <div><img src="/work/tpe-assets/standoff-test.webp" alt="A test strip in Fusion 360 with six hex pockets of slightly different sizes"/><p>In Fusion: six hex pocket sizes on one test strip.</p></div>
  <div><img src="/work/tpe-assets/standoff-test-photo.webp" alt="The printed test pieces: the brass standoff pressed into the sixth hex pocket, and a screw through the strip"/><p>Printed in 15 minutes. The standoff fit the 4.9 mm pocket.</p></div>
  <div><img src="/work/tpe-assets/fusion-shell.webp" alt="The pod shell in Fusion 360, shown see-through with the screen opening, screw bosses, and cable openings"/><p>In Fusion: the shell, with the screen opening and screw bosses.</p></div>
  <div><img src="/work/tpe-assets/pod-open.webp" alt="The pod opened up: the e-paper screen tilted back, the Arduino on a breadboard on its printed carrier, the shell behind, and the magnet sleeve beside it"/><p>Printed: the pod, opened.</p></div>
  <div><img src="/work/tpe-assets/fusion-standoff.webp" alt="Close-up of a printed boss with a hex pocket that traps a nut"/><p>In Fusion: a hex pocket traps each nut.</p></div>
  <div><img src="/work/tpe-assets/pod-side-view.webp" alt="The pod from the side, held in a hand: the back plate, the LiPo battery, the printed carrier, and the Arduino stacked between the shell layers"/><p>Printed: battery, carrier, and Arduino stacked inside.</p></div>
</figure>

</div>

I modeled everything in Fusion 360, and this pod taught me most of what I know about tolerances.

Getting the wire to the screen took three printed designs. Exposed jumpers looked unfinished, a braided cord drooped, and a collar blocked changing the roll. So I started over with paper and string on the wall to get a feel for the dimensions, which led to the raceway that carries the sensor to the magnets.

<figure class="grid5">
  <div><img src="/work/tpe-assets/iter-1-exposed.webp" alt="The first version: the pod on the wall with loose orange and yellow jumper wires running to the holder"/><p>1. Exposed jumpers and a collar worked but looked unfinished.</p></div>
  <div><img src="/work/tpe-assets/iter-2-braided.webp" alt="The pod with a black braided cord looping down to a gray collar on the holder"/><p>2. A braided cord hid the wires, but it drooped.</p></div>
  <div><img src="/work/tpe-assets/mock-paper.webp" alt="A paper rectangle taped to the wall with a string running down to the holder"/><p>3. Started over with paper and string to get a feel for the dimensions.</p></div>
  <div><img src="/work/tpe-assets/iter-3-purple-collar.webp" alt="A purple raceway down the wall into a purple collar around the holder's arm"/><p>4. The purple collar held things flat but blocked changing the roll.</p></div>
  <div><img src="/work/tpe-assets/iter-4-final.webp" alt="The final version: the gray pod and slim gray raceway, whose arm runs along the holder to the sleeve"/><p>5. The raceway alone carries the sensor to the sleeve.</p></div>
</figure>

<figure class="grid3 two">
  <div><img src="/work/tpe-assets/bts-counter.webp" alt="Everything on the counter, wired up: the pod reading 15 ft up, the gray raceway with the sensor wires running down it, and the magnet sleeve in hand"/><p>Everything wired on the counter before it went on the wall.</p></div>
  <div><img src="/work/tpe-assets/wall-full-length.webp" alt="The full length on the wall: the pod at the top, the raceway down to the holder, and a roll of toilet paper on the bar"/><p>The full install: pod, raceway, and a roll on the bar.</p></div>
</figure>

## Visitors got curious and started talking

Visitors who used it got curious about it. It led to talk about how much a household goes through in a year.

I keep designing for small pauses like this one, at my desk with [room_tone](/work/room-tone/) and in a shared home with [Linee](/work/linee/), where it started.

<figure class="embed"><iframe src="https://www.youtube-nocookie.com/embed/vQzPGvjoA7A?rel=0&modestbranding=1&playsinline=1" title="Toilet Paper Elevator, full video" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe><figcaption>The full video.</figcaption></figure>
