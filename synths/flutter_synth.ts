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
export const flutterSynth = (p: Pattern) => {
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
    return p.sub(note(semitonesDown)).s('user').partials(pure(levels)).phases(pure(phases));
};
