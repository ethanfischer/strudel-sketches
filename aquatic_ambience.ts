import { rise } from "./synths/rising_synth";
import { padSound, padBSound, monkeyoohSound, bassPadSound, tamborineSound, tamborineSound2, breathSound, bassSound, droneSound, pianoSound, stringsSound, harpSound, clavSound, harmonicaSound, fluteSound } from "./aquatic/sounds";

const cpm = 74.895 
setcpm(cpm)

const sectionA = sectionOnce(0, 56);
const sectionB = sectionLoop(56, 96);

const pad = sectionA([24, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(24)],
                    [16, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(16)], 
                    [8, (stack(note("c5").gain(.4), note("eb5").gain(.5), note("bb5").gain(.5))).fade(8)],
                    [8, (stack(note("eb5").gain(.4), note("f5").gain(.5), note("bb5").gain(.5))).fade(8)],
);

const monkeyooh = sectionA([8, (note("d5 eb5 bb4 g4"))], [8, (note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2"))], [8, "~"], [8, (note("d5 eb5 bb4 g4"))],
                          [8, (note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2"))], [8, (note("[ab4 g4 bb4 f4 ab4 g4 c4 eb4]/2"))], [8, (note("[eb5 d5 g4 bb4 c5 bb4 d4 f4]/2"))]).fade(8,2,.1);

const bassPad = sectionA([8, (note("c3").slow(8))], [8, (note("ab2").slow(8))], [8, "~"], [8, (note("c3").slow(8))], [8, (note("ab2").slow(8))], 
                        [8, (note("f2").slow(8))], [8, (note("d3").slow(8))]);

const rising = sectionA([56, "<13@24 22@32>"]);
const rising2 = sectionA([56, "<11@22 -@2 20@32>"]);

const tamborine = sectionB([32, (n("<x!4 -!12>*4"))]);

const breath = sectionB([32, s("<- - - - pink - - - - - - - - - - ->*4")]);

const bass = sectionB(
                    [8, n("<0>*4").scale("C:Major").transpose(-24)],
                    [8, n("<0!6 7 7>*4").scale("Ab:major").transpose(-36)],
                    [8, n("<0>*4").scale("C:Major").transpose(-24)],
                    [8, n("<0!6 7 7>*4").scale("Ab:major").transpose(-36)],
                    [8, n("<0!6 7 7>*4").scale("F:major").transpose(-36)],
                    [8, n("<0>*4").scale("D:major").transpose(-24)],
                    [8, n("<0>*4").scale("C:Major").transpose(-24)],
                    [8, n("<0!6 7 7>*4").scale("Ab:major").transpose(-36)],
                    [8, n("<0>*4").scale("C:Major").transpose(-24)],
                    [8, n("<0!6 7 7>*4").scale("Ab:major").transpose(-36)],
                    [8, n("<0!6 7 7>*4").scale("F:minor").transpose(-36)],
                    [8, n("<0>*4").scale("D:major").transpose(-24)],
);

const padB = sectionB(
                    [8, stack(note("eb4").gain(.06), note("g4").gain(.07), note("d5").gain(.065)).slow(8)],
                    [8, stack(note("c4").gain(.055), note("eb4").gain(.1), note("bb4").gain(.08)).slow(8)],
                    [8, stack(note("eb4").gain(.06), note("g4").gain(.07), note("d5").gain(.065)).slow(8)],
                    [16, stack(note("c4").gain(.055), note("eb4").gain(.1), note("bb4").gain(.08)).slow(8)],
                    [8, stack(note("c4").gain(.055), note("bb4").gain(.08), note("f4").gain(.1)).slow(8)],
                    [8, stack(note("eb4").gain(.06), note("g4").gain(.07), note("d5").gain(.065)).slow(8)],
                    [8, stack(note("c4").gain(.055), note("eb4").gain(.1), note("bb4").gain(.08)).slow(8)],
                    [8, stack(note("eb4").gain(.06), note("g4").gain(.07), note("d5").gain(.065)).slow(8)],
                    [8, stack(note("c4").gain(.055), note("eb4").gain(.1), note("bb4").gain(.08)).slow(8)],
                    [8, stack(note("c4").gain(.055), note("eb4").gain(.1), note("bb4").gain(.08)).slow(8)],
                    [8, stack(note("c4").gain(.055), note("f4").gain(.08), note("bb4").gain(.05)).slow(8)],
);

const piano = sectionB([17, "~"],
                      [8, "<- - d6:.4 eb6:.5 bb6:.9 d6:.1 eb6:.2 bb6:.5 d6:.05 eb6:.06 bb6:.1 d6:.05 eb6:.05 bb6:.0 - ->*4"],
                      [7, "~"], 
                      [8, "<ab6:.5 g6:.5 bb6:.5 f6:.5 ab6:.5 g6:.5 c6:.5 eb6:.5>*4"]);

const piano2 = sectionB([88, "~"], [8, "<bb7:.5 bb6:.5 bb7:.3 bb6:.3 bb7:.1 bb6:.1 bb7:.05 bb6:.05 -@8>*4"]);

const strings = sectionB([24, "~"], [4, "<d6:.5 eb6:.5 bb5:.5 d6:.4 eb6:.4 bb5:.4 d6:.3 eb6:.3 bb5:.3 d6:.05 eb6:.05 bb5:.0 - - - ->*4"]);

const harp = sectionB([45, "~"], [3, note("[d3 eb3 f3 g3 bb3 c4 ~ ~ d4 eb4 f4 g4 bb4 c5 ~ ~ d5 eb5 f5 g5 bb5 c6 ~ ~ d6 eb6 f6 g6 bb6 c7 ~ ~]").slow(3).late(3/16)]);

const drone = sectionB([8, "~"], [8, "g5:.1:0:.24".slow(8)], [8, "~"], [8, "d6:6:2:.13 ~".slow(8)]);

const kickdrum = sectionB([48, "~"], [48, s("<bd - - ->")]).lpf(1500);
const clav = sectionB([48, "~"], [48, s("< -!4 pink - - ->*2")]);
const tamborine2 = sectionB([48, "~"], [48, n("<- - x ->*2")]);

const harmonica = sectionB([48, "~"], 
                          [16, "<-@4 8@2:-2 7 4@9 -@2 8:-2 7 8@2 9 10@3:-2 9 8@3 6@2 6@4 6@1.5 7@1.5:-2:.2:1 2@11 -@2 6@1.5 7@1.5:-2:.2:1 2@9 >*4"],
                          [16, "<-@4 8@2:-2 7 4@9 -@2 8:-2 7 8@2 9 10@3:-2 11 13@3 14@2:-2:.3 9@4 6@1.5 7@1.5:-2:.2:1 2@5 13@1.5 14@1.5:-2:.2:1 9@5 6@1.5 7@1.5:-2:.2:1 2@3 -@4>*4"]);

const flute = sectionB([80, "~"], 
                          [12, "<-@2 12 11 12@2 11 12@3 11 7@6:.7 - 12 11 12@2 11 13@3 12 11@3 10@13 -@5>*4"]);

$pad: pad.apply(padSound);
$padB: padB.apply(padBSound);
$monkeyooh: monkeyooh.apply(monkeyoohSound);
$bassPad: bassPad.apply(bassPadSound);
$rising: rising.apply(rise(96.85, cpm)).gain(.085).pan(0);
$rising2: rising2.apply(rise(97.34, cpm)).gain(.05).pan(1);
$tamborine: tamborine.apply(tamborineSound);
$breath: breath.apply(breathSound);
$bass: bass.apply(bassSound);
$drone: drone.apply(droneSound);
$piano: piano.apply(pianoSound);
$piano2: piano2.apply(pianoSound).add(note(-.25));
$strings: strings.apply(stringsSound);
$harp: harp.apply(harpSound);
$drums: kickdrum.bank("AkaiMPC60").delay(".5:.2:.6").gain(.3)
$clav: clav.apply(clavSound).delay(".25:.2:.6")
$tamborine2: tamborine2.apply(tamborineSound2).delay(".75:.2:.6");
$harmonica: harmonica.apply(harmonicaSound).scale('C4:minor').gain(.06);
$flute: flute.apply(fluteSound('C4:minor'));

$answer: sound("aquatic_ambience").begin(.943 / 202.675).slow(256)._compare(
    { loop: [0, 266] }
    //{ loop: [56, 999] } //section B
);

S$test: note("0 2 4 1 3").scale("c:minor").s("user").partials(pure([1,0,0,0,0,.5,.5,.75]));
_$test: note("0 2 4 1 3").scale("c:minor").s("user").partials(pure([1,0,0,0,0,0,0,1]));
_$test: note("0 2 4 1 3").scale("c:minor").s("user").partials(pure([1,0,1,0,1,0,1,0]));
_$test: note("0 2 4 1 3").scale("c:minor").s("user").partials(pure([0,1,0,1,0,1,0,1]));
_$test: note("0 2 4 1 3").scale("c:minor").s("user").partials(pure([1,1,1,1,1,1,1,1]));
