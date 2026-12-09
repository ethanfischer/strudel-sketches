setcpm(90/4)

//const falling = (p: Pattern) => p
//  .attack(.05)
//  .pattack(.05)
//  .penv(3)
//  .panchor(1)
//  .pdecay(2.6)
//  .psustain(.8)
//  .prelease(1)
//  .release(1)
//  .clip(.6)

//$: cat(note("gb5 - - - "), note("-*4"), note("-*4"), note("-*4"))
//    .s("sine")
//    //.vib(4)
//    //.vibmod(.2)
//    .apply(falling)
//    .room(.25)
//    .roomsize(200)

_$horn: note("e2*6")
        .s("saw")
        .lpf(1)
        .lpattack("<.20>")
        .lpdecay("<.20>")
        .lpsustain("<.001>")
        .lpenv("<12>")

        // .lpdecay(1)
        // .lpsustain(2)
        // .lprelease(2)

