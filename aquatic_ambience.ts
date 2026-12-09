const jungle = (p: Pattern) => p.snes().delaytime(.25).delayfeedback(.55)
setcpm(70)

const p1 = stack(note("d6"), note("g5").gain(.7), note("eb5").gain(.4));
const p2 = stack(note("d6"), note("g5").gain(.7), note("eb5").gain(.4));
const pad = arrange([8, p1], [8, p2]);
$pad: pad
        .s("gm_pad_warm")
        .attack(2)
        .release(2)
        .apply(jungle)
        .delay(.4)
        .lpf(3000)

const bp1 = stack(note("c3"));
const bp2 = stack(note("ab2"));
const bassPad = arrange([8, bp1], [8, bp2])
$bassPad: bassPad
            .s("gm_pad_warm")
            .attack(1.5)
            .release(2)
            .apply(jungle)
            .delay(.4)
            .lpf(200)


const m1 = note("d5 eb5 bb4 g4");
const m2 = note("[c5 bb4 eb4 f4 ab4 g4 c4 eb4]/2");
const monkeyooh = arrange([8, m1], [8, m2]);
$monkeyooh: monkeyooh
            .attack(.05)
            .decay(.05)
            .sustain(.04)
            .delay(".55:.25:.3")
            .sound("sine")
            .fm(1)
            .fmh(1.01)
            .pan(sine.slow(2))

const rising = note("g7")
            .s("gm_string_ensemble_2")
            .bandf(2319) //1319 is e6
            .bpenv(10/ 12) // 10 semi tones (param is in ocataves so divide by 12)
            .bpattack(16)
            .bandq(8)
            .attack(6)
            .decay(12)
            .sustain(0)
            .release(0)
            .penv(16)
            .pattack(16)
            .slow(16);

$rising: rising;
$rising2: rising.late(6)
