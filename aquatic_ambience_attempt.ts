import { flutterSynth } from "./synths/flutter_synth";
import { rise } from "./synths/rising_synth";

const cpm = 74.9; // measured from the repeats of the bass
setcpm(cpm)
all(x => x.early(56));

const pad = arrange([24, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(24)],
                    [16, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(16)], 
                    [8, (stack(note("c5").gain(.4), note("eb5").gain(.5), note("bb5").gain(.5))).fade(8)],
                    [8, (stack(note("eb5").gain(.4), note("f5").gain(.5), note("bb5").gain(.5))).fade(8)],
                    [32, "~"], // the B section has its own pad, below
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

// ---- B section, from cycle 56: two chords, C minor and Ab, 8 cycles each ----

const bSection = (onC: Pattern, onAb: Pattern) => arrange([56, "~"], [8, onC], [8, onAb], [8, onC], [8, onAb]);

const breath = bSection(s("<- - - - pink - - - - - - - - - - ->*4"), s("<- - - - pink - - - - - - - - - - ->*4"));

const bass = bSection(
    note("<c3 c3 c3 c1 c2 c1 c4 c1>*4").gain("<.24 .21 .27 .4 .26 .4 .42 .52>*4")
        .decay("<.16 .07 .1 .25 .15 .2 .15 .22>*4").sustain("<.2 .5 .4 .4 .35 .3 .25 .3>*4"),
    note("<ab2 ab2 ab2 ab0 ab1 ab0 ab4 ab1>*4").gain("<.25 .19 .28 .32 .36 .4 .39 .45>*4")
        .decay("<.16 .07 .2 .25 .25 .16 .09 .18>*4").sustain("<.2 .5 .35 .3 .5 .15 .2 .15>*4"),
);

// The pad is a short sample that repeats. In the recording it is the sum of these voices, a few cents apart. Their
// phases (where each wave starts) are always the same, so the slow movement is always the same too.
const padVoices = [
    { cents: -5.8, volume: .822, tone: [1, .147, .197, .205, .117, .062, .038, .031, .027], phases: [.18, .05, .36, .86, .89, .46, .54, .02, .13] },
    { cents: 0, volume: 1.296, tone: [1, .161, .135, .094, .067, .051, .043, .027, .02], phases: [.86, .95, .9, .39, 1, .99, .13, .06, .09] },
    { cents: 5.8, volume: .43, tone: [1, .514, .667, .133, .062, .033, .031, .024, .016], phases: [.12, .87, .59, .94, .51, .25, .04, .05, .83] },
    { cents: 11.5, volume: .626, tone: [1, .294, .114, .232, .127, .114, .057, .028, .033], phases: [.78, .82, .82, .06, .16, .89, .95, .75, .14] },
    { cents: 17.2, volume: .451, tone: [1, .837, .551, .336, .146, .125, .084, .063, .042], phases: [.68, .61, .51, .89, .05, .08, .11, .89, .89] },
];
const padB = bSection(
    stack(note("eb4").gain(.035), note("g4").gain(.041), note("d5").gain(.037)).slow(8),
    stack(note("c4").gain(.031), note("eb4").gain(.057), note("bb4").gain(.047)).slow(8),
);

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

// The breath is an airy tone, not a hiss: noise through narrow filters. Each row: frequency in Hz, volume.
const breathBands = [[265, .12], [480, .48], [675, .7], [712, .75], [760, .35], [990, 1.2], [1100, 1.05], [1625, .75]];
$uhh: stack(
        ...breathBands.map(([hz, volume]) => breath.bpf(hz).bpq(hz / 40).gain(volume)), // each band is about 26 Hz wide
        breath.lpf(1500).gain(.08), // a little air between the bands
    )
    .ftype("24db") // steep filters, so the gaps between the bands stay quiet
    .clip(4.6).attack(.005).release(.3);

// How loud each overtone is (1x, 2x, 3x ... the note), measured from the recording. One list per step.
const bassTones = [
    [1, 1.1, 0, .1, .07],
    [1, .3, .1, .1, .08],
    [1, .16, 0, .1, .15],
    [.4, .56, .71, 1, .14, .18, .05, .09, .16, .05, .045, .045, .04, .015, .09, .035, .055],
    [.5, .35, 1, .09, .5, .2, .28, .055, .05, .12, .06, 0, .03, .025, .06, .04],
    [.6, 1, .21, .2, .16, .11, .22, .09, .21, .14, .09, .1, .035, .05, .02, .055, .04, .04, .055, .015, .04],
    [1],
    [.05, 1, .045, .03, .02, .025, .06, .7, .07, .04, .04, 0, .02, .02, .01, .01, 0, 0, .03, .02, .02, .02, .045, .04, .05, .055, .035, .035, .045, .03, 0, 0, 0, 0, 0, 0, 0, 0, .03, .02],
];

$bass: bass
    .s("user").partials("<0 1 2 3 4 5 6 7>*4".fmap(i => bassTones[i]))
    .penv("<0 -5 0 0 0 0 0 0>*4").pattack(.04).pdecay(.06).psustain(0) // the second note drops a fourth and comes back
    .clip("<.85 .6 .85 1 .8 1 .9 1>*4")
    .attack(.004).release("<.03 .03 .03 .03 .04 .06 .04 .04>*4");

$padB: stack(...padVoices.map(v => padB.add(note(v.cents / 100)).mul(gain(v.volume))
        .s("user").partials(pure(v.tone)).phases(pure(v.phases))))
    .attack(1.2).release(.3);

$drone: drone
    .add(note(-.08))
    .s("user").partials(pure([1, .03, .35, .05, .11, .08, .016, .012, .012]))
    .attack(3.2).decay(3.2).sustain(.4).release(.3)
    .vib("4:.24").gain(.12);

$answer: sound("aquatic_bsectionbeginning").slow(64).late(55.98)._compare({ loop: [56, 72] });
