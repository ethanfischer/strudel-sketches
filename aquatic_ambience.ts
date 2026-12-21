import { flutterSynth } from "./synths/flutter_synth";
import { rise } from "./synths/rising_synth";

const cpm = 75 
setcpm(cpm)

const pad = arrange([24, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(24)],
                    [16, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(16)], 
                    [8, (stack(note("c5").gain(.4), note("eb5").gain(.5), note("bb5").gain(.5))).fade(8)],
                    [8, (stack(note("eb5").gain(.4), note("f5").gain(.5), note("bb5").gain(.5))).fade(8)],
                    [64, "~"],
);

const padB = arrange(
    [56, "~"],
    [8, stack(note("eb4").gain(.06), note("g4").gain(.07), note("d5").gain(.065)).slow(8)],
    [8, stack(note("c4").gain(.055), note("eb4").gain(.1), note("bb4").gain(.08)).slow(8)],
    [8, stack(note("eb4").gain(.06), note("g4").gain(.07), note("d5").gain(.065)).slow(8)],
    [8, stack(note("c4").gain(.055), note("eb4").gain(.1), note("bb4").gain(.08)).slow(8)],
    [8, stack(note("c4").gain(.055), note("eb4").gain(.1), note("bb4").gain(.08)).slow(8)],
    [8, stack(note("c4").gain(.055), note("bb4").gain(.08), note("f4").gain(.1)).slow(8)],
);

const monkeyooh = arrange([8, (note("d5 eb5 bb4 g4"))],
                          [8, (note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2"))],
                          [8, "~"],
                          [8, (note("d5 eb5 bb4 g4"))],
                          [8, (note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2"))],
                          [8, (note("[ab4 g4 bb4 f4 ab4 g4 c4 eb4]/2"))],
                          [8, (note("[eb5 d5 g4 bb4 c5 bb4 d4 f4]/2"))],
                          [64,"~"],
).fade(8,2,.1);

const bassPad = arrange(
                     [8, (note("c3").slow(8))],
                     [8, (note("ab2").slow(8))],
                     [8, "~"],
                     [8, (note("c3").slow(8))],
                     [8, (note("ab2").slow(8))],
                     [8, (note("f2").slow(8))],
                     [8, (note("d3").slow(8))],
                     [64, "~"], 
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
                [8, n("<0>*4").scale("C:Major").transpose(-24)],
                [8, n("<0!6 7 7>*4").scale("Ab:major").transpose(-36)],
                [8, n("<0>*4").scale("C:Major").transpose(-24)],
                [8, n("<0!6 7 7>*4").scale("Ab:major").transpose(-36)],
                [8, n("<0!6 7 7>*4").scale("F:major").transpose(-36)],
                [8, n("<0>*4").scale("D:major").transpose(-24)],
);
const piano = arrange(
                [56, "~"],
                [8, "~"],
                [9, "~"],
                [8, "<- - d6:.4 eb6:.5 bb6:.9 d6:.1 eb6:.2 bb6:.5 d6:.05 eb6:.06 bb6:.1 d6:.05 eb6:.05 bb6:.0 - ->*4"],
                [7, "~"],
                [8, "<ab6:.5 g6:.5 bb6:.5 f6:.5 ab6:.5 g6:.5 c6:.5 eb6:.5>*4"],
);

const strings = arrange(
                [56, "~"],
                [8, "~"],
                [8, "~"],
                [8, "~"],
                [4, "<d6:.5 eb6:.5 bb5:.5 d6:.4 eb6:.4 bb5:.4 d6:.3 eb6:.3 bb5:.3 d6:.05 eb6:.05 bb5:.0 - - - ->*4"],
                [4, "~"],
);


const drone = arrange(
                [56, "~"],
                [8, "~"],
                [8, "g5:.1:0:.24".slow(8)],
                [8, "~"],
                [8, "d6:6:2:.13 ~".slow(8)],
);

$pad: pad
        .s("gm_pad_warm")
        .attack(2)
        .release(2)
        .snes()
        .delay(.4)
        .coarse(2)
        .gain(.7)

const padVoices = [
    { cents: -5.8, volume: .822, tone: [1, .147, .197, .205, .117, .062, .038, .031, .027], phases: [.18, .05, .36, .86, .89, .46, .54, .02, .13] },
    { cents: 0, volume: 1.296, tone: [1, .161, .135, .094, .067, .051, .043, .027, .02], phases: [.86, .95, .9, .39, 1, .99, .13, .06, .09] },
    { cents: 5.8, volume: .43, tone: [1, .514, .667, .133, .062, .033, .031, .024, .016], phases: [.12, .87, .59, .94, .51, .25, .04, .05, .83] },
    { cents: 11.5, volume: .626, tone: [1, .294, .114, .232, .127, .114, .057, .028, .033], phases: [.78, .82, .82, .06, .16, .89, .95, .75, .14] },
    { cents: 17.2, volume: .451, tone: [1, .837, .551, .336, .146, .125, .084, .063, .042], phases: [.68, .61, .51, .89, .05, .08, .11, .89, .89] },
];

$padB: stack(...padVoices.map(v => padB
        .add(note(v.cents / 100))
        .mul(gain(v.volume))
        .partials(pure(v.tone))
        .phases(pure(v.phases))))
    .s("user")
    .postgain(.4)
    .attack(1.2).release(.3);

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

// Moves a list from a higher note down to c1
const spread = (list: number[], n: number) => list.flatMap(v => [...Array(n - 1).fill(0), v]);

// One wave for each step of the bass
const waves = [
    spread([1, 1.1, 0, .1, .07], 4),
    spread([1, .3, .1, .1, .08], 4),
    spread([1, .16, 0, .1, .15], 4),
    [.45, .7, .8, .8, .14, .18, .05, .09, .1],
    spread([.5, .35, 1, .09, .5, .2, .28, .055, .05, .12, .06, 0, .03, .025, .06, .04], 2),
    [.67, 1, .22, .2, .14, .1, .25, .09, .28, .25, .09],
    spread([1], 8),
    [0,1,0,0,0,0,0,.7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.035, .03, .03, .035, .025, .025, .025, .01], //high overtones give it that nice metalic buzzy sound 
];

$bass: bass
    .s("user")
    .partials("<0 1 2 3 4 5 6 7>*4".fmap(i => waves[i]))
    .decay(.2).sustain(.2).release(.05)
    .gain("<.22 .16 .24 .45 .22 .45 .3 .5>*4");

$drone: drone
    .as("note:release:penv:vibmod").prelease(1.65)
    .add(note(-.08))
    .s("user")
    .partials(pure([1, .03, .35, .05, .11, .08, .016, .012, .012,0,0,0,0,0,0,0,0,0,0,0,0,0,.035, .03, .03, .035, .025, .025, .025, .01]))
    .attack(3.2).decay(3.2).sustain(.4)
    .room(.5)
    .vib("4")
    .gain(.1)

$piano: piano
        .as("note:gain")
        .s("gm_piano")
        .delay(".25:.1")
        .attack(0)
        .decay(.1)
        .sustain(.5)
        .release(.1)
        .pan("<.9 .1 .9 .1>*1.5")

$strings: strings
            .as("note:gain")
            .s("gm_pizzicato_strings")
            .delay(".55:.07:.6")
            .attack(0)
            .decay(.1)
            .sustain(.5)
            .release(.1)
            .pan("<.9 .1 .9 .1>*1.5")

$answer: sound("aquatic_bsectionlonger").slow(64).late(55.96)._compare(
    //{ loop: [72, 96] }
     { loop: [88, 110] }
    //{ loop: [76, 96] }
);
