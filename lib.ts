// Helpers for all sketches. The dev page runs this file before each sketch, and <leader>my puts it in front of the
// copied code, so the helpers also work on strudel.cc. Use 'single quotes' here: in Strudel, "double quotes" are
// mini-notation, and the dev page runs this file as plain JavaScript.

declare global {
    interface Pattern {
        /** For each cycle, the pattern changed by one of the functions, at random: pat.oneOf(p => p.fast(2), p => p.rev()) */
        oneOf(...changes: ((p: Pattern) => Pattern)[]): Pattern;
        /**
         * Near to the SNES sound chip: a lower sample rate, a soft top (the chip smooths each sample) and a short
         * echo. Set an effect again after it to change it: pat.snes().delay(.6)
         */
        snes(): Pattern;
        /**
         * Fades the pattern in and then out, again and again: pat.fade(8, 2, .1) does it every 8 cycles.
         * In arrange, give it the length of the section: arrange([8, verse.fade(8)], [4, chorus])
         * Each note gets its volume when it starts, so one long note does not fade.
         * @param cycles the length of one fade in and out
         * @param fadeInCycles how many of these cycles fade in. After them, the pattern is at its loudest. Default: 0
         * @param endVolume the volume at the end, from 0 to 1. Default: 12 dB less for each 24 cycles (.25 is -12 dB)
         */
        fade(cycles: number, fadeInCycles?: number, endVolume?: number): Pattern;
    }
    /**
     * Calls make once for each cycle, with the cycle number, and plays the pattern that it returns for that cycle.
     * So state in make, for example a counter, changes once per cycle.
     */
    var eachCycle: (make: (cycle: number) => Pattern) => Pattern;
}

Pattern.prototype.oneOf = function (...changes: ((p: Pattern) => Pattern)[]) {
    return randcat(...changes.map(change => change(this)));
};

Pattern.prototype.snes = function () {
    // Strudel applies lpf before coarse, so the lpf does not remove the noise from coarse. With coarse(2), the noise
    // is above 19 kHz and you do not hear it. coarse(3) holds each value for 3 samples: 16 kHz at 48 kHz.
    // No crush: BRR keeps the quiet parts clean and adds noise to the loud parts, and crush does the opposite.
    return this.coarse(3).lpf(5000).delay(.35).delaytime(.25).delayfeedback(.55);
};

Pattern.prototype.fade = function (cycles: number, fadeInCycles = 0, endVolume = .25 ** (cycles / 24)) {
    const volume = (cycle: number) =>
        cycle < fadeInCycles ? cycle / fadeInCycles : endVolume ** ((cycle - fadeInCycles) / (cycles - fadeInCycles));
    // The saw counts from 0 up to cycles, then starts again. mul keeps a postgain that the pattern already has, so you
    // can also put one fade on top of another.
    return this.mul(postgain(saw.range(0, cycles).slow(cycles).fmap(volume)));
};

globalThis.eachCycle = make => {
    // Strudel asks a pattern for its notes many times per cycle, and the display also asks for cycles before and
    // after now. So make the cycles in order from 0, once each, and keep them. Before cycle 0 there is nothing.
    const made: Pattern[] = [];
    return signal(t => Math.floor(t)).segment(1).fmap((cycle: number) => {
        if (cycle < 0) return silence;
        while (made.length <= cycle) made.push(make(made.length));
        return made[cycle];
    }).innerJoin();
};
