// The sound work of spectrogram.html. It runs in a worker, so the page stays smooth.
// - image: the picture of a part of the recording
// - audio: the sound in a box (a time range and a frequency range)
// A new request of the same type cancels the one before it.

// How much of the frequency f (Hz) you hear when the box goes from lo to hi: 0 is nothing, 1 is all of it.
export function bandGain(f, lo, hi) {
  // TODO(human): the edges of the box are a hard cut now. Make them a slope.
  return f >= lo && f <= hi ? 1 : 0
}

const tables = new Map()
function table(n) {
  if (tables.has(n)) return tables.get(n)
  const cos = new Float64Array(n / 2), sin = new Float64Array(n / 2), reversed = new Uint32Array(n)
  for (let i = 0; i < n / 2; i++) {
    cos[i] = Math.cos(2 * Math.PI * i / n)
    sin[i] = -Math.sin(2 * Math.PI * i / n)
  }
  for (let i = 1; i < n; i++) reversed[i] = (reversed[i >> 1] >> 1) | (i & 1 ? n / 2 : 0)
  tables.set(n, { cos, sin, reversed })
  return tables.get(n)
}

// In place. The length is a power of 2. fft(im, re) is the inverse, n times too loud.
export function fft(re, im) {
  const n = re.length
  const { cos, sin, reversed } = table(n)
  for (let i = 0; i < n; i++) {
    const j = reversed[i]
    if (j <= i) continue
    let swap = re[i]; re[i] = re[j]; re[j] = swap
    swap = im[i]; im[i] = im[j]; im[j] = swap
  }
  for (let half = 1; half < n; half *= 2) {
    const step = n / (2 * half)
    for (let start = 0; start < n; start += 2 * half) {
      for (let a = start, b = start + half, k = 0; a < start + half; a++, b++, k += step) {
        const c = cos[k], s = sin[k]
        const bRe = re[b] * c - im[b] * s, bIm = re[b] * s + im[b] * c
        re[b] = re[a] - bRe; im[b] = im[a] - bIm
        re[a] += bRe; im[a] += bIm
      }
    }
  }
}

const nextPowerOf2 = n => 2 ** Math.ceil(Math.log2(n))
const breathe = () => new Promise(done => setTimeout(done)) // lets the worker see a newer request

// The sound of a box. band is [lo, hi] in Hz, or null for all frequencies.
// Returns null when stale() says that there is a newer request.
export async function isolate(sound, { t0, t1, band }, stale = () => false) {
  const { left, right, rate } = sound
  const first = Math.round(t0 * rate), length = Math.max(1, Math.round((t1 - t0) * rate))
  const outLeft = new Float32Array(length), outRight = new Float32Array(length)

  if (!band) {
    outLeft.set(left.subarray(first, first + length))
    outRight.set(right.subarray(first, first + length))
  } else {
    // Each block has 1 s more of the recording on each side, so the filter does not hear the start and the end of the
    // block as clicks. Only the middle of the block goes to the output.
    const side = Math.round(rate)
    const n = Math.min(nextPowerOf2(length + 2 * side), 2 ** 20)
    const gains = new Float64Array(n / 2 + 1)
    for (let k = 0; k <= n / 2; k++) gains[k] = bandGain(k * rate / n, ...band)
    const re = new Float64Array(n), im = new Float64Array(n)
    for (let done = 0; done < length; done += n - 2 * side) {
      // Left is the real part and right is the imaginary part: the gains are real and the same for k and n - k, so the
      // two channels do not mix.
      const from = first + done - side
      for (let i = 0; i < n; i++) {
        re[i] = left[from + i] ?? 0
        im[i] = right[from + i] ?? 0
      }
      fft(re, im)
      for (let k = 0; k < n; k++) {
        const gain = gains[k <= n / 2 ? k : n - k] / n
        re[k] *= gain
        im[k] *= gain
      }
      fft(im, re)
      const count = Math.min(n - 2 * side, length - done)
      outLeft.set(re.subarray(side, side + count), done)
      outRight.set(im.subarray(side, side + count), done)
      await breathe()
      if (stale()) return null
    }
  }

  // 4 ms fades, so the start, the end and the loop do not click
  const fade = Math.min(Math.round(.004 * rate), length >> 1)
  let peak = 0
  for (let i = 0; i < length; i++) {
    const gain = Math.min(1, i / fade, (length - 1 - i) / fade)
    if (gain < 1) { outLeft[i] *= gain; outRight[i] *= gain }
    peak = Math.max(peak, Math.abs(outLeft[i]), Math.abs(outRight[i]))
  }
  return { left: outLeft, right: outRight, peak }
}

// The picture: for each of width columns, height levels from f1 (top) to f0 (bottom), on a log scale.
// A level is 0 for -120 dB or less and 255 for 0 dB. Sends the columns to emit(x, levels) in groups, left to right.
export async function image(sound, { t0, t1, f0, f1, width, height, window }, emit, stale = () => false) {
  const { mono, rate } = sound
  const n = window * 2 // zeros after the window give the low notes more rows to land on
  const hann = new Float64Array(window)
  let sum = 0
  for (let i = 0; i < window; i++) sum += hann[i] = .5 - .5 * Math.cos(2 * Math.PI * (i + .5) / window)

  // The FFT bins at the edges of each row
  const edges = Float64Array.from({ length: height + 1 }, (_, y) => f1 * (f0 / f1) ** (y / height) * n / rate)
  const re = new Float64Array(n), im = new Float64Array(n)
  const size = new Float64Array(n / 2 + 1)
  const toLevel = amplitude => Math.max(0, Math.min(255, (20 * Math.log10(amplitude + 1e-9) + 120) * 255 / 120))

  const group = 32
  for (let x0 = 0; x0 < width; x0 += group) {
    const columns = Math.min(group, width - x0)
    const levels = new Uint8Array(columns * height)
    // Two columns for each FFT, one in the real part and one in the imaginary part
    for (let c = 0; c < columns; c += 2) {
      const start = x => Math.round((t0 + (t1 - t0) * (x + .5) / width) * rate) - window / 2
      const a = start(x0 + c), b = start(x0 + c + 1)
      re.fill(0); im.fill(0)
      for (let i = 0; i < window; i++) {
        re[i] = (mono[a + i] ?? 0) * hann[i]
        im[i] = (mono[b + i] ?? 0) * hann[i]
      }
      fft(re, im)
      for (const second of [0, 1]) {
        if (c + second >= columns) break
        const sign = second ? -1 : 1
        for (let k = 0; k <= n / 2; k++) {
          const m = (n - k) % n
          size[k] = Math.hypot(re[k] + sign * re[m], im[k] - sign * im[m]) / sum
        }
        for (let y = 0; y < height; y++) {
          const high = Math.min(edges[y], n / 2), low = Math.min(edges[y + 1], n / 2)
          let amplitude = 0
          if (high - low < 1) { // less than one bin for each row: between the two nearest bins
            const bin = (high + low) / 2, k = Math.min(Math.floor(bin), n / 2 - 1)
            amplitude = size[k] + (size[k + 1] - size[k]) * (bin - k)
          } else {
            for (let k = Math.ceil(low); k <= high; k++) amplitude = Math.max(amplitude, size[k])
          }
          levels[(c + second) * height + y] = toLevel(amplitude)
        }
      }
    }
    emit(x0, levels)
    await breathe()
    if (stale()) return
  }
}

if (typeof WorkerGlobalScope !== 'undefined') {
  let sound = null
  const latest = {}
  self.onmessage = async ({ data }) => {
    const { type, id } = data
    latest[type] = id
    const stale = () => latest[type] !== id
    if (type === 'sound') {
      const { left, right, rate } = data
      const mono = new Float32Array(left.length)
      for (let i = 0; i < mono.length; i++) mono[i] = (left[i] + right[i]) / 2
      sound = { left, right, mono, rate }
      // The loudest level of the full recording, so a color means the same level in each view
      let loudest = 1
      const all = { t0: 0, t1: mono.length / rate, f0: 27.5, f1: 10000, width: 400, height: 200, window: 8192 }
      await image(sound, all, (x, levels) => { loudest = levels.reduce((a, b) => Math.max(a, b), loudest) }, stale)
      if (!stale()) self.postMessage({ type: 'loudest', id, loudest })
    } else if (type === 'audio') {
      const result = await isolate(sound, data, stale)
      if (result) self.postMessage({ ...data, ...result }, [result.left.buffer, result.right.buffer])
    } else if (type === 'image') {
      await image(sound, data, (x, levels) => self.postMessage({ type, id, x, levels }, [levels.buffer]), stale)
    }
  }
}
