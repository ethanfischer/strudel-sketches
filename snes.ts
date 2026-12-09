// A small town tune. 4 cycles plain, then the same 4 cycles with .snes() (lib.ts), so you can compare.
// To always hear the SNES version, change "<0!4 1!4>" to "1".
setcpm(100/4)

const ab = (p: Pattern) => p.when("<0!4 1!4>", (x: Pattern) => x.snes())

$strings: note("<[a3,c4,f4] [a3,d4,f4] [bb3,d4,f4] [g3,c4,e4]>")
  .s("gm_string_ensemble_1").gain(.5).apply(ab)

$harp: note("<[f4 a4 c5 a4 f4 a4 c5 a4] [d4 f4 a4 f4 d4 f4 a4 f4] [d4 f4 bb4 f4 d4 f4 bb4 f4] [c4 e4 g4 e4 c4 e4 g4 e4]>")
  .s("gm_orchestral_harp").gain(.6).apply(ab)

$bass: note("<[f2 c3 f2 c3] [d2 a2 d2 a2] [bb1 f2 bb1 f2] [c2 g2 c2 g2]>")
  .s("gm_pizzicato_strings").apply(ab)

$flute: note("<[c5@2 f5@2 a5@2 g5 f5] [e5@2 d5@4 a4@2] [d5@2 f5@2 bb5@2 a5 g5] [a5@2 g5@6]>")
  .s("gm_flute").apply(ab)

$drums: s("bd [~ bd] sd ~, hh*8").gain(.7).apply(ab)
