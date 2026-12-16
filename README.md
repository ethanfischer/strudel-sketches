# strudel-sketches

My [Strudel](https://strudel.cc) sketches, and a local page to play them from an editor. The game [type til ya die](https://github.com/ethanfischer/type-til-ya-die) is in its own repo.

## Play a sketch

```sh
node dev.mjs
```

Open http://localhost:8001/dev.html?file=pianoslice.js and click the page. Each time you save the file, the page plays the new code.

The samples come from [strudel-samples](https://github.com/ethanfischer/strudel-samples). Clone it next to this repo, so the page also plays samples that you did not push yet. Set `SAMPLES_DIR` to use another folder. Reload the page after you add a sample.

You can also paste a sketch into strudel.cc and press Ctrl+Enter.

## Shared helpers

`lib.ts` has helpers for all sketches, for example `eachCycle` (calls a function once per cycle, so a counter in it works) and `pat.oneOf(f, g)` (one of the changes, at random, for each cycle). The dev page runs it before each sketch, and a change to it plays the sketch again. To use a sketch on strudel.cc, copy it with `<leader>my` (or open `http://localhost:8001/<file>?bundle`): the copy has `lib.ts` in front.

`synths/` has sounds that a sketch can import. A file there exports a function that changes a pattern, and a sketch uses it with `.apply`:

```ts
// synths/soft_sine.ts
export const softSine = (p: Pattern) => p.s('sine').attack(.1);

// in a sketch
import { softSine } from "./synths/soft_sine"; // no .ts at the end
$: note("c3 e3").apply(softSine)
```

A file in `synths/` can import another one with `"./name"`. Strudel itself has no `import`: the dev page loads the files, and the copy for strudel.cc has their code in it. Use 'single quotes' in these files, as in `lib.ts`.

## Hear one part of a recording

Open http://localhost:8001/spectrogram.html and drop a recording on it. Drag a box on the spectrogram, and you hear only the sound in it, in a loop. Move the box or drag its edges while it plays, and the sound follows. The left axis has the note names that Strudel uses. Drag on the note axis to take a range of notes for all the time that you see, or on the time axis to take all notes.

Two fingers move the view, and a pinch zooms the time (on the note axis: the notes). With a mouse, hold Ctrl or Cmd and turn the wheel.

| Key | |
|---|---|
| space | play or stop (with no box: from the place that you clicked) |
| i | isolate on or off, to compare the box with the full recording |
| z, f | zoom to the box, show all |
| up, down | move the box by one semitone |
| left, right | move the box by its own length |
| l, b | loop, boost (a quiet box gets louder) |
| Esc | remove the box |

`spectrogram-dsp.mjs` has the filter and the spectrogram. The recording stays in your browser, and the page opens it again after a reload.

## nvim

`<leader>mp` saves and plays the file, like Ctrl+Enter. If no dev page is open for the file, it opens one in your browser. `<leader>mm` stops all dev pages, like Ctrl+. `<leader><leader>` plays the file when its dev page does not play, and stops it when it plays. `<leader>mb` lists the drum banks that have all the sounds in the `s("...")` strings of the paragraph (`banks.json`). Move in the list (`j`, `k`, `/name`), and the paragraph plays with the bank on that line. Enter keeps the bank, and Esc or `q` puts back the bank that you had. Undo (`u`) also puts it back. `<leader>my` copies the file as JavaScript, to paste into strudel.cc. `<leader>ml` opens or closes a split with the log of the dev pages: `console.log` in the sketch, errors, and play and stop (`nvim.lua`). While a dev page plays, nvim highlights the mini-notation that plays now, like the boxes in the browser editor. The highlight group is `StrudelActive` (default: a link to `IncSearch`). The highlights move with your edits. If the buffer has changes that you did not save when the page plays, the highlights stop until the next play.

To turn this on, add this line to your vimrc:

```vim
autocmd BufRead,BufNewFile */Music/strudel/*.js,*/Music/strudel/*.ts luafile ~/Music/strudel/nvim.lua
```

## Completion and types

`strudel.d.ts` has the Strudel names and their docs, and `tsconfig.json` adds it to the files here. An editor with a TypeScript language server then completes `note(`, `.fast(` and the others and shows their docs. In nvim, use `typescript-language-server` with TypeScript 6: `npm i -g typescript-language-server`, and set its `tsserver.path` to a TypeScript 6 install. The server in TypeScript 7 (`tsc --lsp`) also works, but it does not have all the quick fixes yet.

Inside `s("...")` and `.sound("...")`, the editor also completes the sound names: the Strudel sounds, and your samples from `sounds.d.ts`, which `dev.mjs` writes when it starts and when the page loads the samples. Inside `.bank("...")`, it completes the drum machine banks. `tools/regenerate.sh` writes `strudel.d.ts` and `banks.json` again, for example after a Strudel version change.

- `.js` sketches: completion and docs only.
- `.ts` sketches: also strict type checking, for example `function second(p: Pattern)`. The dev server removes the types before Strudel runs the code, so the line and column numbers in errors stay correct. To use a `.ts` sketch on strudel.cc, copy it as JavaScript with `<leader>my`.

## License

[AGPL-3.0](LICENSE), the same as Strudel.
