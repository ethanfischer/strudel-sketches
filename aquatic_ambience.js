// @title Aquatic Ambience (Donkey Kong Country), composed by David Wise

addMethods(); // .fade() and .snes()

const cpm = 74.895
setcpm(cpm)
//all(x => x.early(56))

const sectionA = sectionOnce(0, 56);
const sectionB = sectionLoop(56, 96);

const pad = sectionA([24, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(24)],
                    [16, (stack(note("eb5").gain(.4), note("g5").gain(.5), note("d6").gain(.5))).fade(16)],
                    [8, (stack(note("c5").gain(.4), note("eb5").gain(.5), note("bb5").gain(.5))).fade(8)],
                    [8, (stack(note("eb5").gain(.4), note("f5").gain(.5), note("bb5").gain(.5))).fade(8)],
);

const monkeyooh = sectionA([8, (note("d5 eb5 bb4 g4"))], [8, (note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2"))], [8, "~"], [8, (note("d5 eb5 bb4 g4"))],
                          [8, (note("[c5 bb4 eb4 f4 ab4 g4 eb4 c4]/2"))], [8, (note("[ab4 g4 bb4 f4 ab4 g4 c4 eb4]/2"))], [8, (note("[eb5 d5 g4 bb4 c5 bb4 d4 f4]/2"))]).fade(8,2,.2);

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
                      [8, "<- - d6:.4 eb6:.5 bb6:.4 d6:.1 eb6:.2 bb6:.3 d6:.05 eb6:.06 bb6:.1 d6:.05 eb6:.05 bb6:.0 - ->*4"],
                      [7, "~"],
                      [8, "<ab6:.5 g6:.5 bb6:.5 f6:.5 ab6:.5 g6:.5 c6:.4 eb6:.4>*4"]);

const piano2 = sectionB([88, "~"], [8, "<bb7:.5 bb6:.5 bb7:.3 bb6:.3 bb7:.1 bb6:.1 bb7:.05 bb6:.05 -@8>*4"]);

const strings = sectionB([24, "~"], [4, "<d6:.5 eb6:.5 bb5:.5 d6:.4 eb6:.4 bb5:.4 d6:.3 eb6:.3 bb5:.3 d6:.2 eb6:.1 bb5:.05 - - - ->*4"]);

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

// Sounds ----------------------------------------------------------------------------------------------

function padSound(p) {
    return p
        .s('gm_pad_warm')
        .attack(2)
        .release(2)
        .snes()
        .delay(.4)
        .coarse(2)
        .lpf(3000)
        .gain(.7);
}

function padBSound(p) {
    const padVoices = [
        { cents: -5.8, volume: .822, tone: [.9865, .1337, .2861, .1582, .0859, .0657, .0403, .0305, .0201], phases: [.3152, .0552, .411, .759, .8326, .4623, .5377, .0203, .217] },
        { cents: 0, volume: 1.296, tone: [.7718, .1465, .1011, .1258, .067, .0508, .032, .0236, .0155], phases: [.759, .9448, .8563, .421, 0, .99, .217, .0691, .1219] },
        { cents: 5.8, volume: .43, tone: [.7324, .3829, .835, .1164, .0622, .0467, .0291, .0218, .0147], phases: [.1922, .783, .5704, .9309, .51, .375, .0426, .0552, .6998] },
        { cents: 11.5, volume: .626, tone: [1.2528, .29, .1125, .2031, .1096, .0837, .0519, .0396, .0255], phases: [.6434, .6848, .6848, .0691, .2829, .8326, .9448, .625, .241] },
        { cents: 17.2, volume: .451, tone: [1.5387, 1.1202, .5532, .2467, .1328, .1006, .0617, .0463, .0308], phases: [.6001, .579, .51, .8326, .0552, .1022, .1674, .8326, .8326] },
    ];

    return stack(...padVoices.map(v => p
            .add(note(v.cents / 100))
            .mul(gain(v.volume))
            .partials(pure(v.tone))
            .phases(pure(v.phases))))
            .s('user')
            .postgain(.4)
            .attack(1.2).release(.3);
}

function monkeyoohSound(p) {
    return p
        .attack(.05)
        .decay(.05)
        .sustain(.04)
        .delay(mini('.55:.25:.3'))
        .sound('sine')
        .fm(1)
        .fmh(1.01)
        .pan(mini('<.7 .2 .7 .2 .7 .2 .2 .7>'));
}

function bassPadSound(p) {
    return p
        .apply(flutterSynth)
        .attack(2.2)
        .decay(2.7)
        .sustain(.08)
        .release(.3)
        .snes();
}

function rise(end, cpm) {
    return (p) =>
        p.withHap((hap) => hap.withValue((semitones) => {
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
                .sustain(.4);
}

function tamborineSound(p) {
    return p
        .s('tambourine')
        .decay(.1)
        .sustain(.2)
        .pan(mini('<.9 .1 .9 .1>*4'))
        .gain(mini('<.8 .4 .6 .3>*4'))
        .hpf(2000);
}

function tamborineSound2(p) {
    return p
        .s('tambourine')
        .decay(.1)
        .sustain(.2)
        .pan(mini('<.9 .1 .9 .1>*4'))
        .gain(mini('<.8 .4 .6 .3>*4'))
        .hpf(2000);
}

function breathSound(p) {
    return p
        .clip(6).attack(.005).decay(1.2).sustain(0).release(.05)
        .set(mini('460:24:.4, 700:28:.6, 985:48:.9, 1110:44:.45, 1625:64:.4, 1200:6:.12').as(['bpf', 'bpq', 'gain']))
        .ftype('24db')
        .postgain(2);
}

function bassSound(p) {
    // Makes the list for .partials() from { overtone number: volume }
    const wave = (overtones) => Array.from({ length: Math.max(...Object.keys(overtones).map(Number)) }, (_, i) => overtones[i + 1] ?? 0);
    const waves = [
        { 2: .08, 4: .63, 5: .05, 7: .06, 8: 1, 10: .1, 12: .17, 20: .08, 24: .03 },
        { 4: 1, 8: .3, 12: .2, 16: .08, 20: .08 },
        { 3: .05, 4: 1, 8: .23, 10: .05, 12: .4, 16: .1, 20: .25, 24: .05, 28: .05, 32: .03, 40: .02 },
        { 1: .34, 2: .57, 3: 1, 4: .76, 5: .14, 6: .24, 7: .05, 8: .1, 9: .1, 10: .03, 11: .03, 12: .04, 15: .03, 16: .03, 20: .04 },
        { 1: .07, 2: .85, 3: .18, 4: .24, 5: .04, 6: 1, 7: .05, 8: .11, 9: .05, 10: .65, 12: .07, 14: .18, 18: .1, 20: .24, 22: .06, 32: .04, 40: .02 },
        { 1: .4, 2: 1, 3: .27, 4: .12, 5: .23, 6: .03, 7: .27, 8: .1, 9: .2, 10: .17, 11: .08, 12: .05, 13: .04, 14: .04, 16: .04, 17: .04, 19: .05, 21: .04 },
        { 1: .1, 2: .05, 5: .04, 7: .06, 8: 1, 9: .09, 24: .04 },
        { 1: .04, 2: 1, 3: .04, 7: .09, 8: .89, 9: .1, 10: .09, 11: .08, 13: .03, 14: .03, 22: .03, 23: .06, 24: .19, 25: .07, 26: .08, 27: .04, 28: .03, 29: .06, 30: .07, 39: .03, 40: .02 }, //high overtones give it that nice metalic buzzy sound
    ].map(wave);

    return p
        .s('user')
        .partials(mini('<0 1 2 3 4 5 6 7>*4').fmap((i) => waves[i]))
        .decay(.2).sustain(.2).release(.05)
        .gain(mini('<.23 .16 .23 .37 .22 .38 .27 .46>*4'));
}

function droneSound(p) {
    return p
        .as(['note', 'release', 'penv', 'vibmod']).prelease(1.65)
        .add(note(-.08))
        .s('user')
        .partials(pure([1, .03, .35, .05, .11, .08, .016, .012, .012,0,0,0,0,0,0,0,0,0,0,0,0,0,.035, .03, .03, .035, .025, .025, .025, .01]))
        .attack(3.2).decay(3.2).sustain(.4)
        .room(.5)
        .vib(4)
        .gain(.1);
}

function pianoSound(p) {
    return p
        .as(['note', 'gain'])
        .s('gm_piano')
        .delay(mini('.25:.1'))
        .attack(0)
        .decay(.1)
        .sustain(.5)
        .release(.1)
        .pan(mini('<.9 .1 .9 .1>*1.5'));
}

function stringsSound(p) {
    return p
        .as(['note', 'gain'])
        .s('gm_pizzicato_strings')
        .delay(mini('.55:.07:.6'))
        .attack(0)
        .decay(.1)
        .sustain(.5)
        .release(.1)
        .pan(mini('<.9 .1 .9 .1>*1.5'));
}

function harpSound(p) {
    return p
        .s('user')
        .partials(pure([1, .27, .18, .03]))
        .attack(.005)
        .decay(.08)
        .sustain(0)
        .delay(mini('1:.15:.2'))
        .gain(.06);
}

function clavSound(p) {
    return p
        .attack(.0001).decay(.001).sustain(.0000).release(.0000)
        .set(mini('920:1:1, 1250:55:90, 2500:25:1, 5000:50:2').as(['bpf', 'bpq', 'gain']))
        .ftype('24db')
        .postgain(2);
}

function harmonicaSound(p) {
    return p
        .fmap((value) => {
            const [note, penv = 0, pdecay = .2, bend = 0] = [value].flat();
            return { note, penv, pdecay, attack: bend ? .04 : .09, velocity: bend ? .63 : 1 };
        })
        .s('user')
        .partials(pure([1.05, .42, 1, .06, .28, .04, .2, .035, .1, .055, .025, .015, .012, .01, .015]))
        .decay(2.5)
        .sustain(.45)
        .vib(5)
        .vibmod(.04)
        .release(.04)
        .room(1.5)
        .delay(mini('.45:.25:.15'))
        .orbit(2);
}

function fluteSound(scale) {
    return (p) => p
        .fmap((value) => {
            const [note, velocity = 1] = [value].flat();
            return { note, velocity };
        })
        .scale(scale)
        .s('user')
        .partials(pure([1, .22, .36, .14, .14, .055, .028, .022]))
        .attack(.17)
        .decay(2.5)
        .sustain(.45)
        .release(.04)
        .gain(.072)
        .pan(.64)
        .superimpose((voice) => voice.add(note(-.07)).phases(pure(Array(8).fill(.5))))
        .off(5/16, (echo) => echo.mul(velocity(.42)).pan(.37));
}

function flutterSynth(p) {
    const wavesPerLoop = 114;
    const flutterSines = [
        [1, -2, .3336, .1198],
        [1, -1, .4183, .7805],
        [1, 0, .9986, .7499], 
        [1, 1, .4796, .7499],

        [2, -3, .132, .9086],
        [2, -2, .4417, .3095],
        [2, -1, .2801, .1601],
        [2, 0, .3511, .7805],
        [2, 1, .3064, .5984],
        [2, 2, .319, .6891],
        [2, 3, .28, .5595],

        [3, -3, .0573, .4437],
        [3, -1, .1011, .9487],
        [3, 0, .0982, .6465],
        [3, 1, .1007, .2986],
        [3, 3, .0626, .7522],
    ];

    const levels = Array(4 * wavesPerLoop).fill(0);
    const phases = Array(4 * wavesPerLoop).fill(0);
    for (const [harmonic, detune, level, phase] of flutterSines) {
        const multiple = harmonic * wavesPerLoop + detune;
        levels[multiple - 1] = level; 
        phases[multiple - 1] = phase;
    }
    const semitonesDown = 12 * Math.log2(wavesPerLoop);
    return p.sub(note(semitonesDown)).s('user').partials(pure(levels)).phases(pure(phases));
}

// Helpers ---------------------------------------------------------------------------------------------

function sectionLoop(start, cycles) {
    return (...parts) => {
        const used = parts.reduce((sum, [length]) => sum + length, 0);
        if (used > cycles) throw new Error(`The parts are ${used} cycles long, but the section has only ${cycles}`);
        const rest = used < cycles ? [[cycles - used, silence]] : [];
        return arrange(...parts, ...rest).ribbon(0, cycles).late(start).filterWhen((t) => t >= start);
    };
}

function sectionOnce(start, cycles) {
    return (...parts) =>
        sectionLoop(start, cycles)(...parts).filterWhen((t) => t < start + cycles);
}

function addMethods() {
    Pattern.prototype.snes = function () {
        return this.coarse(3).lpf(5000).delay(.35).delaytime(.25).delayfeedback(.55);
    };

    Pattern.prototype.fade = function (cycles, fadeInCycles = 0, endVolume = .25 ** (cycles / 24)) {
        const volume = (cycle) =>
            endVolume ** (cycle < fadeInCycles ? 1 - cycle / fadeInCycles : (cycle - fadeInCycles) / (cycles - fadeInCycles));
        return this.mul(postgain(saw.range(0, cycles).slow(cycles).fmap(volume)));
    };
}
