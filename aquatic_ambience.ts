const jungle = (p: Pattern) => p.snes().delaytime(.25).delayfeedback(.55)
const cpm = 72 
setcpm(cpm)

const p1 = stack(note("eb5").gain(.4), note("g5").gain(.7), note("d6"));
const p2 = stack(note("c5").gain(.4), note("eb5").gain(.7), note("bb5")); //t 0:34
const p3 = stack(note("eb5").gain(.4), note("f5").gain(.7), note("bb5")); //t 0:34
const pad = arrange([8, p1], [8, p1], [8, p1], [8, p1], [8, p1], [8, p2], [8, p3]);
$pad: pad
        .s("gm_pad_warm")
        .attack(2)
        .release(2)
        .apply(jungle)
        .delay(.4)
        .lpf(3000)

const bp1 = stack(note("c3"));
const bp2 = stack(note("ab2"));
const bp3 = stack(note("f2"));
const bp4 = stack(note("d3"));
const bassPad = arrange([8, bp1], [8, bp2], [8, "~"],[8, bp1], [8, bp2], [8, bp3], [8, bp4])
$bassPad: bassPad
            .s("gm_pad_warm")
            .attack(0.25)
            .release(1.5)
            .apply(jungle)
            .delay(.4)
            .lpf(200)


const m1 = note("d5 eb5 bb4 g4");
const m2 = note("[c5 bb4 eb4 f4 ab4 g4 c4 eb4]/2");
const m3 = note("[ab4 g4 bb4 f4 ab4 g4 c4 eb4]/2");
const m4 = note("[eb5 d5 g4 bb4 c5 bb4 d4 f4]/2");
const monkeyooh = arrange([8, m1], [8, m2], [8, "~"], [8, m1], [8, m2], [8, m3], [8, m4]);
$monkeyooh: monkeyooh
            .attack(.05)
            .decay(.05)
            .sustain(.04)
            .delay(".55:.25:.3")
            .sound("sine")
            .fm(1)
            .fmh(1.01)
            .pan(sine.slow(2))
            .fadeIn(4)

const cycles = 23.5;
const riseSecs = cycles * 60 / cpm;  
const riseSemitones = 14;
const section = (p: Pattern) => stack(
    p.tremolo(11.9).tremolophase(0).add(note(-.18)),
    p.tremolo(12.3).tremolophase(.3),
    p.tremolo(13.9).tremolophase(.7).add(note(.18))
).gain(.5)
const risingEffects = (p: Pattern) => p
            .apply(section)
            .s("gm_string_ensemble_2")
            //.hpf(3000) 
            .attack(4)
            .penv(riseSemitones)
            .pattack(riseSecs)
            .slow(cycles)
            .gain(.2)
const rising = arrange([1, note("a6")], [.34, "-"], [1, note("a6")])
const rising2 = arrange([1, note("b6")], [.333, "-"], [1, note("b6")])
const rising3 = arrange([1, freq(3500)], [.333, "-"], [1, freq(3500)])

$rising: rising.apply(risingEffects).pan(0);
$rising2: rising2.apply(risingEffects).pan(1);
$rising3: rising3.apply(section)
            .s("gm_string_ensemble_2")
            //.hpf(5000) 
            .attack(4)
            .slow(cycles)
            .gain(.2)

//3.6k
//3.9k

//all(x => x.fadeIn(2));
