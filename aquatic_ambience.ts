const jungle = (p: Pattern) => p.snes().delaytime(.25).delayfeedback(.55)
setcpm(70)
const padSlow = 1;

const p1 = stack(note("d6"), note("g5").gain(.5), note("eb5").gain(.25));
const p2 = stack(note("d6"), note("g5").gain(.5), note("eb5").gain(.25));
const pad = arrange([8, p1], [8, p2]);
$pad: pad.slow(padSlow).s("gm_pad_warm").attack(.6).release(2).apply(jungle).delay(.4)

const bp1 = stack(note("c3").gain(.55));
const bp2 = stack(note("ab2").gain(.55));
const bassPad = arrange([8, bp1], [8, bp2])
$bassPad: bassPad.slow(padSlow).s("gm_pad_warm").attack(.6).release(2).apply(jungle).delay(.4);

const m1 = note("d5 eb5 bb4 g4");
const m2 = note("[c5 bb4 eb4 f4 ab4 g4 c4 eb4]/2");
const monkeyooh = arrange([8, m1], [8, m2]);
$monkeyooh: monkeyooh.attack(.1).delay(.2)

