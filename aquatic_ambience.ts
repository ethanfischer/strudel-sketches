import { flutterSynth } from "./synths/flutter_synth";
import { rise } from "./synths/rising_synth";

const cpm = 75 
setcpm(cpm)
all(x => x.early(56));

const pad = arrange([24, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(24)],
                    [16, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(16)], 
                    [8, (stack(note("c5").gain(.4), note("eb5").gain(.5), note("bb5").gain(.5))).fade(8)],
                    [8, (stack(note("eb5").gain(.4), note("f5").gain(.5), note("bb5").gain(.5))).fade(8)],
                    [8, (stack(note("eb4").gain(.4), note("g4").gain(.5), note("d5").gain(.5))).fade(8)], //45s
                    [8, (stack(note("c4").gain(.4), note("eb4").gain(.5), note("bb4").gain(.5))).fade(8)],
                    [8, (stack(note("eb4").gain(.4), note("g4").gain(.5), note("d5").gain(.5))).fade(8)],
                    [8, (stack(note("c4").gain(.4), note("eb4").gain(.5), note("bb4").gain(.5))).fade(8)],
);

const monkeyooh = arrange([8, (note("d5 eb5 bb4 g4"))],
                          [8, (note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2"))],
                          [8, "~"],
                          [8, (note("d5 eb5 bb4 g4"))],
                          [8, (note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2"))],
                          [8, (note("[ab4 g4 bb4 f4 ab4 g4 c4 eb4]/2"))],
                          [8, (note("[eb5 d5 g4 bb4 c5 bb4 d4 f4]/2"))],
                          [16,"~"],
                          [16,"~"],
);

const bassPad = arrange(
                     [8, (note("c3").slow(8))],
                     [8, (note("ab2").slow(8))],
                     [8, "~"],
                     [8, (note("c3").slow(8))],
                     [8, (note("ab2").slow(8))],
                     [8, (note("f2").slow(8))],
                     [8, (note("d3").slow(8))],
                     [8, (note("c3").slow(8))], //
                     [8, (note("ab2").slow(8))],
                     [8, (note("c3").slow(8))],
                     [8, (note("ab2").slow(8))],
);

const rising = "<13@24 22@32 -@128>";
const rising2 = "<11@22 -@2 20@32 -@128>";


const tamborine = arrange(
                     [56, "~"],
                     [8, (n("<x!4 -!12>*4"))],
                     [8, (n("<x!4 -!12>*4"))],
                     [8, (n("<x!4 -!12>*4"))],
                     [8, (n("<x!4 -!12>*4"))],
);

const open_hihat = arrange(
                [56, "~"],
                [8, s("<- - - - oh - - - - - - - - - - ->*4")],
                [8, s("<- - - - oh - - - - - - - - - - ->*4")],
                [8, s("<- - - - oh - - - - - - - - - - ->*4")],
                [8, s("<- - - - oh - - - - - - - - - - ->*4")],
);

const bass = arrange(
                [56, "~"],
                [8, note("<c1 c1 c1 c1 c1 c1 c2 c2>*4")],
                [8, note("<ab0 ab0 ab0 ab0 ab0 ab0 ab1 ab1>*4")],
                [8, note("<c3 c3 c2 c2 c1 c1 c4 c4>*4")],
                [8, note("<ab2 ab2 ab1 ab1 ab0 ab0 ab3 ab3>*4")],
);

const drone = arrange(
                [56, "~"],
                [8, "~"],
                [8, note("g5")],
                [8, "~"],
                [8, note("g5")],
);



$pad: pad
        .s("gm_pad_warm")
        .attack(2)
        .release(2)
        .snes()
        .delay(.4)
        .lpf(2500)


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

$rising: rising.apply(rise(96.85, cpm)).gain(.085).pan(0);
$rising2: rising2.apply(rise(97.34, cpm)).gain(.05).pan(1);

$tamborine: tamborine.s("tambourine")
                .decay(.1)
                .sustain(.2)
                .pan("<.9 .1 .9 .1>*4")
                .gain("<.8 .4 .6 .3>*4")
                .hpf(2000)

$uhh: open_hihat.bank("BossDR550")
                .lpf(800)

$bass: bass
            .sound("sine")
            .attack(0)
            .decay(.1)
            .sustain("<.1!7 .3>*4")
            .release(.1)
            //.resonance(10)
            //.distort(4)
            .fm("<12 12 8 8 4 4 4 4>*4")
            //.lpf("<800>*4")
            .fmh("<1 1 1 1 1 1 5 3>*4")
            .gain(.5)
            ._compare();

$drone: drone
        .s("gm_pad_warm")
        .attack(4)
        .release(4)
        .snes()
        .lpf(2500)
        .distort("5:.02")
        .vibrato("2:.35")

$answer: sound("aquatic_bsectionbeginning").slow(64).late(55.96)._compare({ loop: [56, 72] });
