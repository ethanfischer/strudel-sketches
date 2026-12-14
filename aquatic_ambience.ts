const jungle = (p: Pattern) => p.snes().delaytime(.25).delayfeedback(.55)
const cpm = 75 
setcpm(cpm)

const p1 = stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5));
const p2 = stack(note("c5").gain(.4), note("eb5").gain(.7), note("bb5")); //t 0:34
const p3 = stack(note("eb5").gain(.4), note("f5").gain(.7), note("bb5")); //t 0:34
// A held chord fades by 12 dB in 24 cycles (.25 is -12 dB), and each new chord starts loud again.
const held = (cycles: number, chord: Pattern) =>
    [cycles, chord.postgain(isaw.rangex(.25 ** (cycles / 24), 1).slow(cycles))];
const pad = arrange(held(24, p1), held(16, p1), held(8, p2), held(8, p3));
$pad: pad
        .s("gm_pad_warm")
        .attack(2)
        .release(2)
        .apply(jungle)
        .delay(.4)
        .lpf(3000)

const bp1 = stack(note("c3"));
const bp2 = stack(note("ab2"));
const bp3 = stack(note("f2"));
const bp4 = stack(note("d3"));
const bassPad = arrange([8, bp1], [8, bp2], [8, "~"],[8, bp1], [8, bp2], [8, bp3], [8, bp4])
$bassPad: bassPad
            .s("gm_pad_warm")
            .attack(0.25)
            .release(1.5)
            .apply(jungle)
            .delay(.4)
            .lpf(200)


const m1 = note("d5 eb5 bb4 g4");
const m2 = note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2");
const m3 = note("[ab4 g4 bb4 f4 ab4 g4 c4 eb4]/2");
const m4 = note("[eb5 d5 g4 bb4 c5 bb4 d4 f4]/2");
const monkeyooh = arrange([8, m1], [8, m2], [8, "~"], [8, m1], [8, m2], [8, m3], [8, m4]);
$monkeyooh: monkeyooh
            .attack(.05)
            .decay(.05)
            .sustain(.04)
            .delay(".55:.25:.3")
            .sound("sine")
            .fm(1)
            .fmh(1.01)
            .pan("<.7 .2 .7 .2 .7 .2 .2 .7>")
            .fadeIn(4)

// One long note that slides up to end. With only pattack set, penv ends on the note, so it starts semitones below it.
const rise = (end: number, semitones: number, cycles: number) =>
    note(end).penv(semitones).pattack(cycles * 60 / cpm).slow(cycles)
const section = (p: Pattern) => stack(
    p.tremolo(11.9).tremolophase(0).add(note(-.18)),
    p.tremolo(12.3).tremolophase(.3),
    p.tremolo(13.9).tremolophase(.7).add(note(.18))
).gain(.5)
const risingEffects = (p: Pattern) => p
            .apply(section)
            .s("gm_string_ensemble_2")
            //.hpf(3000) 
            .attack(4)
            .gain(.2)
const riseL = rise(96.85, 13, 24)
const riseR = rise(97.34, 11, 22)
const rising = arrange([24, riseL], [8, "-"], [24, riseL])
const rising2 = arrange([22, riseR], [10, "-"], [22, riseR], [2, "-"])

$rising: rising.apply(risingEffects).pan(0);
$rising2: rising2.apply(risingEffects).pan(1);

//3.6k
//3.9k

//all(x => x.fadeIn(2));
