const jungle = (p: Pattern) => p.snes().delaytime(.25).delayfeedback(.55)
const cpm = 70
setcpm(cpm)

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
            .release(1.5)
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

const cycles = 64+12;
const riseSecs = cycles * 60 / cpm;  
const riseSemitones = 32;
const rising = note("g8")
            .s("gm_string_ensemble_2")
            .bandf(1200) 
            .bandq(1.5)
            .attack(12)
            .decay(riseSemitones - (riseSemitones/4))
            .sustain(0)
            .release(0)
            .penv(riseSemitones)
            .pattack(riseSecs)
            .slow(riseSecs);

$rising: rising;
$rising2: rising.late(riseSecs/4)
$rising3: rising.late(riseSecs/2)
$rising4: rising.late(riseSecs - (riseSecs/4))
