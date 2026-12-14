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
         * Fades the pattern in over the first cycles of the song. A note that lasts after the fade gets a longer
         * attack. Call it last, after .slow() and .fast(): it reads the note times as they are at that point.
         */
        fadeIn(cycles: number): Pattern;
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
    return this.coarse(3).lpf(5000).delay(.35).delaytime(.18).delayfeedback(.45);
};

Pattern.prototype.fadeIn = function (cycles: number) {
    if (!(cycles >= 0)) throw new Error(`fadeIn(${cycles}): cycles must be 0 or more`);
    // Strudel gives each note one gain and one attack, at the note start. So a note that ends inside the fade gets a
    // lower gain, and a note that lasts after the fade gets an attack until the fade ends. Notes that start after the
    // fade do not change, so fadeIn(0) does nothing.
    return this.withHaps((haps: any[], state: any) => haps.map(hap => {
        const start = hap.whole.begin.valueOf();
        if (start >= cycles) return hap;
        if (hap.whole.end.valueOf() <= cycles)
            return hap.withValue((v: any) => ({ ...v, gain: (v.gain ?? .8) * start / cycles })); // .8: Strudel's default gain
        // The scheduler sends the tempo with each query. The display asks for notes without it.
        const cps = state.controls._cps;
        // TODO(human)
        const seconds = (cycles - start) / cps;
        return hap.withValue((v: any) => ({ ...v, attack: Math.max(v.attack ?? 0, seconds) }));
    }));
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
