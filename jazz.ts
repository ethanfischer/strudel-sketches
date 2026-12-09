const chords1 = chord("A-7 A-6 A-b6 D-7 G-9@4").slow(8);
const chords2 = chord("C-7 D7b9 G-11 G-69 C-7 D7b9 G-11@2").slow(8);
const chords3 = chord("F^7@2 Bb^7#11@2 B-7b5@2 E7sus@2").slow(8);
const chords = arrange([16, chords1], [8, chords2], [16, chords1], [8, chords3])

$piano: chords.struct("x*8").degradeBy(.8).anchor(irand(7).add(64)).mode("duck").voicing().gain(rand.early(.37).range(.05, 1)) .s("piano")
$bass: n("0 1 2 3").sometimesBy(.15, x => x.ply(2)).set(chords).mode("root:d2").voicing()
        .transpose("[0 7]*4").gain(1.5).mul(velocity(rand.early(.53).range(.75, 1))).sound("gm_acoustic_bass")
$drums: stack( s("rd [rd rd] rd [rd rd]").gain(".8 [1 .55] .8 [1 .55]"),s("~ hh ~ hh").gain(.7), s("bd - bd -")
              .gain(.3), s("sd*8").degradeBy(.8).gain(".25 .2"),                      ) .velocity(perlin.fast(3)
              .range(.8, 1)).nudge(rand.early(.37).range(0, .012)).bank("YamahaRM50")
$clarinet: n("0@4").set(chords).mode("above").voicing().lpf(500).sound("gm_clarinet");
$strings: n("0@4").set(chords).mode("duck").voicing().lpf(1000).sound("gm_string_ensemble_1");
$trumpet: n("0@4").set(chords).mode("below").voicing().lpf(1500).sound("gm_trumpet");
$trombone: n("0@2 0@2").set(chords).mode("root").voicing().lpf(1500).sound("gm_trombone");
$guitar: n("0*4").set(chords).voicing().lpf(4000).sound("gm_acoustic_guitar_nylon");

all(x => x.swing(4).room(1).roomsize(1))
