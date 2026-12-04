// Euclid's theorem, Nat.exists_infinite_primes in Mathlib (Mathlib/Data/Nat/Prime/Infinite.lean).
// Number k is piano key k (A0 is key 1). For each n, the proof plays in 3 cycles:
//
//   theorem exists_infinite_primes (n : ℕ) : ∃ p, n ≤ p ∧ Prime p :=
//     let p := minFac (n ! + 1)            -- 1. keys 1..n (the factors of n!), then p
//     have f1 : n ! + 1 ≠ 1 := ...
//     have pp : Prime p := minFac_prime f1
//     have np : n ≤ p :=                   -- 2.
//       le_of_not_ge fun h =>              --    suppose p < n
//         have h₁ : p ∣ n ! := ...          --    p with keys 1..n: p divides n!
//         have h₂ : p ∣ 1 := ...            --    p with key 1: so p divides 1
//         pp.not_dvd_one h₂                 --    silence: impossible
//     ⟨p, np, pp⟩                           -- 3. key n and key p, with p above n
//
// For n = 11, p is 39916801. The piano has only 88 keys.

setcpm(30);
const key = (k: number) => 20 + k; // the MIDI note of piano key k
const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1); // 1..n
const factorial = (n: number) => range(n).reduce((a, b) => a * b, 1);
const minFac = (m: number) => range(Math.sqrt(m)).find(d => d > 1 && m % d === 0) ?? m;
const factors = (n: number) => note(seq(...range(n).map(key)));
// The top key (C8), count times per cycle, 0.05 softer each time
const fade = (count: number, from: number) =>
    note(key(88)).fast(count).gain(saw.range(from, from - count / 20));

const parts: Pattern[] = [];
for (let n = 1; ; n++) {
    const p = minFac(factorial(n) + 1);
    if (p > 88) { // the prime is not on the keyboard
        parts.push(seq(factors(n), fade(4, 1)), fade(8, .8), fade(8, .4));
        break;
    }
    parts.push(
        seq(factors(n), note(key(p))),
        stepcat([2, stack(factors(n), note(key(p)))], [1, note(stack(key(p), key(1)))], [1, silence]),
        note(stack(key(n), key(p))),
    );
}

$euclid: cat(...parts)
    .filterWhen((t: any) => t < parts.length) // play once
    .s("piano")
    .room(.4)
