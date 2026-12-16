import { flutterSynth } from "./synths/flutter_synth";
import { rise } from "./synths/rising_synth";

const cpm = 75 
setcpm(cpm)

const pad = arrange([24, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(24)],
                    [16, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(16)], 
                    [8, (stack(note("c5").gain(.4), note("eb5").gain(.5), note("bb5").gain(.5))).fade(8)],
                    [8, (stack(note("eb5").gain(.4), note("f5").gain(.5), note("bb5").gain(.5))).fade(8)]);

const monkeyooh = arrange([8, (note("d5 eb5 bb4 g4"))],
                          [8, (note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2"))],
                          [8, "~"],
                          [8, (note("d5 eb5 bb4 g4"))],
                          [8, (note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2"))],
                          [8, (note("[ab4 g4 bb4 f4 ab4 g4 c4 eb4]/2"))],
                          [8, (note("[eb5 d5 g4 bb4 c5 bb4 d4 f4]/2"))])

const bassPad = arrange(
                     [8, (note("c3").slow(8))],
                     [8, (note("ab2").slow(8))],
                     [8, "~"],
                     [8, (note("c3").slow(8))],
                     [8, (note("ab2").slow(8))],
                     [8, (note("f2").slow(8))],
                     [8, (note("d3").slow(8))]);

const rising = arrange([24, "x/24"],
                       [8, "-"],
                       [24, "x/24"]);

const rising2 = arrange([22, "x/22"],
                        [10, "-"],
                        [22, "x/22"],
                        [2, "-"]);

$pad: pad
        .s("gm_pad_warm")
        .attack(2)
        .release(2)
        .snes()
        .delay(.4)
        .lpf(3000)

$monkeyooh: monkeyooh
            .attack(.05)
            .decay(.05)
            .sustain(.04)
            .delay(".55:.25:.3")
            .sound("sine")
            .fm(1)
            .fmh(1.01)
            .pan("<.7 .2 .7 .2 .7 .2 .2 .7>");

$bassPad: bassPad
            .apply(flutterSynth)
            .attack(2.2)
            .decay(2.7)
            .sustain(.08)
            .release(.3)
            .snes()

$rising: rising.apply(rise(96.85, 13, 24, cpm)).gain(.085).pan(0);
$rising2: rising2.apply(rise(97.34, 11, 22, cpm)).gain(.05).pan(1);

