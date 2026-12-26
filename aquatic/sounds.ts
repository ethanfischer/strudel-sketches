import { flutterSynth } from '../synths/flutter_synth';

export const padSound = (p: Pattern) => p
    .s('gm_pad_warm')
    .attack(2)
    .release(2)
    .snes()
    .delay(.4)
    .coarse(2)
    .lpf(3000)
    .gain(.7);

const padVoices = [
    { cents: -5.8, volume: .822, tone: [1, .147, .197, .205, .117, .062, .038, .031, .027], phases: [.18, .05, .36, .86, .89, .46, .54, .02, .13] },
    { cents: 0, volume: 1.296, tone: [1, .161, .135, .094, .067, .051, .043, .027, .02], phases: [.86, .95, .9, .39, 1, .99, .13, .06, .09] },
    { cents: 5.8, volume: .43, tone: [1, .514, .667, .133, .062, .033, .031, .024, .016], phases: [.12, .87, .59, .94, .51, .25, .04, .05, .83] },
    { cents: 11.5, volume: .626, tone: [1, .294, .114, .232, .127, .114, .057, .028, .033], phases: [.78, .82, .82, .06, .16, .89, .95, .75, .14] },
    { cents: 17.2, volume: .451, tone: [1, .837, .551, .336, .146, .125, .084, .063, .042], phases: [.68, .61, .51, .89, .05, .08, .11, .89, .89] },
];

export const padBSound = (p: Pattern) =>
    stack(...padVoices.map(v => p
        .add(note(v.cents / 100))
        .mul(gain(v.volume))
        .partials(pure(v.tone))
        .phases(pure(v.phases))))
        .s('user')
        .postgain(.4)
        .attack(1.2).release(.3);

export const monkeyoohSound = (p: Pattern) => p
    .attack(.05)
    .decay(.05)
    .sustain(.04)
    .delay(mini('.55:.25:.3'))
    .sound('sine')
    .fm(1)
    .fmh(1.01)
    .pan(mini('<.7 .2 .7 .2 .7 .2 .2 .7>'));

export const bassPadSound = (p: Pattern) => p
    .apply(flutterSynth)
    .attack(2.2)
    .decay(2.7)
    .sustain(.08)
    .release(.3)
    .snes();

export const tamborineSound = (p: Pattern) => p
    .s('tambourine')
    .decay(.1)
    .sustain(.2)
    .pan(mini('<.9 .1 .9 .1>*4'))
    .gain(mini('<.8 .4 .6 .3>*4'))
    .hpf(2000);

export const tamborineSound2 = (p: Pattern) => p
    .s('tambourine')
    .decay(.1)
    .sustain(.2)
    .pan(mini('<.9 .1 .9 .1>*4'))
    .gain(mini('<.8 .4 .6 .3>*4'))
    .hpf(2000);

export const breathSound = (p: Pattern) => p
    .clip(6).attack(.005).decay(1.2).sustain(0).release(.05)
    .set(mini('460:6:.4, 700:7:.6, 985:12:.9, 1110:11:.45, 1625:16:.4, 1200:1.5:.12').as(['bpf', 'bpq', 'gain']))
    .ftype('24db')
    .postgain(2);

export const clavSound = (p: Pattern) => p
    .attack(.0001).decay(.001).sustain(.0000).release(.0000)
    .set(mini('920:1:1, 1250:55:90, 2500:25:1, 5000:50:2').as(['bpf', 'bpq', 'gain']))
    .ftype('24db')
    .postgain(2);

// Makes the list for .partials() from { overtone number: volume }
const wave = (overtones: Record<number, number>) =>
    Array.from({ length: Math.max(...Object.keys(overtones).map(Number)) }, (_, i) => overtones[i + 1] ?? 0);

// One wave for each step of the bass
const bassOvertones: Record<number, number>[] = [
    { 2: .08, 4: .63, 5: .05, 7: .06, 8: 1, 10: .1, 12: .17, 20: .08, 24: .03 },
    { 4: 1, 8: .3, 12: .2, 16: .08, 20: .08 },
    { 3: .05, 4: 1, 8: .23, 10: .05, 12: .4, 16: .1, 20: .25, 24: .05, 28: .05, 32: .03, 40: .02 },
    { 1: .34, 2: .57, 3: 1, 4: .76, 5: .14, 6: .24, 7: .05, 8: .1, 9: .1, 10: .03, 11: .03, 12: .04, 15: .03, 16: .03, 20: .04 },
    { 1: .07, 2: .85, 3: .18, 4: .24, 5: .04, 6: 1, 7: .05, 8: .11, 9: .05, 10: .65, 12: .07, 14: .18, 18: .1, 20: .24, 22: .06, 32: .04, 40: .02 },
    { 1: .4, 2: 1, 3: .27, 4: .12, 5: .23, 6: .03, 7: .27, 8: .1, 9: .2, 10: .17, 11: .08, 12: .05, 13: .04, 14: .04, 16: .04, 17: .04, 19: .05, 21: .04 },
    { 1: .1, 2: .05, 5: .04, 7: .06, 8: 1, 9: .09, 24: .04 },
    { 1: .04, 2: 1, 3: .04, 7: .09, 8: .89, 9: .1, 10: .09, 11: .08, 13: .03, 14: .03, 22: .03, 23: .06, 24: .19, 25: .07, 26: .08, 27: .04, 28: .03, 29: .06, 30: .07, 39: .03, 40: .02 }, //high overtones give it that nice metalic buzzy sound
];
const waves = bassOvertones.map(wave);

export const bassSound = (p: Pattern) => p
    .s('user')
    .partials(mini('<0 1 2 3 4 5 6 7>*4').fmap((i: number) => waves[i]))
    .decay(.2).sustain(.2).release(.05)
    .gain(mini('<.23 .16 .23 .37 .22 .38 .27 .46>*4'));

export const droneSound = (p: Pattern) => p
    .as(['note', 'release', 'penv', 'vibmod']).prelease(1.65)
    .add(note(-.08))
    .s('user')
    .partials(pure([1, .03, .35, .05, .11, .08, .016, .012, .012,0,0,0,0,0,0,0,0,0,0,0,0,0,.035, .03, .03, .035, .025, .025, .025, .01]))
    .attack(3.2).decay(3.2).sustain(.4)
    .room(.5)
    .vib(4)
    .gain(.1);

export const pianoSound = (p: Pattern) => p
    .as(['note', 'gain'])
    .s('piano')
    .delay(mini('.25:.1'))
    .attack(0)
    .decay(.1)
    .sustain(.5)
    .release(.1)
    .pan(mini('<.9 .1 .9 .1>*1.5'));

export const stringsSound = (p: Pattern) => p
    .as(['note', 'gain'])
    .s('gm_pizzicato_strings')
    .delay(mini('.55:.07:.6'))
    .attack(0)
    .decay(.1)
    .sustain(.5)
    .release(.1)
    .pan(mini('<.9 .1 .9 .1>*1.5'));

export const harpSound = (p: Pattern) => p
    .s('user')
    .partials(pure([1, .27, .18, .03]))
    .attack(.005)
    .decay(.08)
    .sustain(0)
    .delay(mini('1:.15:.2'))
    .gain(.06);

export const harmonicaSound = (p: Pattern) => p
    .fmap((value: number | number[]) => {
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

export const fluteSound = (scale: string) => (p: Pattern) => p
    .fmap((value: number | number[]) => {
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
    .superimpose((voice: Pattern) => voice.add(note(-.07)).phases(pure(Array(8).fill(.5))))
    .off(5/16, (echo: Pattern) => echo.mul(velocity(.42)).pan(.37));
