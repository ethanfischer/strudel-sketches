import { flutterSynth } from "./flutter_synth";

/**
 * A long note that slides up to end. The pattern says when it plays and for how long: "x/24" is one note of 24 cycles.
 * arrange([24, "x/24"], [8, "-"]).apply(rise(60, 12, 24, cpm))
 * @param end the note where the slide ends
 * @param semitones how far below end it starts
 * @param cycles how long the slide takes, usually the length of the note
 * @param cpm the tempo of the sketch, because pattack is in seconds
 */
export const rise = (end: number, semitones: number, cycles: number, cpm: number) => (p: Pattern) =>
    note(end).struct(p)
            .penv(semitones) // with only pattack set, penv ends on the note, so it starts below it
            .pattack(cycles * 60 / cpm)
            .apply(flutterSynth)
            .attack(4)
            .decay(15)
            .sustain(.4)
