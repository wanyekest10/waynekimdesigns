---
title: room_tone
slug: room-tone
headline: "A room that notices when I've worked too long, and suggests a break with light, motion, and music."
context: "Personal project, 2026"
order: 2
year: "2026"
featured: true
label: "Physical computing and prototyping"
summary: "A room that nudges me to take a break."
tocLabels:
  "Working alone, the hours disappeared": "The problem"
  "The first version rewarded me, and it backfired": "First version"
  "Asking like a friend would": "How it asks"
  "A Python script, two smart plugs, and Spotify": "The build"
  "What I learned and what's next": "What's next"
cardVideo: "/work/room-tone-assets/card-loop.mp4"
hero: "/work/room-tone-assets/hero.webp"
heroAlt: "Working at a desk at dusk while a light glows on the wall and a disco ball scatters light across the room"
card: "/work/room-tone-assets/card-still.webp"
cardAlt: "Wayne at his desk looking up at a spinning disco ball, light glowing around the window, a terminal reading room_tone: 90 minutes, activating"
heroVideo: "/work/room-tone-assets/showcase.mp4"
heroPoster: "/work/room-tone-assets/showcase-poster.jpg"
jumps:
  - { label: "Skip to how it runs", to: "how-it-runs" }
short:
  - { lead: "The question.", text: "Working alone, the hours disappeared, and every break tool I tried was an alarm underneath. What if the room could ask \"coffee?\" the way a friend would, with no guilt either way?" }
  - { lead: "What I built.", text: "A Python state machine that notices 90 minutes of steady work, then brings in a light, a spinning disco ball, and music, one layer at a time." }
  - { lead: "What happened.", text: "My first version rewarded me for finishing a checklist, and it felt like another alarm. Once I took out the judgment, I actually took the breaks." }
skills: [Creative coding, Physical computing, Interaction design]
contributions:
  - { skill: "Creative coding", text: "A Python state machine that notices 90 minutes of steady work" }
  - { skill: "Physical computing", text: "Wired smart plugs, a light, a disco ball motor, and Spotify into one sequence" }
  - { skill: "Interaction design", text: "Cues that arrive one layer at a time and ask, rather than alarm" }
facts:
  - { label: "Project", value: "Personal project" }
  - { label: "Role", value: "Designer and developer, solo" }
  - { label: "Duration", value: "4 weeks, 2026" }
  - { label: "Tools", value: "Python · pynput · Spotify Web API · Shelly smart plugs · Disco ball motor" }
---

## Working alone, the hours disappeared

At CIID, the day had a rhythm: crits, shared lunches, someone leaning over to ask if you wanted coffee. Back working alone in Los Angeles, that rhythm was gone. Nothing in my room changed between 9am and 5pm except how stiff I was.

<figure class="wide rt-split">
  <video src="/work/room-tone-assets/lab-table.mp4" poster="/work/room-tone-assets/lab-table-poster.jpg" autoplay muted loop playsinline aria-label="At CIID, people building and testing prototypes around a shared table"></video>
  <div class="days" role="img" aria-label="Two lines from 9am to 5pm. The first is flat. The second rises and falls like a wave.">
    <div class="day">
      <span class="k">A flat day</span>
      <svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M4 30 H396" vector-effect="non-scaling-stroke"/></svg>
    </div>
    <div class="day focal">
      <span class="k">A day with shape</span>
      <svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M4 40 C 30 18, 60 6, 90 14 S 140 54, 190 50 S 250 10, 290 8 S 350 50, 396 26" vector-effect="non-scaling-stroke"/></svg>
    </div>
    <div class="times"><span>9am</span><span>5pm</span></div>
  </div>
  <figcaption>At CIID, people built, tested, and checked in on each other all afternoon. Working alone, my days went flat.</figcaption>
</figure>

Pomodoro timers, phone alarms, and my Time Timer all cut in mid-thought, so I silenced them. I wanted a room that notices, then asks.

<p class="hmw">What if the room could ask "coffee?" the way a friend would, with no guilt either way?</p>

## The first version rewarded me, and it backfired

My first version was a reward: finish the day's checklist, and the disco ball turns on. On days the list didn't get done, the dark ball felt like a verdict.

> I expected to want a reward. What I wanted was permission to stop.

So I took out the tasks, the score, and the judgment.

<div class="compare">
  <div class="crow head"><span></span><span class="k">CHECKLIST VERSION</span><span></span><span class="k">ROOM_TONE</span></div>
  <div class="crow"><span class="k">Trigger</span><span class="was">Finishing my tasks</span><span class="to">→</span><span class="is">90 minutes of steady work<small>Time at the desk.</small></span></div>
  <div class="crow"><span class="k">Signal</span><span class="was">A reward</span><span class="to">→</span><span class="is">An offer<small>Light first, then motion, then a question.</small></span></div>
  <div class="crow"><span class="k">A bad day</span><span class="was">An unfinished list</span><span class="to">→</span><span class="is">Nothing to fail<small>There's no score to miss.</small></span></div>
  <div class="crow focal"><span class="k">My response</span><span class="was">Check the box</span><span class="to">→</span><span class="is">Pause, or don't<small>Keep typing and the room lets it go.</small></span></div>
</div>

## How it runs

It plays through the stages on its own. Tap any stage to jump there.

<figure class="wide rt-vsync">
<div class="rt-vid"><video src="/work/room-tone-assets/step-1-launch-aligned.mp4" poster="/work/room-tone-assets/step-1-launch-aligned-poster.jpg" autoplay muted loop playsinline aria-label="room_tone, the selected stage"></video></div>
<div class="rt-stages">
<div class="head" aria-hidden="true"><span>Stage</span><span>Light</span><span>Motion</span><span>Music</span></div>
<div class="r now" data-row="0" data-clip="step-1-launch-aligned" tabindex="0" role="button" aria-label="Show Noticing"><span class="name">Noticing</span><code class="term">✦ room_tone: noticing&#10;⏱ work threshold: 90 minutes</code><i class="" aria-label="light off"></i><i class="" aria-label="motion off"></i><i class="" aria-label="music off"></i></div><div class="r" data-row="1" data-clip="step-2-activation" tabindex="0" role="button" aria-label="Show 90 minutes, the light comes on"><span class="name">90 minutes, the light comes on</span><code class="term">▸ 90 minutes: activating&#10;● light on</code><i class="on" aria-label="light on"></i><i class="" aria-label="motion off"></i><i class="" aria-label="music off"></i></div><div class="r" data-row="2" data-clip="step-2-activation" tabindex="0" role="button" aria-label="Show The ball turns, and room_tone asks"><span class="name">The ball turns, and room_tone asks</span><code class="term">◐ ball moving&#10;… will you take a moment to pause?</code><i class="on" aria-label="light on"></i><i class="on" aria-label="motion on"></i><i class="" aria-label="music off"></i></div>
<div class="k">If I pause</div><div class="r" data-row="3" data-clip="step-3-ask" tabindex="0" role="button" aria-label="Show Music fades in"><span class="name">Music fades in</span><code class="term">✔ pause detected: music starting&#10;♪ music on</code><i class="on" aria-label="light on"></i><i class="on" aria-label="motion on"></i><i class="on m" aria-label="music on"></i></div><div class="r" data-row="4" data-clip="step-4-exit" tabindex="0" role="button" aria-label="Show I type again: music, then ball, then light fade out"><span class="name">I type again: music, then ball, then light fade out</span><code class="term">♩ returning</code><i class="on" aria-label="light on"></i><i class="on" aria-label="motion on"></i><i class="" aria-label="music off"></i></div>
<div class="k">If I keep working</div><div class="r" data-row="5" data-clip="step-4-exit" tabindex="0" role="button" aria-label="Show The ball, then the light, wind down"><span class="name">The ball, then the light, wind down</span><code class="term">· no pause: letting it go</code><i class="on" aria-label="light on"></i><i class="on" aria-label="motion on"></i><i class="" aria-label="music off"></i></div>
<p class="either">Either way, the room lets it go.</p>
<div class="r" data-row="6" data-clip="step-4-exit" tabindex="0" role="button" aria-label="Show The room settles"><span class="name">The room settles</span><code class="term">· room settles&#10;✧ notice again? (y/n)</code><i class="" aria-label="light off"></i><i class="" aria-label="motion off"></i><i class="" aria-label="music off"></i></div>
</div>
</figure>

## Asking like a friend would

Before building it, I wrote down how it should feel, using Bill Verplank's questions from his <a href="https://ccrma.stanford.edu/~verplank/S2S/InteractionDesignSketchbook.PDF#page=9">Interaction Design Sketchbook</a>.

<div class="principles4">
  <div><h4>Error</h4><p>Losing two hours without noticing until my back hurts.</p></div>
  <div><h4>Metaphor</h4><p>A friend who respects your space and still gives you a heads up.</p></div>
  <div><h4>Model</h4><p>Like a dimmer slowly turning up.</p></div>
  <div><h4>Control</h4><p>No button. Typing starts it, and typing ends it.</p></div>
</div>


That gave the room one job, offer a break without making me feel watched, and four rules:

<div class="rt-rules">
  <div><b>Escalate gently.</b><span>Light, then motion, then music, each a little harder to miss.</span></div>
  <div><b>Ease, don't switch.</b><span>Each layer waits before the next, so I can finish my thought.</span></div>
  <div><b>Ask, then wait for a yes.</b><span>The turning ball is the question. Stepping away is the yes.</span></div>
  <div><b>Let go without a fight.</b><span>Typing or using the mouse is "not now." Nothing to dismiss.</span></div>
</div>

## A Python script, two smart plugs, and Spotify

Everything runs from one Python script on my laptop.

<figure class="wide rt-sys"><svg class="widev" viewBox="0 0 900 340" role="img" aria-labelledby="rtsysA"><title id="rtsysA">How room_tone is wired: a laptop running a Python state machine sends commands over Wi-Fi to two Shelly smart plugs, one for a spotlight and one for a disco ball motor, and to the Spotify Web API for music.</title><defs><marker id="rtA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="tip"/></marker></defs><text class="m g" x="135" y="58" text-anchor="middle">keyboard and mouse = steady work</text><rect class="thick" x="50" y="80" width="170" height="105" rx="6"/><path class="thick" d="M30 192 H240 L228 206 H42 Z"/><text class="m a" x="135" y="128" text-anchor="middle">state machine</text><text class="m g" x="135" y="148" text-anchor="middle">noticing, asking,</text><text class="m g" x="135" y="164" text-anchor="middle">playing, returning</text><text class="t" x="135" y="240" text-anchor="middle">Laptop</text><text class="m g" x="135" y="258" text-anchor="middle">Python and pynput</text><path class="thin" d="M240 150 H300 M300 70 V270"/><text class="m g" x="308" y="146">Wi-Fi</text><path class="thin" d="M300 70 L362 70" marker-end="url(#rtA)"/><rect class="thick" x="370" y="54" width="44" height="32" rx="6"/><path class="thin" d="M414 64 h8 M414 76 h8"/><circle class="dot" cx="384" cy="70" r="2.5"/><text class="m g" x="392" y="106" text-anchor="middle">Shelly plug</text><path class="thin" d="M430 70 L590 70" marker-end="url(#rtA)"/><path class="beam" d="M640 63 L672 50 L672 90 L640 77 Z"/><path class="thin" d="M640 63 L672 50 M640 77 L672 90"/><rect class="thick" x="610" y="61" width="26" height="18" rx="3"/><rect class="thick" x="636" y="59" width="5" height="22" rx="1.5"/><path class="thin" d="M616 79 L612 94 M630 79 L634 94 M606 94 H640"/><text class="t" x="690" y="68" text-anchor="start">Spotlight</text><text class="m g" x="690" y="86" text-anchor="start">Layer 1: light</text><path class="thin" d="M300 170 L362 170" marker-end="url(#rtA)"/><rect class="thick" x="370" y="154" width="44" height="32" rx="6"/><path class="thin" d="M414 164 h8 M414 176 h8"/><circle class="dot" cx="384" cy="170" r="2.5"/><text class="m g" x="392" y="206" text-anchor="middle">Shelly plug</text><path class="thin" d="M430 170 L590 170" marker-end="url(#rtA)"/><path class="thin" d="M640 130 V152"/><rect class="thin" x="628" y="122" width="24" height="10" rx="2"/><circle class="thick" cx="640" cy="170" r="18"/><ellipse class="thin" cx="640" cy="170" rx="18" ry="6"/><ellipse class="thin" cx="640" cy="170" rx="6" ry="18"/><text class="t" x="690" y="168" text-anchor="start">Disco ball motor</text><text class="m g" x="690" y="186" text-anchor="start">Layer 2: motion</text><path class="thin" d="M300 270 L362 270" marker-end="url(#rtA)"/><rect class="thick" x="370" y="254" width="44" height="32" rx="6"/><text class="m" x="392" y="274" text-anchor="middle">API</text><text class="m g" x="392" y="306" text-anchor="middle">Spotify Web API</text><path class="thin" d="M430 270 L590 270" marker-end="url(#rtA)"/><rect class="thick" x="620" y="246" width="40" height="48" rx="6"/><circle class="thin" cx="640" cy="277" r="10"/><circle class="thin" cx="640" cy="258" r="4"/><text class="t" x="690" y="268" text-anchor="start">Music</text><text class="m g" x="690" y="286" text-anchor="start">Layer 3: sound</text></svg><svg class="tallv" viewBox="0 0 360 600" role="img" aria-labelledby="rtsysB"><title id="rtsysB">How room_tone is wired: a laptop running a Python state machine sends commands over Wi-Fi to two Shelly smart plugs, one for a spotlight and one for a disco ball motor, and to the Spotify Web API for music.</title><defs><marker id="rtB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="tip"/></marker></defs><text class="m g" x="180" y="20" text-anchor="middle">keyboard and mouse = steady work</text><rect class="thick" x="95" y="40" width="170" height="105" rx="6"/><path class="thick" d="M75 152 H285 L273 166 H87 Z"/><text class="m a" x="180" y="88" text-anchor="middle">state machine</text><text class="m g" x="180" y="108" text-anchor="middle">noticing, asking,</text><text class="m g" x="180" y="124" text-anchor="middle">playing, returning</text><text class="t" x="180" y="200" text-anchor="middle">Laptop</text><text class="m g" x="180" y="218" text-anchor="middle">Python and pynput</text><path class="thin" d="M180 232 V262 M30 262 H180 M30 262 V540"/><text class="m g" x="188" y="256">Wi-Fi</text><path class="thin" d="M30 320 L44 320" marker-end="url(#rtB)"/><rect class="thick" x="50" y="304" width="44" height="32" rx="6"/><path class="thin" d="M94 314 h8 M94 326 h8"/><circle class="dot" cx="64" cy="320" r="2.5"/><text class="m g" x="72" y="356" text-anchor="middle">Shelly plug</text><path class="thin" d="M108 320 L150 320" marker-end="url(#rtB)"/><path class="beam" d="M184 313 L216 300 L216 340 L184 327 Z"/><path class="thin" d="M184 313 L216 300 M184 327 L216 340"/><rect class="thick" x="154" y="311" width="26" height="18" rx="3"/><rect class="thick" x="180" y="309" width="5" height="22" rx="1.5"/><path class="thin" d="M160 329 L156 344 M174 329 L178 344 M150 344 H184"/><text class="t" x="222" y="318" text-anchor="start">Spotlight</text><text class="m g" x="222" y="336" text-anchor="start">1: light</text><path class="thin" d="M30 430 L44 430" marker-end="url(#rtB)"/><rect class="thick" x="50" y="414" width="44" height="32" rx="6"/><path class="thin" d="M94 424 h8 M94 436 h8"/><circle class="dot" cx="64" cy="430" r="2.5"/><text class="m g" x="72" y="466" text-anchor="middle">Shelly plug</text><path class="thin" d="M108 430 L150 430" marker-end="url(#rtB)"/><path class="thin" d="M184 390 V412"/><rect class="thin" x="172" y="382" width="24" height="10" rx="2"/><circle class="thick" cx="184" cy="430" r="18"/><ellipse class="thin" cx="184" cy="430" rx="18" ry="6"/><ellipse class="thin" cx="184" cy="430" rx="6" ry="18"/><text class="t" x="222" y="428" text-anchor="start">Disco ball motor</text><text class="m g" x="222" y="446" text-anchor="start">2: motion</text><path class="thin" d="M30 540 L44 540" marker-end="url(#rtB)"/><rect class="thick" x="50" y="524" width="44" height="32" rx="6"/><text class="m" x="72" y="544" text-anchor="middle">API</text><text class="m g" x="60" y="576" text-anchor="middle">Spotify Web API</text><path class="thin" d="M108 540 L150 540" marker-end="url(#rtB)"/><rect class="thick" x="164" y="516" width="40" height="48" rx="6"/><circle class="thin" cx="184" cy="547" r="10"/><circle class="thin" cx="184" cy="528" r="4"/><text class="t" x="222" y="538" text-anchor="start">Music</text><text class="m g" x="222" y="556" text-anchor="start">3: sound</text></svg><figcaption>One Python script on the laptop runs everything. Two smart plugs switch the spotlight and the disco ball motor, and the Spotify Web API handles the music.</figcaption></figure>

Most of the tuning happened in the state machine: how long before the ball, how many seconds of stillness count as a pause, and how slowly each layer fades.

I picked a disco ball because it has three layers built in: light hits it, it turns, and music goes with it. Those became the stages.

### What I learned and what's next

**How it uses calm tech.** It starts at the edge of my attention with a light, then moves toward the center one layer at a time, and only if I keep working.

**What's next.** A tabletop version: one object with a dial to set the threshold, so it could live on any desk. It's on hold, and the state machine is ready for it.

room_tone is one of a few prototypes built on calm tech principles, along with [Toilet Paper Elevator](/work/toilet-paper-elevator/) and [Linee](/work/linee/), where it started.

<figure class="embed"><iframe src="https://www.youtube-nocookie.com/embed/VhLl8r5Z-h4?rel=0&modestbranding=1&playsinline=1" title="room_tone, full video" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe><figcaption>The full room_tone video.</figcaption></figure>
