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
                     [32, "~"], 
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

const breath = arrange(
                [56, "~"],
                [8, s("<- - - - pink - - - - - - - - - - ->*4")],
                [8, s("<- - - - pink - - - - - - - - - - ->*4")],
                [8, s("<- - - - pink - - - - - - - - - - ->*4")],
                [8, s("<- - - - pink - - - - - - - - - - ->*4")],
);

const bass = arrange(
                [56, "~"],
                [8, note("c1*4 ")],
                [8, note("<ab0!6 ab1 ab1>*4")],
                [8, note("c1*4 ")],
                [8, note("<ab0!6 ab1 ab1>*4")],
);

arrange([56, "~"], [8, note("c1*4")])

const drone = arrange(
                [56, "~"],
                [8, "~"],
                [8, note("g5").slow(8)],
                [8, "~"],
                [8, note("g5").slow(8)],
);



$pad: pad
        .s("gm_pad_warm")
        .attack(2)
        .release(2)
        .snes()
        .delay(.4)
        .lpf(1300)
        .coarse(2)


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

$breath: breath
    .clip(4).attack(.03).release(.1)
    .set("265:6.6:0.7, 480:12:.4, 675:16.9:.4, 712:17.8:.5, 760:19:.7, 990:24.8:.9, 1100:27.5:.7, 1625:40:.5".as("bpf:bpq:gain"))
    .ftype("24db")
    .postgain(2)

const bassTones = [
    [1, .25, 0, .1, .28],
    [.45, .7, .8, .8, .14, .18, .05, .09, .1],
    [.67, 1, .22, .2, .14, .1, .25, .09, .28, .25, .09],
    [1],
    [0,1,0,0,0,0,0,.7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.045, .04, .05, .055, .035, .035, .045, .03]
];

// Moves a list from a higher note down to c1
const spread = (list: number[], n: number) => list.flatMap(v => [...Array(n - 1).fill(0), v]);

const waves = [
    spread([1, 1.1, 0, .1, .07], 4),
    spread([1, .3, .1, .1, .08], 4),
    spread([1, .16, 0, .1, .15], 4),
    bassTones[1],
    spread([.5, .35, 1, .09, .5, .2, .28, .055, .05, .12, .06, 0, .03, .025, .06, .04], 2),
    bassTones[2],
    spread([1], 8),
    bassTones[4]];

$waves: bass
    .s("user")
    .partials("<0 1 2 3 4 5 6 7>*4".fmap(i => waves[i]))
    .decay(.2).sustain(.2).release(.05)
    .gain("<.22 .16 .24 .45 .22 .45 .3 .5>*4");

$drone: drone
    .s("square").lpf(2000)
    .attack(3.2).decay(3.2).sustain(.4).release(.5)
    .vib("4:.08").gain(.1)

$answer: sound("aquatic_bsectionbeginning").slow(64).late(55.96)._compare({ loop: [56, 72] });
