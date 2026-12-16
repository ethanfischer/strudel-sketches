import { flutterSynth } from "./flutter_synth";

/**
 * Long notes that slide up to end. Each number in the pattern is one slide: how many semitones below end it starts, and
 * after the @ how many cycles it takes.
 * "<13@24 -@8 22@32>".apply(rise(60, cpm)) climbs 13 semitones in 24 cycles, rests for 8, and climbs 22 in 32.
 * @param end the note where every slide ends
 * @param cpm the tempo of the sketch, because pattack is in seconds
 */
export const rise = (end: number, cpm: number) => (p: Pattern) =>
    p.withHap((hap: any) => hap.withValue((semitones: number) => {
        // The recording climbs by the same number of Hz every second. A plain penv climbs by the same number of semitones,
        // which is 3 too low halfway through a slide of 22. pcurve 1 bends the slide, and with a note that is this much
        // higher, and a slide that ends this much below it, the bend comes out straight in Hz.
        const extra = semitones / (2 ** (semitones / 12) - 1);
        return {
            note: end + extra,
            penv: semitones,
            panchor: 1 + extra / semitones,
            pcurve: 1,
            pattack: hap.duration * 60 / cpm,
        };
    }))
            .apply(flutterSynth)
            .attack(4)
            .decay(15)
            .sustain(.4)
