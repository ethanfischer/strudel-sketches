// Six versions of the falling chord, one per cycle. Tell which number is closest.
setcpm(60/4)

// The envelope from playground.ts: a slow fall while the note holds, then a fast fall at the end.
const falling = (p: Pattern) => p
  .attack(.05)
  .pattack(.05)
  .penv(3)
  .panchor(1)
  .pdecay(2.6)
  .psustain(.8)
  .prelease(1)
  .release(1)
  .clip(.6)

$: cat(
  // 1. What playground.ts plays now: clean sine, big room.
  note("a4, c5, e5").s("sine").apply(falling).room(1).roomsize(1),

  // 2. Warmer: triangle with the top cut off.
  note("a4, c5, e5").s("triangle").lpf(1200).apply(falling).room(.8).roomsize(.8),

  // 3. Buzzy: sawtooth, the filter closes as the note falls, echoes.
  note("a4, c5, e5").s("sawtooth").lpf(400).lpenv(4).lpdecay(2).apply(falling).delay(.4).room(.6),

  // 4. Bell: FM gives a metal ring on top of the sine.
  note("a4, c5, e5").s("sine").fm(2).fmh(1.5).apply(falling).room(1).roomsize(1),

  // 5. Wobble: a slow vibrato like a warped tape.
  note("a4, c5, e5").s("sine").vib(4).vibmod(.2).apply(falling).room(1).roomsize(1),

  // 6. Lo-fi: fewer bits gives grit.
  note("a4, c5, e5").s("triangle").crush(6).apply(falling).room(.8).roomsize(.8),
)
