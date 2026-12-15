const cpm = 75 
setcpm(cpm)

const p1 = stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5));
const p2 = stack(note("c5").gain(.4), note("eb5").gain(.5), note("bb5").gain(.5)); //t 0:34
const p3 = stack(note("eb5").gain(.4), note("f5").gain(.5), note("bb5").gain(.5)); //t 0:34
const pad = arrange([24, p1.fade(24)], [16, p1.fade(16)], [8, p2.fade(8)], [8, p3.fade(8)]);
$pad: pad
        .s("gm_pad_warm")
        .attack(2)
        .release(2)
        .snes()
        .delay(.4)
        .lpf(3000)

const m1 = note("d5 eb5 bb4 g4");
const m2 = note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2");
const m3 = note("[ab4 g4 bb4 f4 ab4 g4 c4 eb4]/2");
const m4 = note("[eb5 d5 g4 bb4 c5 bb4 d4 f4]/2");
const monkeyooh = arrange([8, m1], [8, m2], [8, "~"], [8, m1], [8, m2], [8, m3], [8, m4])
            .fade(8, 2, .1);
$monkeyooh: monkeyooh
            .attack(.05)
            .decay(.05)
            .sustain(.04)
            .delay(".55:.25:.3")
            .sound("sine")
            .fm(1)
            .fmh(1.01)
            .pan("<.7 .2 .7 .2 .7 .2 .2 .7>");

// The sound of the bass and the rises: the note and two harmonics, each a group of sine waves with slightly different
// pitches. The sines in a group beat against each other: that is the flutter, and it speeds up when the pitch goes up.
// Comment out a line to hear the sound without that sine.
// The sound repeats after 114 waves of the note, so detune counts in steps of 1/114 of the note's frequency.
// Harmonics 1 and 2 are measured from the recording, harmonic 3 is a guess. The levels and phases allow for an error in
// phases() in Strudel 1.3.0.
const wavesPerLoop = 114;
const flutterSines = [
    // harmonic, detune, level, phase (where in its wave the sine starts, 0 to 1)
    [1, -2, .43, .089],
    [1, -1, .56, .869],
    [1, 0, 1.27, .856], // the note itself
    [1, 1, .61, .856],

    [2, -3, .16, .926],
    [2, -2, .46, .176],
    [2, -1, .38, .107],
    [2, 0, .47, .869], // its octave
    [2, 1, .2, .674],
    [2, 2, .33, .823],
    [2, 3, .24, .57],

    [3, -3, .05, .435],
    [3, -1, .11, .953],
    [3, 0, .08, .784], // a fifth above the octave
    [3, 1, .11, .169],
    [3, 3, .08, .857],
];
const flutterSynth = (p: Pattern) => {
    // The "user" synth can only add sines at 1x, 2x, 3x... the frequency it plays. To get sines between the harmonics, it
    // plays 114 times lower than the note. Then 114x is the note, and 113x and 115x are its detuned copies.
    const levels = Array(4 * wavesPerLoop).fill(0);
    const phases = Array(4 * wavesPerLoop).fill(0);
    for (const [harmonic, detune, level, phase] of flutterSines) {
        const multiple = harmonic * wavesPerLoop + detune;
        levels[multiple - 1] = level; // - 1: the first item in the list is 1x
        phases[multiple - 1] = phase;
    }
    const semitonesDown = 12 * Math.log2(wavesPerLoop);
    // pure() gives the list to Strudel as one value. Without it, Strudel makes a pattern for each number.
    return p.sub(note(semitonesDown)).s("user").partials(pure(levels)).phases(pure(phases));
};

// One long note per section, so the flutter does not start again in each cycle
const bp1 = note("c3").slow(8);
const bp2 = note("ab2").slow(8);
const bp3 = note("f2").slow(8);
const bp4 = note("d3").slow(8);
const bassPad = arrange([8, bp1], [8, bp2], [8, "~"],[8, bp1], [8, bp2], [8, bp3], [8, bp4])
$bassPad: bassPad
            .apply(flutterSynth)
            .attack(2.2)
            .decay(2.7)
            .sustain(.08)
            .release(.3)
            .snes()
            .delay(0) // an echo fills in the flutter


// One long note that slides up to end. With only pattack set, penv ends on the note, so it starts semitones below it.
const rise = (end: number, semitones: number, cycles: number) =>
    note(end).penv(semitones).pattack(cycles * 60 / cpm).slow(cycles)
const risingEffects = (p: Pattern) => p
            .apply(flutterSynth)
            .attack(4)
            .decay(15)
            .sustain(.4)
const riseL = rise(96.85, 13, 24)
const riseR = rise(97.34, 11, 22)
const rising = arrange([24, riseL], [8, "-"], [24, riseL])
const rising2 = arrange([22, riseR], [10, "-"], [22, riseR], [2, "-"])

$rising: rising.apply(risingEffects).gain(.085).pan(0);
$rising2: rising2.apply(risingEffects).gain(.05).pan(1);

_$test: note("eb4").slow(4).s("user").partials([1, .14, .13, .06, .03, .02]).attack(.3).release(.5)
