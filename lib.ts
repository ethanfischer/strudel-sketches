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
         * @param endVolume the volume at the end, and where a fade in starts, from 0 to 1. Default: 12 dB less for each 24 cycles (.25 is -12 dB)
         */
        fade(cycles: number, fadeInCycles?: number, endVolume?: number): Pattern;
        /**
         * Shows the sound of this pattern below the line, like _scope, but as a spectrogram: time goes to the right, low
         * notes are at the bottom, and louder is lighter. Point at it to read the note and the frequency.
         * A thin vertical line is a break: you played new code, or stopped. So you see the sound before and after a change.
         * Put it after _scope, if you use both, and after fft: pat.fft(9)._spectrogram() separates low notes better, but
         * blurs the time more (default: 8).
         */
        _spectrogram(options?: SpectrogramOptions): Pattern;
        /**
         * Shows your sound on top of a recording that you want to copy. Put it on the recording, with one long note:
         * s('answer').slow(64)._compare(). The recording is silent then, and the picture compares it with all that you
         * play. Put it also on one of your patterns, to compare only that pattern with the recording. (The recording is
         * the _compare() with the longest notes.)
         * Blue is only in your sound, orange is only in the recording, and white is in both. Where there is no recording,
         * you see the normal spectrogram of your sound. The picture of one pattern does not have its delay and room.
         * Hold Option (Alt) to see and hear the recording in place of your sound. Click the picture to change what it
         * shows: both, only your sound, or only the recording.
         * It plays the recording as it is in the file, at the volume from gain. Other effects do not change it.
         * begin skips the start of the file, as in Strudel: .begin(.25) starts after the first quarter.
         * _compare({ loop: [56, 73] }) plays all of the song from cycle 56 to cycle 73, again and again.
         */
        _compare(options?: CompareOptions): Pattern;
    }
    interface SpectrogramOptions {
        /** in px. Default: 500 */
        width?: number;
        /** in px. Default: 150, or 250 for _compare */
        height?: number;
        /** the time from the left to the right. Default: 4 */
        seconds?: number;
        /** the frequency at the bottom, in Hz. Default: 30 */
        low?: number;
        /** the frequency at the top, in Hz. Default: 16000 */
        high?: number;
        /** this level and all below it are black, in dB. Default: -100 */
        min?: number;
        /** this level and all above it have the lightest color, in dB. Default: -25 */
        max?: number;
    }
    interface CompareOptions extends SpectrogramOptions {
        /**
         * The cycles where the loop starts and ends, for all patterns. They count from 0, as in early, late and arrange,
         * and all(x => x.early(56)) does not change them. There is no loop while this pattern is muted.
         */
        loop?: [from: number, to: number];
    }
    /**
     * Calls make once for each cycle, with the cycle number, and plays the pattern that it returns for that cycle.
     * So state in make, for example a counter, changes once per cycle.
     */
    var eachCycle: (make: (cycle: number) => Pattern) => Pattern;
    /** A part of the song, for sectionOnce and sectionLoop: how many cycles, and what plays, as in arrange */
    type SectionPart = [cycles: number, pat: Pattern | string];
    /**
     * Makes a function like arrange, for a section of the song that plays once: const intro = sectionOnce(0, 56);
     * intro([8, verse], [8, chorus]) counts from the start of the section, and is silent after its last part.
     */
    var sectionOnce: (start: number, cycles: number) => (...parts: SectionPart[]) => Pattern;
    /** Like sectionOnce, but the section plays again and again: const verse = sectionLoop(56, 96); */
    var sectionLoop: (start: number, cycles: number) => (...parts: SectionPart[]) => Pattern;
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
        endVolume ** (cycle < fadeInCycles ? 1 - cycle / fadeInCycles : (cycle - fadeInCycles) / (cycles - fadeInCycles));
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

globalThis.sectionLoop = (start, cycles) => (...parts) => {
    const used = parts.reduce((sum, [length]) => sum + length, 0);
    if (used > cycles) throw new Error(`The parts are ${used} cycles long, but the section has only ${cycles}`);
    const rest: SectionPart[] = used < cycles ? [[cycles - used, silence]] : [];
    // ribbon starts all parts again from their first cycle, each time the section starts
    return arrange(...parts, ...rest).ribbon(0, cycles).late(start).filterWhen((t: any) => t >= start);
};

globalThis.sectionOnce = (start, cycles) => (...parts) =>
    sectionLoop(start, cycles)(...parts).filterWhen((t: any) => t < start + cycles);

// In a block, so a sketch on strudel.cc can use the same names
{
    // How light a sound is in a spectrogram: 0 is black, 1 is the lightest color. Lower and higher values are cut off.
    // All frequencies get the same scale, so a hi-hat is darker than a bass that sounds as loud. Use hz to change that.
    const lightness = (db: number, hz: number, min: number, max: number) => {
        return (db - min) / (max - min);
    };

    // The color of one spot in _compare: red, green and blue, each from 0 to 255. mine and answer say how light the spot
    // is in your sound and in the recording, from 0 to 1.
    const overlayColor = (mine: number, answer: number) => {
        // TODO(human): blue and orange add up to white, so a spot gets a color as soon as one sound is a little louder.
        // Decide how different the two must be before you want to see it.
        return [255 * answer, 150 * mine + 105 * answer, 255 * mine];
    };

    // From quiet to loud, as in spectrogram.html. Each step is lighter than the one before, so lighter always means louder.
    const ramp = [[0, 0, 0], [5, 32, 46], [8, 78, 94], [10, 138, 138], [20, 212, 184], [224, 255, 247]];
    const colors = Array.from({ length: 256 }, (_, i) => {
        const at = i / 255 * (ramp.length - 1), k = Math.min(Math.floor(at), ramp.length - 2);
        return ramp[k].map((c, j) => c + (ramp[k + 1][j] - c) * (at - k));
    });
    const colorOf = (light: number) => colors[Math.round(light * 255)];
    const noteNames = ['c', 'db', 'd', 'eb', 'e', 'f', 'gb', 'g', 'ab', 'a', 'bb', 'b'];
    const noteOf = (hz: number) => {
        const midi = Math.round(69 + 12 * Math.log2(hz / 440));
        return noteNames[midi % 12] + (Math.floor(midi / 12) - 1);
    };

    // The pictures stay here when lib.ts runs again, so new code does not clear them
    const pictures: Map<string, any> = (globalThis as any).spectrogramPictures ??= new Map();

    /**
     * A picture that moves to the left while time goes on, for the widget with this id. It has one or more views, and
     * shows one of them. colorsOf has a function for each view, which gets how light a spot is in each sound (null: that
     * sound does not play now).
     */
    const openPicture = (id: string, options: SpectrogramOptions, colorsOf: ((lights: any[]) => number[])[]) => {
        const { width = 500, height = 150, seconds = 4, low = 30, high = 16000, min = -100, max = -25 } = options;
        const ratio = devicePixelRatio;
        const left = Math.round(34 * ratio); // the note names. The views start after them.
        const w = Math.round(width * ratio) - left, h = Math.round(height * ratio);

        // Strudel shows the element that setWidget has for the id. state is for the widget, and also stays.
        const picture = pictures.get(id) ?? { canvas: document.createElement('canvas'), state: {} };
        pictures.set(id, picture);
        const canvas: HTMLCanvasElement = picture.canvas, g = canvas.getContext('2d')!;
        // The views can stay only when the new ones have the same size and axes
        const axes = [w, h, seconds, low, high, colorsOf.length].join();
        if (picture.axes !== axes) {
            picture.axes = axes;
            canvas.width = left + w;
            canvas.height = h;
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            canvas.style.cursor = 'crosshair';
            picture.views = colorsOf.map(() => {
                const view = document.createElement('canvas');
                view.width = w;
                view.height = h;
                view.getContext('2d')!.fillRect(0, 0, w, h);
                return view;
            });
        }
        const views: HTMLCanvasElement[] = picture.views;
        setWidget(id, canvas);

        // Each octave has the same height, as on a piano
        const hzAt = (y: number) => high * (low / high) ** (y / h);
        const yOf = (hz: number) => h * Math.log(high / hz) / Math.log(high / low);
        const octaves: { name: string, y: number }[] = [];
        for (let hz = 440 * 2 ** (-69 / 12); hz <= high; hz *= 2) {
            if (hz >= low) octaves.push({ name: noteOf(hz), y: Math.round(yOf(hz)) });
        }
        const octaveRows = new Set(octaves.map(o => o.y));

        // The name of each c, or the note and the frequency at the pointer
        const drawAxis = (pointer?: number) => {
            const line = 10 * ratio;
            g.clearRect(0, 0, left, h);
            g.font = 9 * ratio + 'px monospace';
            g.textAlign = 'right';
            g.textBaseline = 'middle';
            g.fillStyle = pointer === undefined ? '#aaa' : '#fff';
            const write = (text: string, y: number) => g.fillText(text, left - 5 * ratio, y);
            if (pointer === undefined) {
                const octaveHeight = h * Math.log(2) / Math.log(high / low);
                const every = Math.ceil(line / octaveHeight); // in a low picture, not all names have space
                octaves.forEach(({ name, y }, i) => {
                    if (i % every === 0 && y > line / 2 && y < h - line / 2) write(name, y);
                });
            } else {
                const hz = hzAt(pointer), y = Math.min(Math.max(pointer, line), h - line);
                write(noteOf(hz), y - line / 2);
                write(hz < 1000 ? Math.round(hz) + 'Hz' : (hz / 1000).toFixed(1) + 'k', y + line / 2);
                g.fillRect(left - 3 * ratio, pointer, 3 * ratio, ratio);
            }
        };
        drawAxis();
        canvas.onmousemove = e => drawAxis(e.offsetY * ratio);
        canvas.onmouseleave = () => drawAxis();

        // Shows one view, with a legend on it: the color and the text of each part
        const show = (view: number, legend: [number[], string][] = []) => {
            g.drawImage(views[view], left, 0);
            g.font = 9 * ratio + 'px monospace';
            g.textAlign = 'left';
            g.textBaseline = 'middle';
            const size = 7 * ratio, y = 9 * ratio;
            let x = left + 6 * ratio;
            for (const [color, text] of legend) {
                const end = x + size + 4 * ratio + g.measureText(text).width;
                g.fillStyle = '#000a';
                g.fillRect(x - 3 * ratio, y - 7 * ratio, end - x + 6 * ratio, 14 * ratio);
                g.fillStyle = 'rgb(' + color.join() + ')';
                g.fillRect(x, y - size / 2, size, size);
                g.fillStyle = '#ddd';
                g.fillText(text, x + size + 4 * ratio, y);
                x = end + 8 * ratio;
            }
        };

        const speed = w / seconds; // in columns for each second
        let last = -Infinity; // the column of the last frame, counted from the start of the audio
        const levels: Float32Array<ArrayBuffer>[] = [];

        // Adds the time since the last frame to all views. Each sound has its analyser, or null when it does not play.
        const advance = (analysers: (AnalyserNode | null)[]) => {
            // The audio time, not the number of frames, so the speed is the same on each display
            const now = Math.floor(getAudioContext().currentTime * speed);
            const isBreak = now - last > speed / 4; // new code, or the page did not draw for some time
            const columns = isBreak ? Math.ceil(ratio) : now - last;
            if (columns < 1) return;
            last = now;
            const strips = views.map(view => {
                const v = view.getContext('2d')!;
                v.drawImage(view, columns, 0, w - columns, h, 0, 0, w - columns, h);
                v.fillStyle = '#777';
                if (isBreak) v.fillRect(w - columns, 0, columns, h);
                return v.createImageData(columns, h);
            });
            if (isBreak) return;

            // The audio can go on while this reads the analysers, and then one of them is a little later than the other,
            // and equal sounds look different. So read them again if the time changed.
            for (let tries = 0; tries < 3; tries++) {
                const { currentTime } = getAudioContext();
                analysers.forEach((analyser, i) => {
                    if (!analyser) return;
                    if (levels[i]?.length !== analyser.frequencyBinCount) levels[i] = new Float32Array(analyser.frequencyBinCount);
                    analyser.smoothingTimeConstant = 0; // the default mixes each column with the ones before it
                    analyser.getFloatFrequencyData(levels[i]);
                });
                if (getAudioContext().currentTime === currentTime) break;
            }
            for (let y = 0; y < h; y++) {
                const lights = analysers.map((analyser, i) => {
                    if (!analyser) return null;
                    const level = (bin: number) => Math.max(levels[i][Math.min(bin, levels[i].length - 1)], -200); // silence is -Infinity
                    const binsPerHz = analyser.fftSize / analyser.context.sampleRate;
                    const top = hzAt(y) * binsPerHz, bottom = hzAt(y + 1) * binsPerHz;
                    let db = -200;
                    if (top - bottom < 1) { // low notes: less than one bin for each row, so between the two nearest bins
                        const bin = (top + bottom) / 2, k = Math.floor(bin);
                        db = level(k) + (level(k + 1) - level(k)) * (bin - k);
                    } else { // high notes: the loudest of the bins in the row
                        for (let k = Math.ceil(bottom); k <= top; k++) db = Math.max(db, level(k));
                    }
                    return Math.min(Math.max(lightness(db, hzAt(y + .5), min, max), 0), 1);
                });
                const grid = octaveRows.has(y) ? 28 : 0; // a faint line at each c
                strips.forEach(({ data }, i) => {
                    const [red, green, blue] = colorsOf[i](lights);
                    for (let at = y * columns * 4; at < (y + 1) * columns * 4; at += 4) {
                        data[at] = red + grid;
                        data[at + 1] = green + grid;
                        data[at + 2] = blue + grid;
                        data[at + 3] = 255;
                    }
                });
            }
            views.forEach((view, i) => view.getContext('2d')!.putImageData(strips[i], w - columns, 0));
        };
        return { canvas, state: picture.state, show, advance };
    };

    // Strudel gives each ._spectrogram() in the code an id as the first argument. On strudel.cc, this file is part of the
    // sketch, so Strudel does not know the method yet when it reads the code for the first time.
    const addMethod = (name: string, make: (id: string, options: SpectrogramOptions, pat: any) => Pattern) => {
        registerWidget(name, (id: any, options: any, pat: any) => {
            if (typeof id === 'string') return make(id, options, pat);
            logger(name + ': play the code again to see it');
            return pat;
        });
    };

    // Sends the sound of pat to an analyser. superdough does this for each note with an analyze value, which is the id of
    // the analyser. A note has only one, so if _scope is there already, use its analyser. Read it when Strudel asks for
    // the notes, not from the notes that play now in pat: a later change such as all(x => x.early(56)) can move them to
    // another time.
    const analyzed = (id: string, pat: any) => {
        let source = id, fft = 8;
        return {
            pat: pat.keep(analyze(id)).fmap((value: any) => {
                ({ analyze: source, fft = 8 } = value);
                return value;
            }),
            analyser: () => getAnalyserById(source, 2 ** (fft + 5)) as unknown as AnalyserNode,
        };
    };

    addMethod('_spectrogram', (id, options, pat) => {
        const picture = openPicture(id, options, [([light]) => colorOf(light)]);
        const mine = analyzed(id, pat);
        return mine.pat.draw(() => {
            picture.advance([mine.analyser()]);
            picture.show(0);
        }, { id });
    });

    const BOTH = 0, MINE = 1, ANSWER = 2; // the views of _compare

    // Each _compare() in the code that plays now. cycles is the length of its notes, or 0 for a synth.
    const compared: { cycles: number, state: any, showView: () => void }[] = [];
    const isRecording = (one: { cycles: number }) => one.cycles > 1 && compared.every(({ cycles }) => cycles <= one.cycles);

    // The sound of _compare. It stays when lib.ts runs again, so new code does not stop the recording.
    // players has the recordings that play, by the id of the widget.
    const sound = (globalThis as any).compareSound ??= { players: new Map() };
    const strudelOutput = () => (getSuperdoughAudioController() as any).output;
    const playerNow = () => {
        const now = getAudioContext().currentTime;
        return [...sound.players.values()].find(({ since, until }) => now >= since && now < until);
    };

    // All that Strudel plays goes through channelMerger and then destinationGain, which a flip turns down. So the
    // analyser of all your sound (mix) is between them. The recording does not go through Strudel.
    const connect = () => {
        const { channelMerger } = strudelOutput();
        if (sound.merger === channelMerger) return;
        const context: AudioContext = getAudioContext();
        const [mix, answer] = [0, 1].map(() => new AnalyserNode(context, { fftSize: 8192, channelCount: 2, channelCountMode: 'explicit' }));
        const answerGain = new GainNode(context, { gain: 0 });
        channelMerger.connect(mix);
        answerGain.connect(context.destination);
        sound.players.clear();
        Object.assign(sound, { merger: channelMerger, mix, answer, answerGain });
    };

    // Strudel numbers the widgets from the top of the code. So when there is one more or less, a picture can get the view
    // of another one, and you would hear the recording for no clear reason. Then show both in all of them.
    const checkViews = () => {
        if (sound.count === compared.length) return;
        sound.count = compared.length;
        for (const { state } of compared) state.view = BOTH;
    };

    // You hear the recording when one of the pictures shows only that. Option (flipped) gives you the other sound.
    const hearsAnswer = () => compared.some(({ state }) => state.view === ANSWER) !== !!sound.flipped;

    // Plays your sound or the recording. This ends by itself soon after the last tick of the clock (below), so Strudel is
    // never silent because you stopped, or removed _compare, during a flip.
    const listen = () => {
        checkViews();
        const player = playerNow();
        if (!player) return;
        const now = getAudioContext().currentTime;
        const turn = (gain: AudioParam, value: number, after: number) => {
            gain.cancelScheduledValues(now);
            gain.setTargetAtTime(value, now, .005); // not at once, which you hear as a click
            gain.setTargetAtTime(after, player.until, .005);
        };
        turn(strudelOutput().destinationGain.gain, hearsAnswer() ? 0 : 1, 1);
        turn(sound.answerGain.gain, hearsAnswer() ? 1 : 0, 0);
    };

    // Hold Option to flip. The listeners of the last run of lib.ts go away, so there is only one of each.
    sound.listeners?.abort();
    sound.listeners = new AbortController();
    const flip = sound.flip = (flipped: boolean) => { // the dev page calls it for the key in nvim
        sound.flipped = flipped;
        sound.refresh?.();
    };
    const untilNextRun = { signal: sound.listeners.signal, capture: true };
    addEventListener('keydown', e => { if (e.key === 'Alt' && !e.repeat) flip(true); }, untilNextRun);
    addEventListener('keyup', e => { if (e.key === 'Alt') flip(false); }, untilNextRun);
    addEventListener('blur', () => flip(false), untilNextRun); // the page does not get the keyup then

    // Repeats these cycles of the song. A change before this one, such as all(x => x.early(56)), can move the song. So ask
    // the pattern of _compare (with this id) which cycle it plays at time 0.
    const loopSong = (id: string, from: number, to: number) => all((song: any) => {
        const atStart = new (State as any)(new (TimeSpan as any)(0, 1 / 1024), { whichCycle: id });
        const answer = song.query(atStart).find((hap: any) => hap.value?.whichCycle === id);
        if (!answer) return song; // the pattern is muted, or another one is solo
        return song.ribbon(from - answer.value.cycle, to - from);
    });

    addMethod('_compare', (id, options, pat) => {
        const { loop } = options as CompareOptions;
        if (loop) {
            if (!Array.isArray(loop) || !(loop[1] > loop[0])) throw new Error('_compare: loop needs the cycles where it starts and ends, for example [56, 73]');
            loopSong(id, loop[0], loop[1]);
        }
        const { canvas, state, show, advance } = openPicture(id, { height: 250, ...options }, [
            ([mine, answer]) => answer === null ? colorOf(mine) : overlayColor(mine, answer),
            ([mine]) => colorOf(mine),
            ([, answer]) => colorOf(answer ?? 0),
        ]);

        const showView = () => {
            const legend: [number[], string][][] = [
                [[overlayColor(1, 0), 'mine'], [overlayColor(0, 1), 'answer'], [overlayColor(1, 1), 'both']],
                [[colorOf(.8), 'mine']],
                [[colorOf(.8), 'answer']],
            ];
            const view = !sound.flipped ? state.view ?? BOTH : hearsAnswer() ? ANSWER : MINE;
            const problem = compared.some(isRecording) ? state.problem : 'put _compare() on the recording too';
            show(view, problem ? [[[255, 79, 216], problem]] : legend[view]);
        };
        sound.refresh = () => {
            for (const one of compared) one.showView();
            listen();
        };
        canvas.title = 'Click: both, mine or answer. Hold Option (Alt): hear and see the answer.';
        canvas.onclick = () => {
            state.view = ((state.view ?? BOTH) + 1) % 3;
            sound.refresh();
        };

        // A sound that Strudel does not know can be the recording with a wrong name, so that counts too
        state.problem = '';
        const cycles = Math.max(0, ...pat.queryArc(0, 1).map((hap: any) => {
            const known: any = typeof hap.value?.s === 'string' ? getSound(hap.value.s) : { data: {} };
            return known && !known.data?.samples ? 0 : hap.wholeOrPart().duration.valueOf();
        }));
        const me = { cycles, state, showView };
        compared.push(me);

        // One tick of the clock: at this time (of the audio), the recording is this number of cycles after its start
        const tick = async ({ value, cycles }: { value: any, cycles: number }, cps: number, time: number) => {
            const samples = (getSound(value.s) as any)?.data?.samples;
            state.problem = samples ? '' : 'no sample with the name ' + value.s;
            if (!samples) return;
            const { buffer, playbackRate } = await (getSampleBuffer(value, samples) as any); // loads it the first time
            connect();
            const context: AudioContext = getAudioContext();
            const start = Math.max(time, context.currentTime + .01);
            const skipped = (value.begin ?? 0) * buffer.duration / playbackRate;
            const position = skipped + cycles / cps + start - time; // in seconds
            // The recording can end a moment before the loop does. Your sound must not come back for that moment.
            const toEnd = buffer.duration / playbackRate - position + (loop ? .25 : 0);
            if (toEnd <= 0) return;

            let player = sound.players.get(id);
            const isInTime = player?.buffer === buffer && start < player.until
                && Math.abs(player.position + start - player.start - position) < .02;
            if (!isInTime) {
                player?.node.stop(start);
                const node = new AudioBufferSourceNode(context, { buffer, playbackRate });
                const level = new GainNode(context);
                node.connect(level).connect(sound.answer);
                level.connect(sound.answerGain);
                node.start(start, position * playbackRate);
                // Strudel calls this before the time of the tick, and the old node plays until then
                const since = player?.until >= start ? player.since : start;
                player = { node, level, buffer, start, since, position };
                sound.players.set(id, player);
            }
            player.level.gain.value = value.gain ?? .8; // .8 is the default of Strudel
            player.until = start + Math.min(3 / TICKS / cps + .2, toEnd); // the next ticks move this
            player.node.stop(player.until);
            listen();
        };

        // The pattern of the recording as a clock, so you can also start in the middle of it. It counts the cycles here,
        // before a later change such as all(x => x.early(56)), so the count stays correct after one.
        const TICKS = 8; // per cycle
        const firstTick = loop?.[0] ?? 0; // so there is also a tick at the start of a loop from 56.3
        const clock = pat
            .withHap((hap: any) => hap.withValue((value: any) => ({ value, start: hap.wholeOrPart().begin })))
            .early(firstTick).segment(TICKS).late(firstTick)
            .withHap((hap: any) => hap.withValue(({ value, start }: any) => ({ value, start, cycles: hap.wholeOrPart().begin.sub(start).valueOf() })))
            .filterValues(({ start }: any) => start.gte(0)) // slow(64).late(56) also has one that starts at cycle -8
            .onTrigger((hap: any, _now: number, cps: number, time: number) => tick(hap.value, cps, time));
        const mine = analyzed(id, pat);

        // Only when all the code ran, it is clear which _compare() is the recording. So decide it for each query.
        return new (Pattern as any)((query: any) => {
            const { span, controls } = query;
            if (controls.whichCycle === id) return [new (Hap as any)(span, span, { whichCycle: id, cycle: span.begin.valueOf() })];
            return (isRecording(me) ? clock : mine.pat).query(query);
        }).draw(() => {
            connect();
            checkViews();
            advance([isRecording(me) ? sound.mix : mine.analyser(), playerNow() ? sound.answer : null]);
            showView();
        }, { id });
    });
}
