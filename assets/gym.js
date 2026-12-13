// Chemistry Gym: endless generated problems with step-by-step solutions.
// Each generator has an id, a label, the lesson it belongs to, and make() returning { q, a, steps }.
(() => {
  const R = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const fr = (n, d) => { // reduced fraction as LaTeX
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); n /= g; d /= g;
    return d === 1 ? `${n}` : `${n < 0 ? "-" : ""}\\tfrac{${Math.abs(n)}}{${d}}`;
  };
  const sg = (x, nd) => (x < 0 ? `(${x.toFixed(nd)})` : x.toFixed(nd)); // bracket negatives
  function sg2(x) { return x < 0 ? `(${x})` : `${x}`; }
  const chem = (smi, cap = "", w = 220, h = 135, cip = false) =>
    `<span data-smiles="${smi}"${cap ? ` data-cap="${cap}"` : ""} data-w="${w}" data-h="${h}"${cip ? ` data-cip="1"` : ""}></span>`;
  const chemRow = (...items) => `<div class="chem-row">${items.join("")}</div>`;
  const rxn = (lSmi, arrowTxt, rSmi, lCap = "", rCap = "", cipR = true, w = 210, h = 130) =>
    `<div class="rxn">${chem(lSmi, lCap, w, h, false)}<span class="rxn-arrow"><span>${arrowTxt}</span><span class="ar">→</span></span>${chem(rSmi, rCap, w, h, cipR)}</div>`;

  const LIST = [
    // ---------- qchem-01 ----------
    {
      id: "qc-comm-herm",
      label: "Commutators & Hermitian operators",
      lesson: "qchem-01",
      make() {
        const kind = pick(["xn-px", "x-pxn", "H-x", "exp-px", "herm"]);
        if (kind === "xn-px") {
          const n = R(2, 5);
          return {
            q: `Evaluate the commutator $[\\hat{x}^{${n}}, \\hat{p}_x]$ acting on a differentiable test function $f(x)$, where $\\hat{p}_x = -i\\hbar\\dfrac{d}{dx}$.`,
            a: `$${n}i\\hbar \\hat{x}${n === 2 ? "" : `^{${n - 1}}`}$`,
            steps: [
              `Apply $[\\hat{x}^{${n}}, \\hat{p}_x]f(x) = -i\\hbar\\left[x^{${n}}\\dfrac{df}{dx} - \\dfrac{d}{dx}(x^{${n}}f)\\right]$.`,
              `By the product rule, $\\dfrac{d}{dx}(x^{${n}}f) = ${n}x^{${n - 1}}f + x^{${n}}\\dfrac{df}{dx}$.`,
              `The $x^{${n}}\\dfrac{df}{dx}$ terms cancel, leaving $-i\\hbar(-${n}x^{${n - 1}}f) = ${n}i\\hbar x^{${n - 1}}f(x)$.`,
              `Removing the test function gives $[\\hat{x}^{${n}}, \\hat{p}_x] = ${n}i\\hbar\\hat{x}${n === 2 ? "" : `^{${n - 1}}`}$.`
            ]
          };
        }
        if (kind === "x-pxn") {
          const n = R(2, 3);
          const ans = n === 2 ? "2i\\hbar\\hat{p}_x" : "3i\\hbar\\hat{p}_x^2";
          return {
            q: `Use the commutator identity $[\\hat{A}, \\hat{B}\\hat{C}] = [\\hat{A}, \\hat{B}]\\hat{C} + \\hat{B}[\\hat{A}, \\hat{C}]$ and $[\\hat{x}, \\hat{p}_x] = i\\hbar$ to evaluate $[\\hat{x}, \\hat{p}_x^{${n}}]$.`,
            a: `$${ans}$`,
            steps: n === 2 ? [
              `Write $\\hat{p}_x^2 = \\hat{p}_x\\hat{p}_x$: $[\\hat{x}, \\hat{p}_x^2] = [\\hat{x}, \\hat{p}_x]\\hat{p}_x + \\hat{p}_x[\\hat{x}, \\hat{p}_x]$.`,
              `Substitute $[\\hat{x}, \\hat{p}_x] = i\\hbar$: $i\\hbar\\hat{p}_x + \\hat{p}_x(i\\hbar) = 2i\\hbar\\hat{p}_x$.`
            ] : [
              `First $[\\hat{x}, \\hat{p}_x^2] = [\\hat{x}, \\hat{p}_x]\\hat{p}_x + \\hat{p}_x[\\hat{x}, \\hat{p}_x] = 2i\\hbar\\hat{p}_x$.`,
              `Then $[\\hat{x}, \\hat{p}_x^3] = [\\hat{x}, \\hat{p}_x]\\hat{p}_x^2 + \\hat{p}_x[\\hat{x}, \\hat{p}_x^2] = i\\hbar\\hat{p}_x^2 + \\hat{p}_x(2i\\hbar\\hat{p}_x) = 3i\\hbar\\hat{p}_x^2$.`
            ]
          };
        }
        if (kind === "H-x") {
          return {
            q: `For a 1D particle of mass $m$ with Hamiltonian $\\hat{H} = \\dfrac{\\hat{p}_x^2}{2m} + V(\\hat{x})$, evaluate $[\\hat{H}, \\hat{x}]$.`,
            a: `$-\\dfrac{i\\hbar}{m}\\hat{p}_x$`,
            steps: [
              `$[\\hat{H}, \\hat{x}] = \\dfrac{1}{2m}[\\hat{p}_x^2, \\hat{x}] + [V(\\hat{x}), \\hat{x}]$.`,
              `$V(\\hat{x})$ commutes with $\\hat{x}$, so $[V(\\hat{x}), \\hat{x}] = 0$.`,
              `$[\\hat{p}_x^2, \\hat{x}] = -[\\hat{x}, \\hat{p}_x^2] = -2i\\hbar\\hat{p}_x$.`,
              `Hence $[\\hat{H}, \\hat{x}] = \\dfrac{-2i\\hbar\\hat{p}_x}{2m} = -\\dfrac{i\\hbar}{m}\\hat{p}_x$.`
            ]
          };
        }
        if (kind === "exp-px") {
          const a = R(2, 5);
          return {
            q: `Evaluate the commutator $[e^{${a}\\hat{x}}, \\hat{p}_x]$ acting on a differentiable function $f(x)$.`,
            a: `$${a}i\\hbar e^{${a}\\hat{x}}$`,
            steps: [
              `Compute $[e^{${a}x}, -i\\hbar\\frac{d}{dx}]f = -i\\hbar\\left[e^{${a}x}f' - (e^{${a}x}f)'\\right]$.`,
              `By the product rule, $(e^{${a}x}f)' = ${a}e^{${a}x}f + e^{${a}x}f'$.`,
              `Therefore $[e^{${a}\\hat{x}}, \\hat{p}_x]f = -i\\hbar(-${a}e^{${a}x}f) = ${a}i\\hbar e^{${a}x}f$.`
            ]
          };
        }
        const op = pick([
          { s: "i\\dfrac{d}{dx}", h: "Hermitian", why: "$(i\\frac{d}{dx})^\\dagger = (\\frac{d}{dx})^\\dagger (i)^* = (-\\frac{d}{dx})(-i) = i\\frac{d}{dx}$." },
          { s: "\\dfrac{d}{dx}", h: "anti-Hermitian (not Hermitian)", why: "Integrating by parts with vanishing boundary terms gives $(\\frac{d}{dx})^\\dagger = -\\frac{d}{dx}$." },
          { s: "i\\dfrac{d^2}{dx^2}", h: "anti-Hermitian (not Hermitian)", why: "$\\frac{d^2}{dx^2}$ is Hermitian, so multiplying by $i$ changes sign under $\\dagger$: $(i\\frac{d^2}{dx^2})^\\dagger = -i\\frac{d^2}{dx^2}$." },
          { s: "\\hat{x}\\hat{p}_x + \\hat{p}_x\\hat{x}", h: "Hermitian", why: "$(\\hat{x}\\hat{p}_x + \\hat{p}_x\\hat{x})^\\dagger = \\hat{p}_x^\\dagger\\hat{x}^\\dagger + \\hat{x}^\\dagger\\hat{p}_x^\\dagger = \\hat{p}_x\\hat{x} + \\hat{x}\\hat{p}_x$." },
          { s: "\\hat{x}\\hat{p}_x", h: "not Hermitian", why: "$(\\hat{x}\\hat{p}_x)^\\dagger = \\hat{p}_x^\\dagger\\hat{x}^\\dagger = \\hat{p}_x\\hat{x} = \\hat{x}\\hat{p}_x - i\\hbar \\ne \\hat{x}\\hat{p}_x$." }
        ]);
        return {
          q: `Determine whether the linear operator $\\hat{A} = ${op.s}$ (acting on square-integrable functions vanishing at $\\pm\\infty$) is Hermitian, anti-Hermitian, or neither.`,
          a: op.h,
          steps: [
            `Recall $(\\hat{P}\\hat{Q})^\\dagger = \\hat{Q}^\\dagger\\hat{P}^\\dagger$, $(c\\hat{P})^\\dagger = c^*\\hat{P}^\\dagger$, $\\hat{x}^\\dagger = \\hat{x}$, $\\hat{p}_x^\\dagger = \\hat{p}_x$, and $(d/dx)^\\dagger = -d/dx$.`,
            op.why,
            `Hence $\\hat{A}$ is <b>${op.h}</b>.`
          ]
        };
      }
    },
    {
      id: "qc-superpos-exp",
      label: "Superposition: ⟨E⟩, P(Eₙ) & ΔE",
      lesson: "qchem-01",
      make() {
        const sets = [
          { c: [1, 2, 2], e: [1, 4, 9], u: "eV" },
          { c: [3, 4], e: [1, 4], u: "eV" },
          { c: [1, 3], e: [2, 12], u: "eV" },
          { c: [2, 1, 2], e: [1, 3, 5], u: "\\hbar\\omega" }
        ];
        const s = pick(sets);
        const norm2 = s.c.reduce((a, x) => a + x * x, 0);
        const expE = s.c.reduce((a, x, i) => a + x * x * s.e[i], 0) / norm2;
        const expE2 = s.c.reduce((a, x, i) => a + x * x * s.e[i] * s.e[i], 0) / norm2;
        const dE = Math.sqrt(expE2 - expE * expE);
        const ket = s.c.map((x, i) => `${x === 1 ? "" : x}\\psi_${i + 1}`).join(" + ");
        const ens = s.e.map((x, i) => `E_${i + 1} = ${x}\\,${s.u}`).join(", ");
        const p2 = `${s.c[1] * s.c[1]}/${norm2}`;
        const meanNum = s.c.reduce((a, x, i) => a + x * x * s.e[i], 0);
        return {
          q: `A quantum system is in the unnormalised state $\\Psi = ${ket}$, where $\\{\\psi_n\\}$ are orthonormal eigenfunctions of $\\hat{H}$ with eigenvalues $${ens}$. Find: (a) the probability of measuring $E_2$, (b) the expectation value $\\langle E \\rangle$, and (c) the energy uncertainty $\\Delta E = \\sqrt{\\langle E^2 \\rangle - \\langle E \\rangle^2}$ (to 3 decimal places).`,
          a: `$P(E_2) = ${fr(s.c[1] * s.c[1], norm2)}$, $\\langle E \\rangle = ${fr(meanNum, norm2)}\\,${s.u} = ${expE.toFixed(3)}\\,${s.u}$, $\\Delta E = ${dE.toFixed(3)}\\,${s.u}$`,
          steps: [
            `Normalisation squared: $\\|\\Psi\\|^2 = ${s.c.map((x) => `${x}^2`).join(" + ")} = ${norm2}$.`,
            `$P(E_2) = \\dfrac{|c_2|^2}{\\|\\Psi\\|^2} = \\dfrac{${s.c[1] * s.c[1]}}{${norm2}} = ${fr(s.c[1] * s.c[1], norm2)}$.`,
            `$\\langle E \\rangle = \\sum_k P_k E_k = \\dfrac{${s.c.map((x, i) => `${x * x}(${s.e[i]})`).join(" + ")}}{${norm2}} = \\dfrac{${meanNum}}{${norm2}}\\,${s.u} = ${expE.toFixed(3)}\\,${s.u}$.`,
            `$\\langle E^2 \\rangle = \\dfrac{${s.c.map((x, i) => `${x * x}(${s.e[i] * s.e[i]})`).join(" + ")}}{${norm2}} = ${expE2.toFixed(4)}\\,(${s.u})^2$.`,
            `$\\Delta E = \\sqrt{${expE2.toFixed(4)} - (${expE.toFixed(4)})^2} = ${dE.toFixed(3)}\\,${s.u}$.`
          ]
        };
      }
    },

    // ---------- qchem-02 ----------
    {
      id: "qc-1dbox-gap",
      label: "1D box energy gap",
      lesson: "qchem-02",
      make() {
        const n1 = 1 + Math.floor(Math.random() * 4);
        const n2 = n1 + 1 + Math.floor(Math.random() * 2);
        const diff = n2 * n2 - n1 * n1;
        return {
          q: `For a particle in a one-dimensional box of length $L$, express the transition energy $\\Delta E = E_{${n2}} - E_{${n1}}$ as a multiple of the ground-state energy $E_1$.`,
          a: `$${diff} E_1$`,
          steps: [
            `In a 1D box, $E_n = n^2 E_1$.`,
            `$E_{${n2}} = ${n2}^2 E_1 = ${n2 * n2} E_1$ and $E_{${n1}} = ${n1}^2 E_1 = ${n1 * n1} E_1$.`,
            `$\\Delta E = (${n2 * n2} - ${n1 * n1}) E_1 = ${diff} E_1$.`
          ]
        };
      }
    },
    {
      id: "qc-polyene-homo-lumo",
      label: "Polyene HOMO → LUMO",
      lesson: "qchem-02",
      make() {
        const pairs = 2 + Math.floor(Math.random() * 4);
        const N = 2 * pairs;
        const homo = pairs;
        const lumo = pairs + 1;
        const mult = N + 1;
        return {
          q: `A linear conjugated polyene has ${N} $\\pi$-electrons. Using the one-dimensional free-electron model, find the quantum number of the HOMO, the quantum number of the LUMO, and the ratio $\\Delta E / E_1$ for the lowest $\\pi \\to \\pi^*$ transition.`,
          a: `HOMO $= ${homo}$, LUMO $= ${lumo}$, $\\Delta E = ${mult} E_1$`,
          steps: [
            `Each level holds 2 electrons, so $N = ${N}$ electrons fill $n = 1, \\dots, ${homo}$.`,
            `Thus HOMO $= ${homo}$ and LUMO $= ${lumo}$.`,
            `$\\Delta E = (${lumo}^2 - ${homo}^2)E_1 = (${N + 1})E_1 = ${mult} E_1$.`
          ]
        };
      }
    },
    {
      id: "qc-3dbox-deg",
      label: "3D cubic box energy & degeneracy",
      lesson: "qchem-02",
      make() {
        const cases = [
          { qn: [1, 1, 1], sum: 3, deg: 1 },
          { qn: [2, 1, 1], sum: 6, deg: 3 },
          { qn: [2, 2, 1], sum: 9, deg: 3 },
          { qn: [3, 1, 1], sum: 11, deg: 3 },
          { qn: [2, 2, 2], sum: 12, deg: 1 },
          { qn: [1, 2, 3], sum: 14, deg: 6 },
          { qn: [3, 3, 1], sum: 19, deg: 3 },
          { qn: [3, 3, 3], sum: 27, deg: 4 }
        ];
        const c = pick(cases);
        return {
          q: `A particle is confined to a three-dimensional cubic box. Find the energy (in units of $E_0 = \\frac{h^2}{8mL^2}$) and the total degeneracy of the energy level that contains the state $(n_x, n_y, n_z) = (${c.qn.join(", ")})$.`,
          a: `$E = ${c.sum} E_0$, degeneracy $= ${c.deg}$`,
          steps: [
            `$n_x^2 + n_y^2 + n_z^2 = ${c.qn[0]}^2 + ${c.qn[1]}^2 + ${c.qn[2]}^2 = ${c.sum}$, so $E = ${c.sum} E_0$.`,
            c.sum === 27
              ? `Wait for accidental degeneracy: $(3,3,3)$ gives $27$ (1 state), AND permutations of $(5,1,1)$ also satisfy $25+1+1 = 27$ (3 states), so total degeneracy $= 1 + 3 = 4$.`
              : `Count distinct positive-integer triples with sum of squares $${c.sum}$: permutations of $(${c.qn.join(", ")})$ give ${c.deg} state(s).`
          ]
        };
      }
    },
    {
      id: "qc-box-fermi",
      label: "Multi-electron 2D/3D box ground energy",
      lesson: "qchem-02",
      make() {
        const dim = pick([2, 3]);
        const shells = dim === 2
          ? [{ e: 2, d: 1, s: "(1,1)" }, { e: 5, d: 2, s: "(2,1),(1,2)" }, { e: 8, d: 1, s: "(2,2)" }, { e: 10, d: 2, s: "(3,1),(1,3)" }]
          : [{ e: 3, d: 1, s: "(1,1,1)" }, { e: 6, d: 3, s: "(2,1,1)" }, { e: 9, d: 3, s: "(2,2,1)" }, { e: 11, d: 3, s: "(3,1,1)" }];
        const N = dim === 2 ? pick([4, 6, 8, 10]) : pick([5, 6, 8, 10, 12, 14]);
        let rem = N, Etot = 0, unpaired = 0, parts = [];
        for (const sh of shells) {
          if (rem <= 0) break;
          const cap = 2 * sh.d;
          const k = Math.min(cap, rem);
          Etot += k * sh.e;
          parts.push(`${k}\\times ${sh.e}E_0`);
          if (k < cap) unpaired = k <= sh.d ? k : cap - k;
          rem -= k;
        }
        return {
          q: `${N} non-interacting electrons (spin-$1/2$) are placed in a ${dim}D ${dim === 2 ? "square" : "cubic"} box of side $L$. Following the Pauli exclusion principle and Hund's rule, find the ground-state total energy (in units of $E_0 = h^2/(8mL^2)$) and the number of unpaired electrons.`,
          a: `$E_{\\text{total}} = ${Etot}E_0$, unpaired electrons $= ${unpaired}$`,
          steps: [
            `Lowest spatial levels in a ${dim}D ${dim === 2 ? "square" : "cubic"} box: ${shells.map((sh) => `$${sh.e}E_0$ (deg ${sh.d})`).join(", ")}.`,
            `Fill ${N} electrons (max $2 \\times \\text{deg}$ per shell): $${parts.join(" + ")} = ${Etot}E_0$.`,
            `In the highest partially filled shell (if any), Hund's rule puts one electron per degenerate orbital first, leaving ${unpaired} unpaired electron(s).`
          ]
        };
      }
    },
    {
      id: "qc-box-ev",
      label: "Electron in a box: eV and nm",
      lesson: "qchem-02",
      make() {
        const L = pick([0.5, 1, 2]);
        const e1m = { 0.5: 1504, 1: 376, 2: 94 }[L];
        const n1 = R(1, 3), n2 = n1 + R(1, 2), k = n2 * n2 - n1 * n1;
        const dm = k * e1m, lam = Math.round(1240000 / dm);
        const E1 = (e1m / 1000).toFixed(3), dE = (dm / 1000).toFixed(3);
        return {
          q: `An electron is confined to a one-dimensional box of length $${L}$ nm. Take $h^2/8m_e = 0.376$ eV nm$^2$ and $hc = 1240$ eV nm. Calculate the energy absorbed in the transition $n = ${n1} \\to n = ${n2}$ in eV, and the wavelength of the photon absorbed, to the nearest nm.`,
          a: `$\\Delta E = ${dE}$ eV, $\\lambda = ${lam}$ nm`,
          steps: [
            `$E_1 = \\dfrac{h^2}{8m_eL^2} = \\dfrac{0.376}{(${L})^2} = \\dfrac{0.376}{${L * L}} = ${E1}$ eV`,
            `$\\Delta E = (${n2}^2 - ${n1}^2)E_1 = (${n2 * n2} - ${n1 * n1})(${E1}) = ${k} \\times ${E1} = ${dE}$ eV`,
            `$\\lambda = \\dfrac{hc}{\\Delta E} = \\dfrac{1240}{${dE}} = ${lam}$ nm`
          ]
        };
      }
    },
    {
      id: "qc-box-prob",
      label: "Box: probability in a region",
      lesson: "qchem-02",
      make() {
        const [n, k] = pick([[1, 2], [1, 3], [1, 4], [1, 6], [2, 3], [2, 4], [2, 6], [2, 8], [3, 4], [3, 6]]);
        const g = gcd(2 * n, k), num = (2 * n) / g, den = k / g;
        const ang = (2 * n * Math.PI) / k;
        let s = Math.sin(ang); if (Math.abs(s) < 1e-9) s = 0;
        const P = 1 / k - s / (2 * n * Math.PI);
        const angTxt = den === 1 ? `${num === 1 ? "" : num}\\pi` : `\\tfrac{${num === 1 ? "" : num}\\pi}{${den}}`;
        const a1 = (1 / k).toFixed(4), b1 = s / (2 * n * Math.PI);
        return {
          q: `A particle of mass $m$ is in the stationary state $n = ${n}$ of a one-dimensional box of length $L$ (walls at $x = 0$ and $x = L$). Find the probability of finding the particle between $x = 0$ and $x = L/${k}$. Give the answer to three decimal places.`,
          a: `$P = ${P.toFixed(3)}$`,
          steps: [
            `$P = \\displaystyle\\int_0^{L/${k}} \\frac{2}{L}\\sin^2\\frac{${n}\\pi x}{L}\\,dx = \\left[\\frac{x}{L} - \\frac{\\sin(2\\cdot ${n}\\pi x/L)}{2\\cdot ${n}\\pi}\\right]_0^{L/${k}}$`,
            `At $x = L/${k}$: $\\dfrac{x}{L} = \\dfrac{1}{${k}} = ${a1}$ and the angle is $\\dfrac{2\\cdot ${n}\\pi}{${k}} = ${angTxt}$.`,
            `$\\sin\\left(${angTxt}\\right) = ${s.toFixed(4)}$.`,
            `$P = ${a1} - \\dfrac{${sg(s, 4)}}{2\\cdot ${n}\\cdot\\pi} = ${a1} - ${sg(b1, 4)} = ${P.toFixed(3)}$.`
          ]
        };
      }
    },

    // ---------- qchem-03 ----------
    {
      id: "qc-ho-virial",
      label: "Harmonic oscillator ⟨V⟩ & nodes",
      lesson: "qchem-03",
      make() {
        const v = 1 + Math.floor(Math.random() * 5);
        const num = 2 * v + 1;
        return {
          q: `A one-dimensional harmonic oscillator is in the eigenstate $v = ${v}$. Find the number of nodes of the wavefunction and the expectation value $\\langle V \\rangle$ in units of $\\hbar\\omega$.`,
          a: `nodes $= ${v}$, $\\langle V \\rangle = \\frac{${num}}{4}\\hbar\\omega$`,
          steps: [
            `The number of nodes of $\\psi_v$ is $v = ${v}$.`,
            `$E_${v} = (${v} + \\frac{1}{2})\\hbar\\omega = \\frac{${num}}{2}\\hbar\\omega$.`,
            `By the virial theorem, $\\langle V \\rangle = \\frac{1}{2}E_${v} = \\frac{${num}}{4}\\hbar\\omega$.`
          ]
        };
      }
    },
    {
      id: "qc-ho-isotope",
      label: "Vibrational wavenumber: isotope shift",
      lesson: "qchem-03",
      make() {
        const M = pick([
          { a: "{}^{1}\\mathrm{H}^{35}\\mathrm{Cl}", b: "{}^{2}\\mathrm{H}^{35}\\mathrm{Cl}", m: [1, 35], m2: [2, 35], v: 2991 },
          { a: "{}^{1}\\mathrm{H}^{19}\\mathrm{F}", b: "{}^{2}\\mathrm{H}^{19}\\mathrm{F}", m: [1, 19], m2: [2, 19], v: 4138 },
          { a: "{}^{1}\\mathrm{H}^{79}\\mathrm{Br}", b: "{}^{2}\\mathrm{H}^{79}\\mathrm{Br}", m: [1, 79], m2: [2, 79], v: 2649 },
          { a: "{}^{12}\\mathrm{C}^{16}\\mathrm{O}", b: "{}^{13}\\mathrm{C}^{16}\\mathrm{O}", m: [12, 16], m2: [13, 16], v: 2143 },
          { a: "{}^{12}\\mathrm{C}^{16}\\mathrm{O}", b: "{}^{12}\\mathrm{C}^{18}\\mathrm{O}", m: [12, 16], m2: [12, 18], v: 2143 },
          { a: "{}^{14}\\mathrm{N}^{16}\\mathrm{O}", b: "{}^{15}\\mathrm{N}^{16}\\mathrm{O}", m: [14, 16], m2: [15, 16], v: 1876 },
          { a: "{}^{1}\\mathrm{H}^{35}\\mathrm{Cl}", b: "{}^{1}\\mathrm{H}^{37}\\mathrm{Cl}", m: [1, 35], m2: [1, 37], v: 2991 }
        ]);
        const mu = (M.m[0] * M.m[1]) / (M.m[0] + M.m[1]), mu2 = (M.m2[0] * M.m2[1]) / (M.m2[0] + M.m2[1]);
        const ratio = Math.sqrt(mu / mu2), v2 = Math.round(M.v * ratio);
        return {
          q: `The fundamental vibrational wavenumber of $${M.a}$ is $${M.v}\\ \\mathrm{cm^{-1}}$. Assuming the force constant is the same for $${M.b}$, and taking the atomic masses in u equal to the mass numbers, find the fundamental wavenumber of $${M.b}$ to the nearest $\\mathrm{cm^{-1}}$.`,
          a: `$\\tilde\\nu = ${v2}\\ \\mathrm{cm^{-1}}$`,
          steps: [
            `With the same $k$, $\\tilde\\nu \\propto \\mu^{-1/2}$, so $\\tilde\\nu' = \\tilde\\nu\\sqrt{\\mu/\\mu'}$.`,
            `$\\mu = \\dfrac{${M.m[0]}\\cdot${M.m[1]}}{${M.m[0]}+${M.m[1]}} = \\dfrac{${M.m[0] * M.m[1]}}{${M.m[0] + M.m[1]}} = ${mu.toFixed(5)}$ u`,
            `$\\mu' = \\dfrac{${M.m2[0]}\\cdot${M.m2[1]}}{${M.m2[0]}+${M.m2[1]}} = \\dfrac{${M.m2[0] * M.m2[1]}}{${M.m2[0] + M.m2[1]}} = ${mu2.toFixed(5)}$ u`,
            `$\\sqrt{\\mu/\\mu'} = \\sqrt{${(mu / mu2).toFixed(5)}} = ${ratio.toFixed(5)}$`,
            `$\\tilde\\nu' = ${M.v}\\times${ratio.toFixed(5)} = ${(M.v * ratio).toFixed(1)} \\approx ${v2}\\ \\mathrm{cm^{-1}}$`
          ]
        };
      }
    },
    {
      id: "qc-rotor-B",
      label: "Rigid rotor: B and line position",
      lesson: "qchem-03",
      make() {
        const M = pick([
          { n: "{}^{12}\\mathrm{C}^{16}\\mathrm{O}", m: [12, 16], r: 1.128 },
          { n: "{}^{1}\\mathrm{H}^{35}\\mathrm{Cl}", m: [1, 35], r: 1.275 },
          { n: "{}^{14}\\mathrm{N}^{16}\\mathrm{O}", m: [14, 16], r: 1.151 },
          { n: "{}^{14}\\mathrm{N}_2", m: [14, 14], r: 1.098 },
          { n: "{}^{1}\\mathrm{H}^{19}\\mathrm{F}", m: [1, 19], r: 0.917 },
          { n: "{}^{1}\\mathrm{H}^{79}\\mathrm{Br}", m: [1, 79], r: 1.414 }
        ]);
        const mu = (M.m[0] * M.m[1]) / (M.m[0] + M.m[1]), r2 = M.r * M.r, den = mu * r2;
        const B = 16.86 / den;
        return {
          q: `Treat $${M.n}$ as a rigid rotor with bond length $r = ${M.r}$ Å and atomic masses (in u) equal to the mass numbers. Use $B\\,(\\mathrm{cm^{-1}}) = \\dfrac{16.86}{\\mu\\,(\\mathrm{u})\\; r^2\\,(\\text{Å}^2)}$. Find the rotational constant $B$ and the wavenumber of the $J = 1 \\to 2$ absorption line. Give both to three significant figures.`,
          a: `$B = ${B.toPrecision(3)}\\ \\mathrm{cm^{-1}}$, line at $${(4 * B).toPrecision(3)}\\ \\mathrm{cm^{-1}}$`,
          steps: [
            `$\\mu = \\dfrac{${M.m[0]}\\cdot${M.m[1]}}{${M.m[0]}+${M.m[1]}} = \\dfrac{${M.m[0] * M.m[1]}}{${M.m[0] + M.m[1]}} = ${mu.toFixed(4)}$ u`,
            `$r^2 = (${M.r})^2 = ${r2.toFixed(4)}$ Å$^2$`,
            `$\\mu r^2 = ${mu.toFixed(4)}\\times${r2.toFixed(4)} = ${den.toFixed(4)}$`,
            `$B = \\dfrac{16.86}{${den.toFixed(4)}} = ${B.toPrecision(3)}\\ \\mathrm{cm^{-1}}$`,
            `The $J \\to J+1$ line is at $2B(J+1)$, so for $J = 1$: $4B = ${(4 * B).toPrecision(3)}\\ \\mathrm{cm^{-1}}$ (using the unrounded $B$).`
          ]
        };
      }
    },
    {
      id: "qc-angmom",
      label: "Angular momentum: L², Lz, angle & ladder ops",
      lesson: "qchem-03",
      make() {
        const l = R(1, 3), m = R(-l, l);
        const dir = m === l ? -1 : m === -l ? 1 : pick([1, -1]);
        const op = dir === 1 ? "\\hat{L}_+" : "\\hat{L}_-";
        const rad = l * (l + 1) - m * (m + dir);
        const normL = Math.sqrt(l * (l + 1));
        const th = (Math.acos(m / normL) * 180) / Math.PI;
        return {
          q: `A quantum particle is in the angular-momentum eigenstate $Y_{${l}}^{${m}}(\\theta,\\varphi)$. Find: (a) the eigenvalue of $\\hat{L}^2$, (b) the angle $\\theta$ between $\\vec{L}$ and the $z$-axis (to one decimal place), and (c) the result of applying the ladder operator $${op} Y_{${l}}^{${m}}$.`,
          a: `$${l * (l + 1)}\\hbar^2$, $\\theta = ${th.toFixed(1)}^\\circ$, $${op} Y_{${l}}^{${m}} = \\sqrt{${rad}}\\,\\hbar\\, Y_{${l}}^{${m + dir}}$`,
          steps: [
            `$\\hat{L}^2 Y_l^m = l(l+1)\\hbar^2 Y_l^m = ${l}(${l + 1})\\hbar^2 Y_{${l}}^{${m}} = ${l * (l + 1)}\\hbar^2 Y_{${l}}^{${m}}$.`,
            `$\\cos\\theta = \\dfrac{m_l}{\\sqrt{l(l+1)}} = \\dfrac{${m}}{\\sqrt{${l * (l + 1)}}} \\implies \\theta = ${th.toFixed(1)}^\\circ$.`,
            `$\\hat{L}_\\pm Y_l^m = \\hbar\\sqrt{l(l+1) - m(m\\pm 1)}\\,Y_l^{m\\pm 1} = \\hbar\\sqrt{${l * (l + 1)} - (${m})(${m + dir})}\\,Y_{${l}}^{${m + dir}} = \\sqrt{${rad}}\\,\\hbar\\,Y_{${l}}^{${m + dir}}$.`
          ]
        };
      }
    },

    // ---------- qchem-04 ----------
    {
      id: "qc-h-nodes",
      label: "Hydrogenic orbital nodes",
      lesson: "qchem-04",
      make() {
        const orbitals = [
          { name: "2s", n: 2, l: 0 }, { name: "2p", n: 2, l: 1 }, { name: "3s", n: 3, l: 0 }, { name: "3p", n: 3, l: 1 },
          { name: "3d", n: 3, l: 2 }, { name: "4p", n: 4, l: 1 }, { name: "4d", n: 4, l: 2 }, { name: "4f", n: 4, l: 3 }
        ];
        const o = pick(orbitals);
        const rad = o.n - o.l - 1;
        return {
          q: `Find the number of radial nodes and the number of angular nodes of a $${o.name}$ atomic orbital of a hydrogen-like atom.`,
          a: `radial $= ${rad}$, angular $= ${o.l}$`,
          steps: [
            `For $${o.name}$, $n = ${o.n}$ and $l = ${o.l}$.`,
            `Radial nodes $= n - l - 1 = ${o.n} - ${o.l} - 1 = ${rad}$.`,
            `Angular nodes $= l = ${o.l}$.`
          ]
        };
      }
    },
    {
      id: "qc-h-identify",
      label: "Identify an orbital from its nodes",
      lesson: "qchem-04",
      make() {
        const l = R(0, 3), rn = R(0, 3), n = rn + l + 1, Z = R(1, 3);
        const sp = "spdf"[l];
        const sp_ion = { 1: "\\mathrm{H}", 2: "\\mathrm{He^{+}}", 3: "\\mathrm{Li^{2+}}" }[Z];
        const E = (-13.6 * Z * Z) / (n * n);
        return {
          q: `An orbital of the one-electron species $${sp_ion}$ has ${rn} radial node${rn === 1 ? "" : "s"} and ${l} angular node${l === 1 ? "" : "s"}. Identify the orbital (for example $3p$), find its energy in eV using $E_n = -13.6\\,Z^2/n^2$ eV, and state how many orbitals (ignoring spin) share this energy.`,
          a: `$${n}${sp}$, $E = ${E.toFixed(2)}$ eV, $${n * n}$ orbitals`,
          steps: [
            `Angular nodes $= l = ${l}$, which is the $${sp}$ subshell.`,
            `Radial nodes $= n - l - 1$, so $n = ${rn} + ${l} + 1 = ${n}$. The orbital is $${n}${sp}$.`,
            `$E = -13.6\\times\\dfrac{Z^2}{n^2} = -13.6\\times\\dfrac{${Z * Z}}{${n * n}} = ${E.toFixed(2)}$ eV.`,
            `Orbitals sharing level $n$ (no spin): $n^2 = ${n * n}$.`
          ]
        };
      }
    },
    {
      id: "qc-h-rbar",
      label: "Hydrogenic ⟨r⟩",
      lesson: "qchem-04",
      make() {
        const o = pick([[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [3, 2], [4, 3]]), Z = R(1, 3);
        const [n, l] = o, sp = "spdf"[l];
        const num = 3 * n * n - l * (l + 1), den = 2 * Z;
        const ion = { 1: "\\mathrm{H}", 2: "\\mathrm{He^{+}}", 3: "\\mathrm{Li^{2+}}" }[Z];
        return {
          q: `Find the expectation value $\\langle r \\rangle$ of the $${n}${sp}$ orbital of $${ion}$ in units of the Bohr radius $a_0$, using $\\langle r \\rangle_{nl} = \\dfrac{a_0}{2Z}\\left[3n^2 - l(l+1)\\right]$.`,
          a: `$\\langle r \\rangle = ${fr(num, den)}\\,a_0 = ${(num / den).toFixed(3)}\\,a_0$`,
          steps: [
            `Here $n = ${n}$, $l = ${l}$, $Z = ${Z}$.`,
            `$3n^2 - l(l+1) = 3(${n * n}) - ${l}(${l + 1}) = ${3 * n * n} - ${l * (l + 1)} = ${num}$.`,
            `$\\langle r \\rangle = \\dfrac{${num}}{2\\cdot ${Z}}\\,a_0 = \\dfrac{${num}}{${den}}\\,a_0 = ${fr(num, den)}\\,a_0$.`
          ]
        };
      }
    },
    {
      id: "qc-h-rdf",
      label: "Most probable radius & virial ⟨T⟩, ⟨V⟩",
      lesson: "qchem-04",
      make() {
        const n = R(1, 4), Z = R(1, 3);
        const l = n - 1, sp = "spdf"[l];
        const ion = { 1: "\\mathrm{H}", 2: "\\mathrm{He^{+}}", 3: "\\mathrm{Li^{2+}}" }[Z];
        const E = (-13.6 * Z * Z) / (n * n);
        return {
          q: `Consider the nodeless hydrogenic orbital $${n}${sp}$ ($l = n-1$) in $${ion}$ ($Z = ${Z}$). Find: (a) the most probable radius $r_{\\mathrm{mp}}$ in units of $a_0$ (by maximising $P(r) = r^2 |R_{nl}(r)|^2$), and (b) the expectation values $\\langle T \\rangle$ and $\\langle V \\rangle$ in eV (taking $E_1(\\mathrm{H}) = -13.6$ eV).`,
          a: `$r_{\\mathrm{mp}} = ${fr(n * n, Z)}\\,a_0$, $\\langle T \\rangle = ${(-E).toFixed(2)}$ eV, $\\langle V \\rangle = ${(2 * E).toFixed(2)}$ eV`,
          steps: [
            `For a nodeless orbital ($l = n-1$), $R_{n,n-1}(r) \\propto r^{n-1} e^{-Zr/(n a_0)}$, so $P(r) \\propto r^{2n} e^{-2Zr/(n a_0)}$.`,
            `Setting $dP/dr = 0$ gives $\\dfrac{2n}{r} - \\dfrac{2Z}{n a_0} = 0 \\implies r_{\\mathrm{mp}} = \\dfrac{n^2 a_0}{Z} = ${fr(n * n, Z)}\\,a_0$.`,
            `$E_{${n}} = -13.6\\,\\dfrac{${Z * Z}}{${n * n}} = ${E.toFixed(2)}$ eV.`,
            `By the virial theorem for $V \\propto r^{-1}$, $\\langle T \\rangle = -E = ${(-E).toFixed(2)}$ eV and $\\langle V \\rangle = 2E = ${(2 * E).toFixed(2)}$ eV.`
          ]
        };
      }
    },
    {
      id: "qc-slater",
      label: "Slater's rules: Z* (main group & 3d/4s)",
      lesson: "qchem-04",
      make() {
        if (Math.random() < 0.65) {
          const el = pick([["Sc", 21], ["Ti", 22], ["V", 23], ["Mn", 25], ["Fe", 26], ["Co", 27], ["Ni", 28], ["Zn", 30]]);
          const Z = el[1], k = Z - 20, which = pick(["4s", "3d"]);
          let S, lines;
          if (which === "4s") {
            S = 0.35 * 1 + 0.85 * (8 + k) + 1.0 * 10;
            lines = [
              `Configuration: $[\\mathrm{Ar}]\\,3d^{${k}}\\,4s^2$. For a $4s$ electron: one other $4s$ electron (same group) counts $0.35$.`,
              `The $n = 3$ shell has $3s^2 3p^6 3d^{${k}}$, which is $8 + ${k} = ${8 + k}$ electrons at $0.85$ each: $${8 + k}\\times0.85 = ${((8 + k) * 0.85).toFixed(2)}$.`,
              `The $n = 1, 2$ shells have $10$ electrons at $1.00$ each: $10$.`,
              `$S = 0.35 + ${((8 + k) * 0.85).toFixed(2)} + 10 = ${S.toFixed(2)}$.`
            ];
          } else {
            S = 0.35 * (k - 1) + 1.0 * 18;
            lines = [
              `Configuration: $[\\mathrm{Ar}]\\,3d^{${k}}\\,4s^2$. For a $3d$ electron, the other $3d$ electrons (same group) count $0.35$ each: $${k - 1}\\times0.35 = ${(0.35 * (k - 1)).toFixed(2)}$.`,
              `All electrons in groups to the left ($1s^2 2s^2 2p^6 3s^2 3p^6$, that is $18$ electrons) count $1.00$ each: $18$. The $4s$ electrons lie to the right and do not shield.`,
              `$S = ${(0.35 * (k - 1)).toFixed(2)} + 18 = ${S.toFixed(2)}$.`
            ];
          }
          const Zs = Z - S;
          return {
            q: `Use Slater's rules to calculate the effective nuclear charge $Z^*$ experienced by a $${which}$ electron in a neutral ${el[0]} atom ($Z = ${Z}$, ground-state configuration $[\\mathrm{Ar}]\\,3d^{${k}}\\,4s^2$).`,
            a: `$Z^* = ${Zs.toFixed(2)}$`,
            steps: [...lines, `$Z^* = Z - S = ${Z} - ${S.toFixed(2)} = ${Zs.toFixed(2)}$.`]
          };
        }
        const mg = pick([
          { sym: "C", Z: 6, orb: "2p", same: 3, inner: 2, cfg: "(1s^2)(2s,2p)^4" },
          { sym: "N", Z: 7, orb: "2p", same: 4, inner: 2, cfg: "(1s^2)(2s,2p)^5" },
          { sym: "O", Z: 8, orb: "2p", same: 5, inner: 2, cfg: "(1s^2)(2s,2p)^6" },
          { sym: "F", Z: 9, orb: "2p", same: 6, inner: 2, cfg: "(1s^2)(2s,2p)^7" },
          { sym: "P", Z: 15, orb: "3p", same: 4, inner85: 8, inner1: 2, cfg: "(1s^2)(2s,2p)^8(3s,3p)^5" },
          { sym: "Cl", Z: 17, orb: "3p", same: 6, inner85: 8, inner1: 2, cfg: "(1s^2)(2s,2p)^8(3s,3p)^7" }
        ]);
        const S = mg.inner !== undefined ? 0.35 * mg.same + 0.85 * mg.inner : 0.35 * mg.same + 0.85 * mg.inner85 + 1.0 * mg.inner1;
        const Zs = mg.Z - S;
        return {
          q: `Use Slater's rules to calculate the effective nuclear charge $Z^*$ experienced by a valence $${mg.orb}$ electron in neutral ${mg.sym} ($Z = ${mg.Z}$, Slater grouping $${mg.cfg}$).`,
          a: `$Z^* = ${Zs.toFixed(2)}$`,
          steps: [
            `Slater grouping: $${mg.cfg}$. Other electrons in the same $(ns, np)$ group: $${mg.same} \\times 0.35 = ${(0.35 * mg.same).toFixed(2)}$.`,
            mg.inner !== undefined
              ? `The $(n-1) = 1s^2$ electrons contribute $2 \\times 0.85 = 1.70$.`
              : `The $(n-1) = 2s,2p$ shell contributes $8 \\times 0.85 = 6.80$, and the $1s^2$ shell contributes $2 \\times 1.00 = 2.00$.`,
            `$S = ${S.toFixed(2)}$, so $Z^* = ${mg.Z} - ${S.toFixed(2)} = ${Zs.toFixed(2)}$.`
          ]
        };
      }
    },

    // ---------- qchem-05 ----------
    {
      id: "qc-secular2",
      label: "2×2 secular equation roots",
      lesson: "qchem-05",
      make() {
        const [d, h, r] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17]]);
        const m = R(-6, 6), swap = Math.random() < 0.5, sgn = Math.random() < 0.5 ? 1 : -1;
        const H11 = swap ? m + d : m - d, H22 = swap ? m - d : m + d, H12 = sgn * h;
        return {
          q: `In a variational calculation with two orthonormal basis functions, the Hamiltonian matrix elements are $H_{11} = ${H11}$ eV, $H_{12} = ${H12}$ eV and $H_{22} = ${H22}$ eV. Find the two energies given by the secular equation $\\begin{vmatrix} H_{11}-E & H_{12} \\\\ H_{12} & H_{22}-E \\end{vmatrix} = 0$.`,
          a: `$E = ${m - r}$ eV and $E = ${m + r}$ eV`,
          steps: [
            `Mean of the diagonal elements: $\\dfrac{H_{11}+H_{22}}{2} = \\dfrac{${H11} + ${sg2(H22)}}{2} = ${m}$.`,
            `Half the difference: $\\dfrac{H_{11}-H_{22}}{2} = \\dfrac{${H11} - ${sg2(H22)}}{2} = ${(H11 - H22) / 2}$.`,
            `$E = ${m} \\pm \\sqrt{(${(H11 - H22) / 2})^2 + (${H12})^2} = ${m} \\pm \\sqrt{${d * d} + ${h * h}} = ${m} \\pm \\sqrt{${r * r}} = ${m} \\pm ${r}$.`,
            `$E = ${m - r}$ eV and $E = ${m + r}$ eV.`
          ]
        };
      }
    },
    {
      id: "qc-variation-min",
      label: "Variational minimum of E(α)",
      lesson: "qchem-05",
      make() {
        const p = R(1, 5), a0 = R(1, 4), q = 2 * p * a0;
        return {
          q: `A trial wavefunction with variational parameter $\\alpha$ gives the energy expectation value $E(\\alpha) = ${p === 1 ? "" : p}\\alpha^2 - ${q}\\alpha$ (in eV, with $\\alpha > 0$). Find the optimum value of $\\alpha$ and the corresponding minimum energy.`,
          a: `$\\alpha = ${a0}$, $E_{\\min} = ${-p * a0 * a0}$ eV`,
          steps: [
            `Set $\\dfrac{dE}{d\\alpha} = 0$: $\\ ${2 * p}\\alpha - ${q} = 0$.`,
            `$\\alpha = \\dfrac{${q}}{${2 * p}} = ${a0}$.`,
            `$E_{\\min} = ${p}(${a0})^2 - ${q}(${a0}) = ${p * a0 * a0} - ${q * a0} = ${-p * a0 * a0}$ eV.`,
            `By the variation theorem, the true ground-state energy is at or below $${-p * a0 * a0}$ eV.`
          ]
        };
      }
    },
    {
      id: "qc-he-like",
      label: "Two-electron atom: optimum ζ",
      lesson: "qchem-05",
      make() {
        const Z = R(2, 4), name = { 2: "\\mathrm{He}", 3: "\\mathrm{Li^{+}}", 4: "\\mathrm{Be^{2+}}" }[Z];
        const zeta = Z - 5 / 16, E = -zeta * zeta;
        return {
          q: `For the two-electron atom $${name}$ ($Z = ${Z}$), the trial function $\\psi = (\\zeta^3/\\pi)\\,e^{-\\zeta(r_1 + r_2)}$ gives the energy $E(\\zeta) = \\zeta^2 - 2Z\\zeta + \\tfrac{5}{8}\\zeta$ in hartree. Find the optimum $\\zeta$ and the minimum energy in hartree, to four decimal places.`,
          a: `$\\zeta = ${zeta.toFixed(4)}$, $E = ${E.toFixed(4)}\\ E_h$`,
          steps: [
            `$\\dfrac{dE}{d\\zeta} = 2\\zeta - 2Z + \\tfrac{5}{8} = 0$.`,
            `$\\zeta = Z - \\tfrac{5}{16} = ${Z} - 0.3125 = ${zeta.toFixed(4)}$.`,
            `$E_{\\min} = -\\left(Z - \\tfrac{5}{16}\\right)^2 = -(${zeta.toFixed(4)})^2 = ${E.toFixed(4)}\\ E_h$.`
          ]
        };
      }
    },
    {
      id: "qc-pert-1dbox",
      label: "Perturbation Eₙ⁽¹⁾ in 1D box (δ / step / tilt)",
      lesson: "qchem-05",
      make() {
        const kind = pick(["delta", "delta", "step", "linear"]);
        const n = R(1, 4);
        if (kind === "delta") {
          const pts = [
            { txt: "L/2", frac: 0.5, sin2: n % 2 === 1 ? [1, 1] : [0, 1] },
            { txt: "L/4", frac: 0.25, sin2: n % 4 === 0 ? [0, 1] : n % 2 === 0 ? [1, 1] : [1, 2] },
            { txt: "L/3", frac: 1 / 3, sin2: n % 3 === 0 ? [0, 1] : [3, 4] }
          ];
          const p = pick(pts);
          const num = 2 * p.sin2[0], den = p.sin2[1];
          const ans = num === 0 ? "0" : `${fr(num, den)}\\dfrac{\\alpha}{L}`;
          return {
            q: `A particle in a 1D box on $(0, L)$ is perturbed by $\\hat{H}' = \\alpha\\,\\delta(x - ${p.txt})$. Find the first-order energy correction $E_{${n}}^{(1)}$ for the state $n = ${n}$.`,
            a: `$E_{${n}}^{(1)} = ${ans}$`,
            steps: [
              `The unperturbed wavefunction is $\\psi_{${n}}(x) = \\sqrt{\\dfrac{2}{L}}\\sin\\left(\\dfrac{${n}\\pi x}{L}\\right)$.`,
              `$E_{${n}}^{(1)} = \\langle \\psi_{${n}} | \\hat{H}' | \\psi_{${n}} \\rangle = \\alpha\\,\\left|\\psi_{${n}}(${p.txt})\\right|^2 = \\dfrac{2\\alpha}{L}\\sin^2\\left(${n}\\pi \\cdot ${p.txt === "L/2" ? "\\tfrac{1}{2}" : p.txt === "L/4" ? "\\tfrac{1}{4}" : "\\tfrac{1}{3}"}\\right)$.`,
              `Here $\\sin^2(...) = ${fr(p.sin2[0], p.sin2[1])}$, so $E_{${n}}^{(1)} = ${ans}$.`
            ]
          };
        }
        if (kind === "step") {
          const v0 = R(2, 10);
          return {
            q: `A particle in a 1D box on $(0, L)$ experiences a constant perturbation $\\hat{H}' = ${v0}$ eV in the left half $0 \\le x \\le L/2$ and $0$ in $L/2 < x \\le L$. Calculate the first-order energy correction $E_{${n}}^{(1)}$ for state $n = ${n}$.`,
            a: `$E_{${n}}^{(1)} = ${(v0 / 2).toFixed(1)}$ eV`,
            steps: [
              `$E_{${n}}^{(1)} = \\displaystyle\\int_0^{L/2} ${v0}\\,\\dfrac{2}{L}\\sin^2\\left(\\dfrac{${n}\\pi x}{L}\\right)dx$.`,
              `Since $|\\psi_n(x)|^2$ is symmetric about $x = L/2$ for every $n$, the integral over $[0, L/2]$ is exactly $\\dfrac{1}{2}$ (indeed $\\sin(${n}\\pi) = 0$).`,
              `Therefore $E_{${n}}^{(1)} = ${v0} \\times \\dfrac{1}{2} = ${(v0 / 2).toFixed(1)}$ eV.`
            ]
          };
        }
        return {
          q: `A particle in a 1D box on $(0, L)$ is placed in a weak uniform field giving $\\hat{H}' = \\varepsilon x$. Find the first-order correction $E_{${n}}^{(1)}$ to the energy of state $n = ${n}$.`,
          a: `$E_{${n}}^{(1)} = \\dfrac{\\varepsilon L}{2}$`,
          steps: [
            `$E_{${n}}^{(1)} = \\langle \\psi_{${n}} | \\varepsilon x | \\psi_{${n}} \\rangle = \\varepsilon \\langle x \\rangle_{${n}}$.`,
            `By symmetry of $|\\psi_n(x)|^2$ around the midpoint $L/2$, $\\langle x \\rangle = L/2$ for all $n$.`,
            `Hence $E_{${n}}^{(1)} = \\dfrac{\\varepsilon L}{2}$.`
          ]
        };
      }
    },
    {
      id: "qc-pert-2level",
      label: "Second-order perturbation energy E⁽²⁾",
      lesson: "qchem-05",
      make() {
        const cases = [
          { E1: 1, E2: 5, V11: 0, V12: 2 },
          { E1: 2, E2: 10, V11: 1, V12: 2 },
          { E1: 0, E2: 9, V11: -1, V12: 3 },
          { E1: 1, E2: 10, V11: 0.5, V12: 3 },
          { E1: 2, E2: 6, V11: 0, V12: 1 }
        ];
        const c = pick(cases);
        const e1_1 = c.V11;
        const num = c.V12 * c.V12, den = c.E1 - c.E2;
        const e1_2 = num / den;
        const tot = c.E1 + e1_1 + e1_2;
        return {
          q: `A two-level system has unperturbed energies $E_1^{(0)} = ${c.E1}$ eV and $E_2^{(0)} = ${c.E2}$ eV. A perturbation $\\hat{H}'$ has matrix elements $H'_{11} = ${c.V11}$ eV and $H'_{12} = H'_{21} = ${c.V12}$ eV. Find the first- and second-order corrections $E_1^{(1)}$ and $E_1^{(2)}$ to the ground-state energy, and the energy through second order.`,
          a: `$E_1^{(1)} = ${e1_1}$ eV, $E_1^{(2)} = ${fr(num, den)}$ eV ($${e1_2.toFixed(3)}$ eV), $E_1 \\approx ${tot.toFixed(3)}$ eV`,
          steps: [
            `First-order correction: $E_1^{(1)} = H'_{11} = ${e1_1}$ eV.`,
            `Second-order correction: $E_1^{(2)} = \\dfrac{|H'_{12}|^2}{E_1^{(0)} - E_2^{(0)}} = \\dfrac{${c.V12}^2}{${c.E1} - ${c.E2}} = \\dfrac{${num}}{${den}} = ${e1_2.toFixed(3)}$ eV (always negative for the ground state).`,
            `Energy through second order: $E_1 \\approx ${c.E1} + ${e1_1} + (${e1_2.toFixed(3)}) = ${tot.toFixed(3)}$ eV.`
          ]
        };
      }
    },

    // ---------- qchem-06 ----------
    {
      id: "qc-lcao-overlap",
      label: "LCAO energies with overlap",
      lesson: "qchem-06",
      make() {
        let al, be;
        do { al = -3 * R(4, 6); be = -R(7, 12); } while ((al + be) % 3 !== 0 || -be <= -al * 0.5);
        const S = 0.5, Ep = (al + be) / (1 + S), Em = (al - be) / (1 - S);
        return {
          q: `In an LCAO treatment of two identical atomic orbitals, the Coulomb integral is $\\alpha = ${al}$ eV, the resonance integral is $\\beta = ${be}$ eV and the overlap integral is $S = 0.50$. Find the energies of the bonding and antibonding molecular orbitals using $E_{\\pm} = \\dfrac{\\alpha \\pm \\beta}{1 \\pm S}$.`,
          a: `$E_+ = ${Ep}$ eV, $E_- = ${Em}$ eV`,
          steps: [
            `$E_+ = \\dfrac{\\alpha + \\beta}{1 + S} = \\dfrac{${al} + (${be})}{1.5} = \\dfrac{${al + be}}{1.5} = ${Ep}$ eV.`,
            `$E_- = \\dfrac{\\alpha - \\beta}{1 - S} = \\dfrac{${al} - (${be})}{0.5} = \\dfrac{${al - be}}{0.5} = ${Em}$ eV.`,
            `The antibonding level is raised by $${(Em - al)}$ eV above $\\alpha$; the bonding level is lowered by $${(al - Ep)}$ eV. Antibonding is raised more.`
          ]
        };
      }
    },
    {
      id: "qc-huckel-pi",
      label: "Hückel π energy & delocalisation energy",
      lesson: "qchem-06",
      make() {
        const kind = pick(["chain", "chain", "ring", "ring"]);
        const N = kind === "chain" ? pick([4, 6, 8]) : pick([4, 6, 8, 10]);
        const xs = [];
        for (let k = 1; k <= N; k++) xs.push(kind === "chain" ? 2 * Math.cos((k * Math.PI) / (N + 1)) : 2 * Math.cos((2 * Math.PI * (k - 1)) / N));
        xs.sort((a, b) => b - a);
        let tot = 0; for (let e = 0; e < N; e++) tot += xs[Math.floor(e / 2)];
        const DE = tot - N;
        const nm = kind === "chain" ? `a linear conjugated polyene with ${N} carbon atoms` : `a planar monocyclic polyene with ${N} carbon atoms (a ring of ${N} $sp^2$ carbons)`;
        const lv = xs.map((x, i) => `$x_{${i + 1}} = ${x.toFixed(4)}$`).join(", ");
        const occ = [];
        for (let e = 0; e < N; e += 2) occ.push(`${Math.min(2, N - e)}(${xs[e / 2].toFixed(4)})`);
        return {
          q: `Using simple Hückel theory, find the total $\\pi$-electron energy and the delocalisation energy (relative to $N/2$ isolated ethene double bonds, each of energy $2\\alpha + 2\\beta$) of ${nm}. Write the energies as $E = \\alpha + x\\beta$ with $x$ for each level and give the coefficients of $\\beta$ to three decimal places.`,
          a: `$E_\\pi = ${N}\\alpha + ${tot.toFixed(3)}\\beta$, $E_{\\text{deloc}} = ${DE.toFixed(3)}\\beta$`,
          steps: [
            kind === "chain" ? `Levels: $E_k = \\alpha + x_k\\beta$ with $x_k = 2\\cos\\dfrac{k\\pi}{${N + 1}}$, $k = 1, \\dots, ${N}$.` : `Levels: $E_k = \\alpha + x_k\\beta$ with $x_k = 2\\cos\\dfrac{2\\pi k}{${N}}$, $k = 0, \\dots, ${N - 1}$ (most are degenerate pairs).`,
            `In decreasing $x$: ${lv}.`,
            `${N} electrons fill the levels from the top, two per level (degenerate levels share electrons equally, with the same energy sum). $\\sum x = ${occ.join(" + ")}$.`,
            `$E_\\pi = ${N}\\alpha + ${tot.toFixed(3)}\\beta$.`,
            `Isolated ethene units: $${N / 2}\\times 2\\beta = ${N}\\beta$. $E_{\\text{deloc}} = (${tot.toFixed(3)} - ${N})\\beta = ${DE.toFixed(3)}\\beta$.`
          ]
        };
      }
    },
    {
      id: "qc-huckel-bo",
      label: "Hückel bond order, charge & spin density",
      lesson: "qchem-06",
      make() {
        const kind = pick(["allyl-cat", "allyl-rad", "allyl-an", "butadiene-12", "butadiene-23", "cyclopropenyl-cat"]);
        if (kind.startsWith("allyl")) {
          const cfg = {
            "allyl-cat": { nm: "allyl cation ($\\mathrm{CH_2{=}CH{-}CH_2^+}$)", ne: 2, occ: [2, 0], q1: "0.50", q2: "1.00", sd: "0" },
            "allyl-rad": { nm: "allyl radical ($\\mathrm{CH_2{=}CH{-}CH_2^\\bullet}$)", ne: 3, occ: [2, 1], q1: "1.00", q2: "1.00", sd: "0.50 (on C1 and C3)" },
            "allyl-an":  { nm: "allyl anion ($\\mathrm{CH_2{=}CH{-}CH_2^-}$)", ne: 4, occ: [2, 2], q1: "1.50", q2: "1.00", sd: "0" }
          }[kind];
          return {
            q: `In Hückel MO theory, the allyl $\\pi$-MOs are $\\psi_1 = \\tfrac{1}{2}\\phi_1 + \\tfrac{1}{\\sqrt{2}}\\phi_2 + \\tfrac{1}{2}\\phi_3$ and $\\psi_2 = \\tfrac{1}{\\sqrt{2}}\\phi_1 - \\tfrac{1}{\\sqrt{2}}\\phi_3$. For the ${cfg.nm}, compute the $\\pi$-electron density $q_1$ on C1, $q_2$ on C2, and the C1–C2 $\\pi$-bond order $p_{12}$ (to 3 decimal places).`,
            a: `$q_1 = ${cfg.q1}$, $q_2 = ${cfg.q2}$, $p_{12} = \\tfrac{1}{\\sqrt{2}} \\approx 0.707$`,
            steps: [
              `Occupations for $${cfg.ne}\\ \\pi\\ e^-$: $n_1 = ${cfg.occ[0]}$, $n_2 = ${cfg.occ[1]}$.`,
              `$q_1 = n_1(\\tfrac{1}{4}) + n_2(\\tfrac{1}{2}) = ${cfg.occ[0]}(0.25) + ${cfg.occ[1]}(0.5) = ${cfg.q1}$; $q_2 = n_1(\\tfrac{1}{2}) + n_2(0) = ${cfg.q2}$.`,
              `$p_{12} = n_1(\\tfrac{1}{2}\\cdot\\tfrac{1}{\\sqrt{2}}) + n_2(\\tfrac{1}{\\sqrt{2}}\\cdot 0) = 2 \\cdot \\dfrac{1}{2\\sqrt{2}} = \\dfrac{1}{\\sqrt{2}} \\approx 0.707$ (note $p_{12}$ is the same for cation, radical and anion!).`
            ]
          };
        }
        if (kind === "cyclopropenyl-cat") {
          return {
            q: `Using Hückel theory for the cyclopropenyl cation ($\\mathrm{C_3H_3^+}$), find the $\\pi$-electron charge density $q_r$ at each carbon and the C–C $\\pi$-bond order $p_{rs}$ (so total bond order $= 1 + p_{rs}$).`,
            a: `$q_r = \\tfrac{2}{3}$, $p_{rs} = \\tfrac{2}{3}$ (total BO $= \\tfrac{5}{3}$)`,
            steps: [
              `The lowest MO is $\\psi_1 = \\tfrac{1}{\\sqrt{3}}(\\phi_1 + \\phi_2 + \\phi_3)$ with $n_1 = 2$ electrons.`,
              `$q_r = 2(\\tfrac{1}{\\sqrt{3}})^2 = \\tfrac{2}{3}$ at each carbon (formal charge $+1/3$ per carbon).`,
              `$p_{rs} = 2(\\tfrac{1}{\\sqrt{3}})(\\tfrac{1}{\\sqrt{3}}) = \\tfrac{2}{3}$, so total C–C bond order $= 1 + \\tfrac{2}{3} = 1.667$.`
            ]
          };
        }
        const bond = kind === "butadiene-12" ? "C1–C2" : "C2–C3";
        const val = kind === "butadiene-12" ? "\\tfrac{2}{\\sqrt{5}} \\approx 0.894" : "\\tfrac{1}{\\sqrt{5}} \\approx 0.447";
        return {
          q: `For 1,3-butadiene in Hückel theory, the two occupied $\\pi$-MOs have coefficients $c_{jr} = \\sqrt{\\tfrac{2}{5}}\\sin\\left(\\dfrac{jr\\pi}{5}\\right)$ ($j = 1, 2$; $r = 1, 2, 3, 4$). Calculate the ${bond} $\\pi$-bond order $p = 2(c_{1a}c_{1b} + c_{2a}c_{2b})$ (to 3 decimal places).`,
          a: `$p = ${val}$`,
          steps: [
            `Numerically: $\\psi_1 \\approx (0.3717, 0.6015, 0.6015, 0.3717)$ and $\\psi_2 \\approx (0.6015, 0.3717, -0.3717, -0.6015)$.`,
            kind === "butadiene-12"
              ? `$p_{12} = 2[(0.3717)(0.6015) + (0.6015)(0.3717)] = 2(0.2236 + 0.2236) = 0.894$ (exact $2/\\sqrt{5}$).`
              : `$p_{23} = 2[(0.6015)(0.6015) + (0.3717)(-0.3717)] = 2(0.3618 - 0.1382) = 0.447$ (exact $1/\\sqrt{5}$).`
          ]
        };
      }
    },
    {
      id: "qc-mo-bond-order",
      label: "MO bond order & unpaired electrons",
      lesson: "qchem-06",
      make() {
        const sp = pick(SPECIES);
        const order = sp.t === "n" ? ORD_N : ORD_O;
        let left = sp.ve, cfg = [], nb = 0, na = 0, un = 0;
        for (const lv of order) {
          if (left <= 0) break;
          const k = Math.min(lv.c, left); left -= k;
          cfg.push(`(${lv.s})^{${k}}`);
          if (lv.b) nb += k; else na += k;
          if (k < lv.c) un = lv.c === 4 ? (k <= 2 ? k : 4 - k) : k % 2;
        }
        const bo = (nb - na) / 2;
        return {
          q: `Using molecular orbital theory for the valence electrons, determine the bond order and the number of unpaired electrons in $${sp.n}$ (${sp.ve} valence electrons). State whether the species is paramagnetic or diamagnetic.`,
          a: `bond order $= ${bo}$, unpaired electrons $= ${un}$, ${un ? "paramagnetic" : "diamagnetic"}`,
          steps: [
            sp.t === "n" ? `For $\\mathrm{B_2}$, $\\mathrm{C_2}$, $\\mathrm{N_2}$ and their ions, $\\pi_{2p}$ lies below $\\sigma_{2p}$: $\\sigma_{2s}<\\sigma^*_{2s}<\\pi_{2p}<\\sigma_{2p}<\\pi^*_{2p}<\\sigma^*_{2p}$.` : `For $\\mathrm{O_2}$, $\\mathrm{F_2}$ and their ions, $\\sigma_{2p}$ lies below $\\pi_{2p}$: $\\sigma_{2s}<\\sigma^*_{2s}<\\sigma_{2p}<\\pi_{2p}<\\pi^*_{2p}<\\sigma^*_{2p}$.`,
            `Fill ${sp.ve} electrons: $${cfg.join("")}$.`,
            `Bonding electrons $= ${nb}$ and antibonding electrons $= ${na}$.`,
            `Bond order $= \\dfrac{${nb} - ${na}}{2} = ${bo}$.`,
            `Unpaired electrons: ${un} (Hund's rule in the last partly filled level), so the species is ${un ? "paramagnetic" : "diamagnetic"}.`
          ]
        };
      }
    },
    {
      id: "qc-hybrid-angle",
      label: "Hybrid orbitals: s-character and angle",
      lesson: "qchem-06",
      make() {
        const n = pick([1, 2, 3, 4, 5]);
        const f = 1 / (1 + n), th = (Math.acos(-1 / n) * 180) / Math.PI;
        return {
          q: `A set of equivalent hybrid orbitals has the form $sp^{${n}}$ (one $s$ orbital mixed with ${n} $p$ orbital${n === 1 ? "" : "s"} in the ratio 1 : ${n}). Find the fraction of $s$ character in each hybrid, as a percentage, and the angle $\\theta$ between two such hybrids using $\\cos\\theta = -\\dfrac{f}{1-f}$. Give the angle to one decimal place.`,
          a: `$f = ${(100 * f).toFixed(1)}\\%$, $\\theta = ${th.toFixed(1)}^\\circ$`,
          steps: [
            `$f = \\dfrac{1}{1 + ${n}} = \\dfrac{1}{${1 + n}} = ${(100 * f).toFixed(1)}\\%$.`,
            `$\\cos\\theta = -\\dfrac{f}{1-f} = -\\dfrac{1/${1 + n}}{${n}/${1 + n}} = -\\dfrac{1}{${n}}$.`,
            `$\\theta = \\cos^{-1}\\left(-\\dfrac{1}{${n}}\\right) = ${th.toFixed(1)}^\\circ$.`
          ]
        };
      }
    },

    // ---------- spec-01 ----------
    {
      id: "sp-sn",
      label: "Simplify S_n^k",
      lesson: "spec-01",
      make() {
        const n = pick([3, 4, 5, 6, 8, 10, 12]), k = R(2, n + 3);
        const g = gcd(k, n), m = n / g, j = k / g;
        const C = (mm, jj) => (jj === 1 ? `C_{${mm}}` : `C_{${mm}}^{${jj}}`);
        const S = (mm, jj) => (jj === 1 ? `S_{${mm}}` : `S_{${mm}}^{${jj}}`);
        let ans, why;
        if (k % 2 === 0) {
          ans = m === 1 ? "E" : C(m, j);
          why = `$k = ${k}$ is even, so $\\sigma_h^{${k}} = E$ and $S_{${n}}^{${k}} = C_{${n}}^{${k}}$. With $\\gcd(${k}, ${n}) = ${g}$, $C_{${n}}^{${k}} = ${m === 1 ? "E" : C(m, j)}$.`;
        } else {
          why = `$k = ${k}$ is odd, so $\\sigma_h^{${k}} = \\sigma_h$ and $S_{${n}}^{${k}} = \\sigma_h C_{${n}}^{${k}}$. With $\\gcd(${k}, ${n}) = ${g}$, $C_{${n}}^{${k}} = ${m === 1 ? "E" : C(m, j)}$.`;
          if (m === 1) ans = "\\sigma_h";
          else if (m === 2) ans = "i";
          else ans = S(m, j);
        }
        const tail = m === 1 ? (k % 2 ? `$\\sigma_h E = \\sigma_h$.` : `Nothing is left but the identity.`) : m === 2 && k % 2 ? `$\\sigma_h C_2 = i$.` : k % 2 ? `$\\sigma_h C_{${m}}^{${j}} = ${S(m, j)}$, which cannot be reduced further.` : `This rotation cannot be reduced further.`;
        return {
          q: `Simplify the operation $S_{${n}}^{${k}}$ (that is, $S_{${n}}$ applied ${k} times) to a single symmetry operation, writing the identity as $E$, a mirror plane perpendicular to the principal axis as $\\sigma_h$, and the inversion as $i$.`,
          a: `$S_{${n}}^{${k}} = ${ans}$`,
          steps: [`$S_n = \\sigma_h C_n$ and $\\sigma_h$ commutes with $C_n$, so $S_n^k = \\sigma_h^k C_n^k$.`, why, tail]
        };
      }
    },
    {
      id: "sp-reduce",
      label: "Reduce a representation (C₂ᵥ, C₃ᵥ)",
      lesson: "spec-01",
      make() {
        if (Math.random() < 0.5) {
          const T = [["A_1", [1, 1, 1, 1]], ["A_2", [1, 1, -1, -1]], ["B_1", [1, -1, 1, -1]], ["B_2", [1, -1, -1, 1]]];
          let m, ch;
          do { m = T.map(() => R(0, 3)); ch = [0, 1, 2, 3].map((c) => T.reduce((s, t, i) => s + m[i] * t[1][c], 0)); } while (m.every((x) => x === 0) || ch[0] > 10);
          const lines = T.map(([nm, x]) => {
            const sum = ch.reduce((s, c, i) => s + c * x[i], 0);
            return `$n(${nm}) = \\tfrac14\\left[(${ch[0]})(${x[0]}) + (${ch[1]})(${x[1]}) + (${ch[2]})(${x[2]}) + (${ch[3]})(${x[3]})\\right] = \\tfrac{${sum}}{4} = ${sum / 4}$`;
          });
          const ans = T.map(([nm], i) => (m[i] === 0 ? null : `${m[i] === 1 ? "" : m[i]}${nm}`)).filter(Boolean).join(" + ");
          return {
            q: `A reducible representation $\\Gamma$ of the point group $C_{2v}$ has characters $(${ch.join(", ")})$ under $(E, C_2, \\sigma_v(xz), \\sigma_v'(yz))$. Reduce it to irreducible representations, using $n_i = \\frac{1}{h}\\sum_R \\chi_\\Gamma(R)\\chi_i(R)$.`,
            a: `$\\Gamma = ${ans}$`,
            steps: [`The order is $h = 4$ and every class has one operation.`, ...lines, `$\\Gamma = ${ans}$.`]
          };
        }
        const T = [["A_1", [1, 1, 1]], ["A_2", [1, 1, -1]], ["E", [2, -1, 0]]];
        const gcl = [1, 2, 3];
        let m, ch;
        do { m = T.map(() => R(0, 3)); ch = [0, 1, 2].map((c) => T.reduce((s, t, i) => s + m[i] * t[1][c], 0)); } while (m.every((x) => x === 0) || ch[0] > 10);
        const lines = T.map(([nm, x]) => {
          const sum = ch.reduce((s, c, i) => s + gcl[i] * c * x[i], 0);
          return `$n(${nm}) = \\tfrac16\\left[1(${ch[0]})(${x[0]}) + 2(${ch[1]})(${x[1]}) + 3(${ch[2]})(${x[2]})\\right] = \\tfrac{${sum}}{6} = ${sum / 6}$`;
        });
        const ans = T.map(([nm], i) => (m[i] === 0 ? null : `${m[i] === 1 ? "" : m[i]}${nm}`)).filter(Boolean).join(" + ");
        return {
          q: `A reducible representation $\\Gamma$ of the point group $C_{3v}$ has characters $(${ch.join(", ")})$ under $(E, 2C_3, 3\\sigma_v)$. Reduce it to irreducible representations, using $n_i = \\frac{1}{h}\\sum_R \\chi_\\Gamma(R)\\chi_i(R)$ (sum over operations, with class sizes $1, 2, 3$).`,
          a: `$\\Gamma = ${ans}$`,
          steps: [`The order is $h = 6$, with class sizes $1, 2, 3$.`, ...lines, `$\\Gamma = ${ans}$.`]
        };
      }
    },
    {
      id: "sp-direct-prod",
      label: "Direct products & dipole selection rules",
      lesson: "spec-01",
      make() {
        const cases = [
          { gp: "C_{3v}", cls: "(E, 2C_3, 3\\sigma_v)", g1: "E", c1: [2, -1, 0], g2: "E", c2: [2, -1, 0], res: "A_1 + A_2 + E", pol: "Totally symmetric $A_1$ is contained, so $\\langle E|\\dots|E\\rangle$ or transition is symmetry-allowed." },
          { gp: "D_{3h}", cls: "(E, 2C_3, 3C_2, \\sigma_h, 2S_3, 3\\sigma_v)", g1: "E'", c1: [2, -1, 0, 2, -1, 0], g2: "E''", c2: [2, -1, 0, -2, 1, 0], res: "A_1'' + A_2'' + E''", pol: "Since $A_2''$ transforms as $z$, an electronic transition $E' \\to E''$ is $z$-polarised and electric-dipole allowed." },
          { gp: "T_d", cls: "(E, 8C_3, 3C_2, 6S_4, 6\\sigma_d)", g1: "T_2", c1: [3, 0, -1, -1, 1], g2: "T_2", c2: [3, 0, -1, -1, 1], res: "A_1 + E + T_1 + T_2", pol: "Contains both $A_1$ and $T_2$ (dipole $(x,y,z)$)." },
          { gp: "T_d", cls: "(E, 8C_3, 3C_2, 6S_4, 6\\sigma_d)", g1: "E", c1: [2, -1, 2, 0, 0], g2: "T_2", c2: [3, 0, -1, -1, 1], res: "T_1 + T_2", pol: "Does not contain $A_1$, so $\\int \\psi_E \\psi_{T_2}\\,d\\tau = 0$, but contains $T_2$ so $E \\leftrightarrow T_2$ is dipole-allowed." },
          { gp: "D_{2h}", cls: "(E, C_2(z), C_2(y), C_2(x), i, \\sigma(xy), \\sigma(xz), \\sigma(yz))", g1: "B_{1u}", c1: [1, 1, -1, -1, -1, -1, 1, 1], g2: "B_{2g}", c2: [1, -1, 1, -1, 1, -1, 1, -1], res: "B_{3u}", pol: "$B_{3u}$ transforms as $x$, so $B_{1u} \\to B_{2g}$ is $x$-polarised allowed." },
          { gp: "O_h", cls: "(E, 8C_3, 6C_2, 6C_4, 3C_2, i, 6S_4, 8S_6, 3\\sigma_h, 6\\sigma_d)", g1: "T_{1g}", c1: [3, 0, -1, 1, -1, 3, 1, 0, -1, -1], g2: "T_{2u}", c2: [3, 0, 1, -1, -1, -3, 1, 0, 1, -1], res: "A_{2u} + E_u + T_{1u} + T_{2u}", pol: "Contains $T_{1u}$ (the $(x,y,z)$ irrep in $O_h$), so dipole-allowed." }
        ];
        const c = pick(cases);
        const prod = c.c1.map((v, i) => v * c.c2[i]);
        return {
          q: `In the point group $${c.gp}$ with classes $${c.cls}$, the characters of $${c.g1}$ are $(${c.c1.join(", ")})$ and of $${c.g2}$ are $(${c.c2.join(", ")})$. Find the direct product $${c.g1} \\otimes ${c.g2}$ decomposed into irreducible representations.`,
          a: `$${c.g1} \\otimes ${c.g2} = ${c.res}$`,
          steps: [
            `Multiply characters element-by-element: $\\chi(${c.g1} \\otimes ${c.g2}) = (${prod.join(", ")})$.`,
            `Apply $n_i = \\frac{1}{h}\\sum_R \\chi_{\\text{prod}}(R)\\chi_i(R)$: the characters match $${c.res}$ (check dimension: $${c.c1[0]}\\times ${c.c2[0]} = ${prod[0]}$).`,
            c.pol
          ]
        };
      }
    },
    {
      id: "sp-vib-c3v",
      label: "Vibrations of C₃ᵥ molecules (AB₃, AB₃C)",
      lesson: "spec-01",
      make() {
        const M = pick([
          { n: "\\mathrm{NH_3}", N: 4, u: 2 }, { n: "\\mathrm{PH_3}", N: 4, u: 2 }, { n: "\\mathrm{CH_3Cl}", N: 5, u: 3 },
          { n: "\\mathrm{CHCl_3}", N: 5, u: 3 }, { n: "\\mathrm{POCl_3}", N: 5, u: 3 }, { n: "\\mathrm{NF_3}", N: 4, u: 2 }
        ]);
        const c = [3 * M.N, 0, M.u];
        const nA1 = (c[0] + 3 * c[2]) / 6, nA2 = (c[0] - 3 * c[2]) / 6, nE = (2 * c[0]) / 6;
        const v1 = nA1 - 1, v2 = nA2 - 1, v3 = nE - 2;
        const f = (m, nm) => (m === 0 ? null : `${m === 1 ? "" : m}${nm}`);
        const vib = [f(v1, "A_1"), f(v2, "A_2"), f(v3, "E")].filter(Boolean).join(" + ");
        const ir = v1 + v3;
        return {
          q: `The molecule $${M.n}$ has $C_{3v}$ symmetry (${M.N} atoms; ${M.N === 4 ? "one atom lies on the $C_3$ axis besides the central atom" : "two atoms lie on the $C_3$ axis"}; ${M.u} atoms lie in each $\\sigma_v$ plane). Find $\\Gamma_{\\text{vib}}$ and the number of IR-active fundamental vibrations. Take $\\Gamma_{\\text{trans}} = A_1 + E$ and $\\Gamma_{\\text{rot}} = A_2 + E$; $A_1$ and $E$ modes are IR active.`,
          a: `$\\Gamma_{\\text{vib}} = ${vib}$; $${ir}$ IR-active fundamentals`,
          steps: [
            `Characters of $\\Gamma_{3N}$: (unshifted atoms) $\\times$ (contribution per atom: $E$: 3, $C_3$: 0, $\\sigma_v$: 1).`,
            `$\\chi(E) = ${M.N}\\times3 = ${c[0]}$, $\\chi(C_3) = ${M.N === 4 ? 1 : 2}\\times0 = 0$, $\\chi(\\sigma_v) = ${M.u}\\times1 = ${M.u}$.`,
            `$n(A_1) = \\tfrac16[${c[0]} + 2(0) + 3(${M.u})] = ${nA1}$, $n(A_2) = \\tfrac16[${c[0]} + 0 - 3(${M.u})] = ${nA2}$, $n(E) = \\tfrac16[2(${c[0]}) + 2(0)(-1) + 0] = ${nE}$.`,
            `$\\Gamma_{3N} = ${nA1}A_1 + ${nA2}A_2 + ${nE}E$.`,
            `Subtract $\\Gamma_{\\text{trans}} + \\Gamma_{\\text{rot}} = A_1 + A_2 + 2E$: $\\Gamma_{\\text{vib}} = ${vib}$.`,
            `IR active: $${v1}$ ($A_1$) $+ ${v3}$ ($E$) $= ${ir}$ fundamentals.`
          ]
        };
      }
    },
    {
      id: "sp-pointgroup",
      label: "Assign the point group",
      lesson: "spec-01",
      make() {
        const m = pick(PG);
        return {
          q: `Determine the point group of ${m.q}.`,
          a: `$${m.g}$`,
          steps: [m.r, `Point group: $${m.g}$.`]
        };
      }
    },

    // ---------- spec-03 ----------
    {
      id: "spec-rot-trans",
      label: "Rotational lines, centrifugal distortion & J_max",
      lesson: "spec-03",
      make() {
        const mode = pick(["centrifugal", "jmax", "isotope-B"]);
        if (mode === "centrifugal") {
          const B = pick([10, 12, 15, 20]);
          const D = pick([0.0005, 0.001, 0.002]);
          const J = R(2, 5);
          const nu = 2 * B * (J + 1) - 4 * D * Math.pow(J + 1, 3);
          return {
            q: `Including centrifugal distortion $F(J) = B J(J+1) - D J^2(J+1)^2$, a non-rigid diatomic rotor has $B = ${B}\\ \\mathrm{cm^{-1}}$ and $D = ${D}\\ \\mathrm{cm^{-1}}$. Calculate the wavenumber of the $J = ${J} \\to ${J + 1}$ rotational transition using $\\tilde\\nu = 2B(J+1) - 4D(J+1)^3$. Give the answer to three decimal places.`,
            a: `$${nu.toFixed(3)}\\ \\mathrm{cm^{-1}}$`,
            steps: [
              `For $J \\to J+1$, $\\tilde\\nu = F(J+1) - F(J) = 2B(J+1) - 4D(J+1)^3$.`,
              `$2B(J+1) = 2(${B})(${J + 1}) = ${2 * B * (J + 1)}\\ \\mathrm{cm^{-1}}$.`,
              `$4D(J+1)^3 = 4(${D})(${J + 1})^3 = 4(${D})(${Math.pow(J + 1, 3)}) = ${(4 * D * Math.pow(J + 1, 3)).toFixed(3)}\\ \\mathrm{cm^{-1}}$.`,
              `$\\tilde\\nu = ${2 * B * (J + 1)} - ${(4 * D * Math.pow(J + 1, 3)).toFixed(3)} = ${nu.toFixed(3)}\\ \\mathrm{cm^{-1}}$.`
            ]
          };
        }
        if (mode === "jmax") {
          const B = pick([1.93, 2.0, 5.0, 10.6]);
          const T = pick([300, 400, 600]);
          const kT_hc = 0.695 * T; // cm^-1
          const jmax = Math.round(Math.sqrt(kT_hc / (2 * B)) - 0.5);
          const exact = Math.sqrt(kT_hc / (2 * B)) - 0.5;
          return {
            q: `For a linear molecule with rotational constant $B = ${B}\\ \\mathrm{cm^{-1}}$ at $T = ${T}\\ \\mathrm{K}$, find the most populated rotational quantum number $J_{\\max}$ (take $k_B T / hc = 0.695\\,T\\ \\mathrm{cm^{-1}}$).`,
            a: `$J_{\\max} = ${jmax}$`,
            steps: [
              `Degeneracy $(2J+1)$ competes with Boltzmann factor $e^{-hcBJ(J+1)/(k_BT)}$, giving $J_{\\max} = \\sqrt{\\dfrac{k_B T}{2hcB}} - \\dfrac{1}{2}$.`,
              `$\\dfrac{k_B T}{hc} = 0.695 \\times ${T} = ${kT_hc.toFixed(1)}\\ \\mathrm{cm^{-1}}$.`,
              `$J_{\\max} = \\sqrt{\\dfrac{${kT_hc.toFixed(1)}}{2(${B})}} - 0.5 = ${exact.toFixed(2)} \\approx ${jmax}$.`
            ]
          };
        }
        const mol = pick([
          { a: "{}^{12}\\mathrm{C}^{16}\\mathrm{O}", b: "{}^{13}\\mathrm{C}^{16}\\mathrm{O}", m1: [12, 16], m2: [13, 16], B1: 1.931 },
          { a: "{}^{1}\\mathrm{H}^{35}\\mathrm{Cl}", b: "{}^{2}\\mathrm{H}^{35}\\mathrm{Cl}", m1: [1, 35], m2: [2, 35], B1: 10.59 },
          { a: "{}^{1}\\mathrm{H}^{79}\\mathrm{Br}", b: "{}^{2}\\mathrm{H}^{79}\\mathrm{Br}", m1: [1, 79], m2: [2, 79], B1: 8.47 }
        ]);
        const mu1 = (mol.m1[0] * mol.m1[1]) / (mol.m1[0] + mol.m1[1]);
        const mu2 = (mol.m2[0] * mol.m2[1]) / (mol.m2[0] + mol.m2[1]);
        const B2 = mol.B1 * (mu1 / mu2);
        return {
          q: `The rotational constant of $${mol.a}$ is $B = ${mol.B1}\\ \\mathrm{cm^{-1}}$. Taking atomic masses equal to mass numbers and assuming the bond length is unchanged upon isotopic substitution, calculate $B'$ for $${mol.b}$ and the spacing $2B'$ between adjacent lines in its pure rotational spectrum (to 3 sig. figs.).`,
          a: `$B' = ${B2.toPrecision(3)}\\ \\mathrm{cm^{-1}}$, spacing $= ${(2 * B2).toPrecision(3)}\\ \\mathrm{cm^{-1}}$`,
          steps: [
            `Since $r$ is unchanged, $B \\propto 1/\\mu$, so $B' = B(\\mu/\\mu')$.`,
            `$\\mu = ${mu1.toFixed(4)}\\ \\mathrm{u}$, $\\mu' = ${mu2.toFixed(4)}\\ \\mathrm{u}$.`,
            `$B' = ${mol.B1} \\times \\dfrac{${mu1.toFixed(4)}}{${mu2.toFixed(4)}} = ${B2.toPrecision(3)}\\ \\mathrm{cm^{-1}}$; spacing $2B' = ${(2 * B2).toPrecision(3)}\\ \\mathrm{cm^{-1}}$.`
          ]
        };
      }
    },
    {
      id: "spec-anharmonic",
      label: "Anharmonic oscillator: ωₑ, xₑ & Dₑ",
      lesson: "spec-03",
      make() {
        const we = pick([2000, 2400, 3000, 3200]);
        const xe = pick([0.01, 0.015, 0.02, 0.025]);
        const wexe = we * xe;
        const fund = we - 2 * wexe;
        const over = 2 * we - 6 * wexe;
        const De = we / (4 * xe);
        const G0 = 0.5 * we - 0.25 * wexe;
        const D0 = De - G0;
        if (Math.random() < 0.5) {
          return {
            q: `For a diatomic anharmonic oscillator, the fundamental ($v=0\\to 1$) IR band appears at $${fund}\\ \\mathrm{cm^{-1}}$ and the first overtone ($v=0\\to 2$) appears at $${over}\\ \\mathrm{cm^{-1}}$. Find the harmonic wavenumber $\\tilde\\nu_e$, the anharmonicity constant $\\tilde\\nu_e x_e$, and the spectroscopic dissociation energy $D_e = \\dfrac{\\tilde\\nu_e}{4x_e}$ (in $\\mathrm{cm^{-1}}$).`,
            a: `$\\tilde\\nu_e = ${we}\\ \\mathrm{cm^{-1}}$, $\\tilde\\nu_e x_e = ${wexe}\\ \\mathrm{cm^{-1}}$, $D_e = ${Math.round(De)}\\ \\mathrm{cm^{-1}}$`,
            steps: [
              `$\\tilde\\nu_{0\\to 1} = \\tilde\\nu_e - 2\\tilde\\nu_e x_e = ${fund}$ and $\\tilde\\nu_{0\\to 2} = 2\\tilde\\nu_e - 6\\tilde\\nu_e x_e = ${over}$.`,
              `Compute $2\\tilde\\nu_{0\\to 1} - \\tilde\\nu_{0\\to 2} = 2\\tilde\\nu_e x_e = ${2 * fund - over} \\implies \\tilde\\nu_e x_e = ${wexe}\\ \\mathrm{cm^{-1}}$.`,
              `$\\tilde\\nu_e = ${fund} + 2(${wexe}) = ${we}\\ \\mathrm{cm^{-1}}$, so $x_e = ${xe}$.`,
              `$D_e = \\dfrac{\\tilde\\nu_e^2}{4\\tilde\\nu_e x_e} = \\dfrac{${we}^2}{4(${wexe})} = ${Math.round(De)}\\ \\mathrm{cm^{-1}}$.`
            ]
          };
        }
        return {
          q: `A Morse oscillator has $\\tilde\\nu_e = ${we}\\ \\mathrm{cm^{-1}}$ and $\\tilde\\nu_e x_e = ${wexe}\\ \\mathrm{cm^{-1}}$. Calculate the zero-point energy $G(0)$, the hot-band ($v = 1 \\to 2$) transition wavenumber, and the bond dissociation energy $D_0$ from $v = 0$ (in $\\mathrm{cm^{-1}}$).`,
          a: `$G(0) = ${G0}\\ \\mathrm{cm^{-1}}$, $\\tilde\\nu_{1\\to 2} = ${we - 4 * wexe}\\ \\mathrm{cm^{-1}}$, $D_0 = ${D0}\\ \\mathrm{cm^{-1}}$`,
          steps: [
            `$G(v) = \\tilde\\nu_e(v+\\tfrac12) - \\tilde\\nu_e x_e(v+\\tfrac12)^2$, so $G(0) = \\tfrac12(${we}) - \\tfrac14(${wexe}) = ${G0}\\ \\mathrm{cm^{-1}}$.`,
            `Hot band $v = 1 \\to 2$: $\\tilde\\nu_{1\\to 2} = \\tilde\\nu_e(1 - 4x_e) = ${we} - 4(${wexe}) = ${we - 4 * wexe}\\ \\mathrm{cm^{-1}}$.`,
            `$D_e = \\dfrac{\\tilde\\nu_e^2}{4\\tilde\\nu_e x_e} = ${Math.round(De)}\\ \\mathrm{cm^{-1}}$, hence $D_0 = D_e - G(0) = ${Math.round(De)} - ${G0} = ${D0}\\ \\mathrm{cm^{-1}}$.`
          ]
        };
      }
    },
    {
      id: "spec-raman-rot",
      label: "Rotational Raman shifts & spacing",
      lesson: "spec-03",
      make() {
        const B = pick([1.5, 2.0, 2.5, 3.0, 5.0, 10.0]);
        const J = R(0, 3);
        const shift = 2 * B * (2 * J + 3);
        return {
          q: `A homonuclear diatomic molecule has rotational constant $B = ${B}\\ \\mathrm{cm^{-1}}$. In its pure rotational Raman spectrum (selection rule $\\Delta J = 0, \\pm 2$), find: (a) the Raman shift $|\\Delta\\tilde\\nu|$ of the first Stokes line ($J = 0 \\to 2$), (b) the constant spacing between adjacent Stokes lines, and (c) the Stokes shift for $J = ${J} \\to ${J + 2}$.`,
          a: `first line at $${6 * B}\\ \\mathrm{cm^{-1}}$, spacing $= ${4 * B}\\ \\mathrm{cm^{-1}}$, $J = ${J}\\to ${J + 2}$ shift $= ${shift}\\ \\mathrm{cm^{-1}}$`,
          steps: [
            `For $J \\to J+2$, $|\\Delta\\tilde\\nu| = F(J+2) - F(J) = B[(J+2)(J+3) - J(J+1)] = 2B(2J + 3) = 4BJ + 6B$.`,
            `First Stokes line ($J = 0 \\to 2$): $6B = 6(${B}) = ${6 * B}\\ \\mathrm{cm^{-1}}$.`,
            `Spacing between successive lines: $4B = 4(${B}) = ${4 * B}\\ \\mathrm{cm^{-1}}$.`,
            `For $J = ${J} \\to ${J + 2}$: $2(${B})(2\\cdot ${J} + 3) = ${shift}\\ \\mathrm{cm^{-1}}$.`
          ]
        };
      }
    },
    {
      id: "spec-rovib",
      label: "Rovibrational P & R branches",
      lesson: "spec-03",
      make() {
        const nu0 = pick([1800, 2143, 2886, 3000]);
        const B = pick([1.9, 2.0, 5.0, 10.5]);
        const J = R(1, 4);
        const Rj = nu0 + 2 * B * (J + 1);
        const Pj = nu0 - 2 * B * J;
        const R0P1 = 4 * B;
        return {
          q: `In the rovibrational IR spectrum of a diatomic molecule (neglecting vibration–rotation interaction, so $B' = B'' = B = ${B}\\ \\mathrm{cm^{-1}}$) with band origin $\\tilde\\nu_0 = ${nu0}\\ \\mathrm{cm^{-1}}$, find the wavenumbers of the $R(${J})$ and $P(${J})$ lines, and the central Q-branch gap $R(0) - P(1)$.`,
          a: `$R(${J}) = ${Rj.toFixed(1)}\\ \\mathrm{cm^{-1}}$, $P(${J}) = ${Pj.toFixed(1)}\\ \\mathrm{cm^{-1}}$, $R(0) - P(1) = ${R0P1.toFixed(1)}\\ \\mathrm{cm^{-1}}$`,
          steps: [
            `R-branch ($\\Delta J = +1$, starting at $J''=0$): $\\tilde\\nu_R(J) = \\tilde\\nu_0 + 2B(J+1) = ${nu0} + 2(${B})(${J + 1}) = ${Rj.toFixed(1)}\\ \\mathrm{cm^{-1}}$.`,
            `P-branch ($\\Delta J = -1$, starting at $J''=1$): $\\tilde\\nu_P(J) = \\tilde\\nu_0 - 2BJ = ${nu0} - 2(${B})(${J}) = ${Pj.toFixed(1)}\\ \\mathrm{cm^{-1}}$.`,
            `Central gap across the forbidden $Q$-branch: $R(0) - P(1) = (\\tilde\\nu_0 + 2B) - (\\tilde\\nu_0 - 2B) = 4B = ${R0P1.toFixed(1)}\\ \\mathrm{cm^{-1}}$ (double the $2B$ line spacing).`
          ]
        };
      }
    },

    // ---------- inorg-01 ----------
    {
      id: "inorg-vsepr",
      label: "VSEPR steric number & 3D geometry",
      lesson: "inorg-01",
      make() {
        const cases = [
          { f: "\\mathrm{ClF_3}", V: 7, M: 3, q: 0, sn: 5, lp: 2, g: "T-shaped ($C_{2v}$)" },
          { f: "\\mathrm{SF_4}", V: 6, M: 4, q: 0, sn: 5, lp: 1, g: "see-saw ($C_{2v}$)" },
          { f: "\\mathrm{XeF_4}", V: 8, M: 4, q: 0, sn: 6, lp: 2, g: "square planar ($D_{4h}$)" },
          { f: "\\mathrm{BrF_5}", V: 7, M: 5, q: 0, sn: 6, lp: 1, g: "square pyramidal ($C_{4v}$)" },
          { f: "\\mathrm{I_3^-}", V: 7, M: 2, q: -1, sn: 5, lp: 3, g: "linear ($D_{\\infty h}$)" },
          { f: "\\mathrm{I_3^+}", V: 7, M: 2, q: +1, sn: 4, lp: 2, g: "bent ($C_{2v}$)" },
          { f: "\\mathrm{XeOF_4}", V: 8, M: 4, q: 0, sn: 6, lp: 1, g: "square pyramidal ($C_{4v}$, O axial)" },
          { f: "\\mathrm{XeO_2F_2}", V: 8, M: 2, q: 0, sn: 5, lp: 1, g: "see-saw ($C_{2v}$, F axial, O+lp equatorial)" },
          { f: "\\mathrm{XeF_5^-}", V: 8, M: 5, q: -1, sn: 7, lp: 2, g: "pentagonal planar ($D_{5h}$)" },
          { f: "\\mathrm{XeF_5^+}", V: 8, M: 5, q: +1, sn: 6, lp: 1, g: "square pyramidal ($C_{4v}$)" },
          { f: "\\mathrm{ICl_4^-}", V: 7, M: 4, q: -1, sn: 6, lp: 2, g: "square planar ($D_{4h}$)" },
          { f: "\\mathrm{SOF_4}", V: 6, M: 4, q: 0, sn: 5, lp: 0, g: "trigonal bipyramidal ($C_{2v}$, S=O equatorial)" }
        ];
        const c = pick(cases);
        const C = c.q > 0 ? c.q : 0, A = c.q < 0 ? -c.q : 0;
        const sigmaCount = c.sn - c.lp;
        return {
          q: `Determine the steric number, number of lone pairs on the central atom, molecular geometry, and point group of $${c.f}$.`,
          a: `SN $= ${c.sn}$, ${c.lp} lone pair(s), ${c.g}`,
          steps: [
            `Use $\\text{SN} = \\tfrac{1}{2}(V + M - C + A)$ (note divalent O counts $0$ in $M$): $\\tfrac{1}{2}(${c.V} + ${c.M} - ${C} + ${A}) = ${c.sn}$.`,
            `With ${sigmaCount} $\\sigma$-bonded ligands, lone pairs $= ${c.sn} - ${sigmaCount} = ${c.lp}$.`,
            `Minimising lone-pair/multiple-bond repulsions gives <b>${c.g}</b>.`
          ]
        };
      }
    },
    {
      id: "inorg-bents-angle",
      label: "Bent's rule, Drago's rule & bond angles",
      lesson: "inorg-01",
      make() {
        const cases = [
          {
            q: `Arrange $\\mathrm{NO_2^+}$, $\\mathrm{NO_2}$, and $\\mathrm{NO_2^-}$ in increasing order of O–N–O bond angle, and explain using VSEPR / electron repulsion.`,
            a: `$\\mathrm{NO_2^-} (115^\\circ) < \\mathrm{NO_2} (134^\\circ) < \\mathrm{NO_2^+} (180^\\circ)$`,
            steps: [
              `$\\mathrm{NO_2^+}$ has no lone or odd electron on N ($sp$ hybridised): linear, $180^\\circ$.`,
              `$\\mathrm{NO_2}$ has a single unpaired electron on N (less repulsive than a full lone pair): bent, $134^\\circ$.`,
              `$\\mathrm{NO_2^-}$ has a full lone pair on N (strongest repulsion): bent, $115^\\circ$.`
            ]
          },
          {
            q: `Compare the X–P–X bond angles in $\\mathrm{PF_3}$ ($97.8^\\circ$), $\\mathrm{PCl_3}$ ($100.3^\\circ$), and $\\mathrm{PBr_3}$ ($101.0^\\circ$), and explain the trend using Bent's rule.`,
            a: `$\\mathrm{PF_3} < \\mathrm{PCl_3} < \\mathrm{PBr_3}$`,
            steps: [
              `By Bent's rule, more electronegative substituents (F) attract atomic $p$-character into their P–X bonds.`,
              `Higher $p$-character in the P–F bonds leaves greater $s$-character in the P lone pair and narrows the F–P–F angle.`,
              `As halogen electronegativity decreases ($\\mathrm{F > Cl > Br}$), $s$-character in the P–X bonds increases, opening the bond angle.`
            ]
          },
          {
            q: `Predict which positions (axial or equatorial) the fluorine atoms occupy in $\\mathrm{PCl_3F_2}$ and $\\mathrm{PCl_4F}$, and compare the axial vs equatorial bond lengths in $\\mathrm{PF_5}$.`,
            a: `F occupies axial positions ($D_{3h}$ for $\\mathrm{PCl_3F_2}$); in $\\mathrm{PF_5}$, axial P–F ($1.58$ Å) $>$ equatorial P–F ($1.53$ Å).`,
            steps: [
              `In trigonal bipyramidal geometry, equatorial orbitals use $sp^2$ ($33\\%\\ s$) while axial orbitals use $pd$ ($0\\%\\ s$).`,
              `By Bent's rule, more electronegative substituents (F) prefer the orbitals with higher $p$-character (axial positions).`,
              `Because $pd$ axial bonds are weaker/longer than $sp^2$ equatorial bonds, $\\mathrm{PF_5}$ has longer axial bonds and $\\mathrm{PCl_3F_2}$ places both F's axially ($D_{3h}$, nonpolar).`
            ]
          },
          {
            q: `Compare the H–E–H bond angles in $\\mathrm{NH_3}$ ($107^\\circ$) vs $\\mathrm{PH_3}$ ($93.5^\\circ$) and $\\mathrm{AsH_3}$ ($91.8^\\circ$). Why does $\\mathrm{PH_3}$ lie near $90^\\circ$?`,
            a: `$\\mathrm{NH_3} \\gg \\mathrm{PH_3} > \\mathrm{AsH_3}$ (Drago's rule: essentially unhybridised $p$-orbitals on P/As)`,
            steps: [
              `By Drago's rule, third-row and heavier central atoms (P, As, Sb, S, Se) bonded to low-electronegativity H ($\\chi \\approx 2.1$) experience too large an $s$–$p$ promotion gap relative to M–H bond energy to hybridise effectively.`,
              `Thus P uses almost pure $p_x, p_y, p_z$ orbitals (near $90^\\circ$) for bonding while the lone pair stays in the spherical $3s$ orbital.`
            ]
          },
          {
            q: `Order $\\mathrm{OF_2}$, $\\mathrm{H_2O}$, and $\\mathrm{Cl_2O}$ by increasing X–O–X bond angle.`,
            a: `$\\mathrm{OF_2} (103^\\circ) < \\mathrm{H_2O} (104.5^\\circ) < \\mathrm{Cl_2O} (111^\\circ)$`,
            steps: [
              `F is more electronegative than O, drawing electron density away from O and concentrating $p$-character in O–F bonds (Bent's rule) $\\implies 103^\\circ$.`,
              `In $\\mathrm{Cl_2O}$, bulky Cl atoms suffer steric repulsion and have lower electronegativity than F, opening the angle to $\\approx 111^\\circ$ (exceeding $109.5^\\circ$).`
            ]
          }
        ];
        return pick(cases);
      }
    },
    {
      id: "inorg-pblock-struct",
      label: "Main-group bonding: pπ–dπ, 3c–2e & oxyacids",
      lesson: "inorg-01",
      make() {
        const cases = [
          {
            q: `Compare the geometries and C–N–C / Si–N–Si bond angles of $\\mathrm{N(CH_3)_3}$ and $\\mathrm{N(SiH_3)_3}$, and state why $\\mathrm{N(SiH_3)_3}$ is a much weaker Lewis base.`,
            a: `$\\mathrm{N(CH_3)_3}$ is pyramidal ($108^\\circ$, $sp^3$); $\\mathrm{N(SiH_3)_3}$ is trigonal planar ($120^\\circ$, $sp^2$) due to $\\mathrm{N}(2p) \\to \\mathrm{Si}(3d/\\sigma^*)$ backbonding.`,
            steps: [
              `In $\\mathrm{N(CH_3)_3}$, C has no low-lying vacant $\\pi$-acceptor orbitals; N remains $sp^3$ pyramidal with a localised lone pair.`,
              `In $\\mathrm{N(SiH_3)_3}$, N donates its lone pair into vacant $3d$ / $\\sigma^*_{\\text{Si–H}}$ acceptor orbitals on Si ($p\\pi$–$d\\pi$ / negative hyperconjugation), forcing trigonal planar $sp^2$ geometry ($D_{3h}$) and lowering basicity.`
            ]
          },
          {
            q: `Count the numbers of $2c$–$2e$ and $3c$–$2e$ bonds in $\\mathrm{B_2H_6}$, and state the hybridisation of B and the number of coplanar atoms.`,
            a: `Four $2c$–$2e$ terminal B–H bonds, two $3c$–$2e$ B–H–B bridging bonds; B is $sp^3$; $6$ atoms are coplanar (the two B and four terminal H atoms).`,
            steps: [
              `Total valence electrons $= 2(3) + 6(1) = 12\\ e^-$ (6 pairs).`,
              `Four pairs form 4 terminal $2c$–$2e$ B–H bonds in the molecular plane ($xy$).`,
              `Two pairs form 2 banana $3c$–$2e$ B–H–B bridges above and below the plane; each B is roughly tetrahedral ($sp^3$).`
            ]
          },
          {
            q: `Determine the basicity (number of ionisable $\\mathrm{H^+}$) and number of P–H bonds in $\\mathrm{H_3PO_2}$, $\\mathrm{H_3PO_3}$, and $\\mathrm{H_3PO_4}$.`,
            a: `$\\mathrm{H_3PO_2}$: monobasic ($2$ P–H); $\\mathrm{H_3PO_3}$: dibasic ($1$ P–H); $\\mathrm{H_3PO_4}$: tribasic ($0$ P–H)`,
            steps: [
              `Every phosphorus oxyacid contains at least one $\\mathrm{P=O}$ group and tetrahedral P.`,
              `$\\mathrm{H_3PO_2}$ (hypophosphorous): $1\\ \\mathrm{P=O}$, $1\\ \\mathrm{P–OH}$, $2\\ \\mathrm{P–H} \\implies$ monobasic, strong reducing agent.`,
              `$\\mathrm{H_3PO_3}$ (phosphorous): $1\\ \\mathrm{P=O}$, $2\\ \\mathrm{P–OH}$, $1\\ \\mathrm{P–H} \\implies$ dibasic.`,
              `$\\mathrm{H_3PO_4}$ (orthophosphoric): $1\\ \\mathrm{P=O}$, $3\\ \\mathrm{P–OH}$, $0\\ \\mathrm{P–H} \\implies$ tribasic.`
            ]
          },
          {
            q: `Give the number of P=O, P–O–P, and P–P bonds (and P oxidation states) in $\\mathrm{P_4O_{10}}$ and $\\mathrm{H_4P_2O_7}$ (pyrophosphoric acid).`,
            a: `$\\mathrm{P_4O_{10}}$: $4\\ \\mathrm{P=O}$, $6\\ \\mathrm{P–O–P}$, $0\\ \\mathrm{P–P}$ (P$+5$); $\\mathrm{H_4P_2O_7}$: $2\\ \\mathrm{P=O}$, $1\\ \\mathrm{P–O–P}$, $4\\ \\mathrm{P–OH}$ (P$+5$).`,
            steps: [
              `$\\mathrm{P_4O_{10}}$ starts from a $\\mathrm{P_4}$ tetrahedron ($6$ edges) with an O inserted into each of the $6$ P–P edges ($6$ P–O–P bridges) plus $4$ terminal P=O bonds.`,
              `Pyrophosphoric acid $\\mathrm{H_4P_2O_7}$ is two $\\mathrm{H_3PO_4}$ minus $\\mathrm{H_2O}$: $(\\mathrm{HO})_2\\mathrm{P(=O)–O–P(=O)(OH)}_2$.`
            ]
          }
        ];
        return pick(cases);
      }
    },

    // ---------- inorg-02 ----------
    {
      id: "inorg-wade",
      label: "Wade's & Mingos rules: boranes, carboranes & clusters",
      lesson: "inorg-02",
      make() {
        const cases = [
          { f: "[\\mathrm{B_6H_6}]^{2-}", kind: "borane", n: 6, tve: 26, rad: 12, skel: 14, sep: 7, cls: "closo (octahedron)" },
          { f: "\\mathrm{B_5H_9}", kind: "borane", n: 5, tve: 24, rad: 10, skel: 14, sep: 7, cls: "nido (square pyramid)" },
          { f: "\\mathrm{B_4H_{10}}", kind: "borane", n: 4, tve: 22, rad: 8, skel: 14, sep: 7, cls: "arachno (butterfly)" },
          { f: "\\mathrm{B_{10}H_{14}}", kind: "borane", n: 10, tve: 44, rad: 20, skel: 24, sep: 12, cls: "nido" },
          { f: "\\mathrm{C_2B_{10}H_{12}}", kind: "borane", n: 12, tve: 50, rad: 24, skel: 26, sep: 13, cls: "closo (icosahedron)" },
          { f: "\\mathrm{C_2B_4H_8}", kind: "borane", n: 6, tve: 28, rad: 12, skel: 16, sep: 8, cls: "nido (pentagonal pyramid)" },
          { f: "[\\mathrm{C_2B_9H_{11}}]^{2-}", kind: "borane", n: 11, tve: 48, rad: 22, skel: 26, sep: 13, cls: "nido (dicarbollide ligand)" },
          { f: "\\mathrm{Sn_5^{2-}}", kind: "zintl", n: 5, tve: 22, rad: 10, skel: 12, sep: 6, cls: "closo (trigonal bipyramid)" },
          { f: "\\mathrm{Pb_9^{4-}}", kind: "zintl", n: 9, tve: 40, rad: 18, skel: 22, sep: 11, cls: "nido (monocapped square antiprism)" },
          { f: "\\mathrm{Bi_5^{3+}}", kind: "zintl", n: 5, tve: 22, rad: 10, skel: 12, sep: 6, cls: "closo (trigonal bipyramid)" },
          { f: "\\mathrm{Os_5(CO)_{16}}", kind: "tm", n: 5, tve: 72, sep: 7, diff: 2, cls: "closo (trigonal bipyramid)" },
          { f: "\\mathrm{Fe_5C(CO)_{15}}", kind: "tm", n: 5, tve: 74, sep: 8, diff: 4, cls: "nido (square pyramid)" },
          { f: "[\\mathrm{Os_6(CO)_{18}}]^{2-}", kind: "tm", n: 6, tve: 86, sep: 8, diff: 2, cls: "closo (octahedron)" },
          { f: "\\mathrm{Os_6(CO)_{18}}", kind: "tm", n: 6, tve: 84, sep: 7, diff: 0, cls: "capped closo (bicapped tetrahedron)" },
          { f: "\\mathrm{Rh_6(CO)_{16}}", kind: "tm", n: 6, tve: 86, sep: 8, diff: 2, cls: "closo (octahedron)" },
          { f: "\\mathrm{Ru_6C(CO)_{17}}", kind: "tm", n: 6, tve: 86, sep: 8, diff: 2, cls: "closo (octahedron)" },
          { f: "[\\mathrm{Co_6C(CO)_{15}}]^{2-}", kind: "tm", n: 6, tve: 90, sep: 10, diff: 6, cls: "arachno (trigonal prism)" }
        ];
        const c = pick(cases);
        if (c.kind === "tm") {
          const pec = (c.tve - 12 * c.n) / 2;
          return {
            q: `Use Wade–Mingos polyhedral skeletal electron pair (PSEP) theory to find the total valence electron count (TVE), skeletal electron pairs (SEPs), and structural class of the metal cluster $${c.f}$.`,
            a: `TVE $= ${c.tve}$, SEPs $= ${pec}$, ${c.cls}`,
            steps: [
              `Count Total Valence Electrons (TVE; interstitial C contributes $4e^-$): TVE $= ${c.tve}$.`,
              `Subtract $12n = 12(${c.n}) = ${12 * c.n}$ for external M–L / nonbonding orbitals: skeletal $e^- = ${c.tve - 12 * c.n}$, so SEPs $= ${pec}$.`,
              `Compare with $14n = ${14 * c.n}$: TVE $= 14n + ${c.diff}$ (equivalently $\\text{SEPs} = n + ${pec - c.n}$) $\\implies$ <b>${c.cls}</b>.`
            ]
          };
        }
        return {
          q: `Classify the ${c.kind === "zintl" ? "Zintl ion" : "borane / carborane"} $${c.f}$ ($n = ${c.n}$ cluster vertices) using Wade's rules, giving the number of skeletal electron pairs (SEPs) and structural type.`,
          a: `SEPs $= ${c.sep}$ ($n + ${c.sep - c.n}$), ${c.cls}`,
          steps: [
            `Total valence electrons (B $=3$, C $=4$, H $=1$, Sn/Pb $=4$, Bi $=5$, plus charge): $${c.tve}\\ e^-$.`,
            `Subtract $2n = ${c.rad}\\ e^-$ for $n$ radial X–H bonds (or exo lone pairs in Zintl ions): skeletal $e^- = ${c.skel}$, so SEPs $= ${c.sep}$.`,
            `With $n = ${c.n}$ and $\\text{SEPs} = n + ${c.sep - c.n}$ ($n+1$ closo, $n+2$ nido, $n+3$ arachno), the cage is <b>${c.cls}</b>.`
          ]
        };
      }
    },
    {
      id: "inorg-styx",
      label: "Lipscomb styx topology of neutral boranes",
      lesson: "inorg-02",
      make() {
        const cases = [
          { f: "\\mathrm{B_2H_6}", p: 2, q: 4, s: 2, t: 0, y: 0, x: 2 },
          { f: "\\mathrm{B_4H_{10}}", p: 4, q: 6, s: 4, t: 0, y: 1, x: 2 },
          { f: "\\mathrm{B_5H_9}", p: 5, q: 4, s: 4, t: 1, y: 2, x: 0 },
          { f: "\\mathrm{B_5H_{11}}", p: 5, q: 6, s: 3, t: 2, y: 0, x: 3 },
          { f: "\\mathrm{B_6H_{10}}", p: 6, q: 4, s: 4, t: 2, y: 2, x: 0 },
          { f: "\\mathrm{B_{10}H_{14}}", p: 10, q: 4, s: 4, t: 6, y: 2, x: 0 }
        ];
        const c = pick(cases);
        return {
          q: `For the neutral borane $${c.f}$ (written as $\\mathrm{B}_p\\mathrm{H}_{p+q}$ with $s = ${c.s}$ bridging $3c$–$2e$ B–H–B bonds), use Lipscomb's topological balance equations ($s + t = p$, $s + x = q$, $t + y = p - q/2$) to determine its $styx$ number.`,
          a: `$styx = ${c.s}${c.t}${c.y}${c.x}$ ($s=${c.s},\\ t=${c.t},\\ y=${c.y},\\ x=${c.x}$)`,
          steps: [
            `Here $p = ${c.p}$ and $q = ${c.q}$, with $s = ${c.s}$.`,
            `$t = p - s = ${c.p} - ${c.s} = ${c.t}$ ($3c$–$2e$ B–B–B bonds).`,
            `$x = q - s = ${c.q} - ${c.s} = ${c.x}$ (extra terminal $\\mathrm{BH_2}$ H atoms).`,
            `$y = p - \\tfrac{q}{2} - t = ${c.p} - ${c.q / 2} - ${c.t} = ${c.y}$ ($2c$–$2e$ B–B bonds). So $styx = ${c.s}${c.t}${c.y}${c.x}$.`
          ]
        };
      }
    },
    {
      id: "inorg-silicates",
      label: "Silicates: shared oxygens & structure class",
      lesson: "inorg-02",
      make() {
        const cases = [
          { f: "\\mathrm{Mg_2SiO_4}\\text{ (forsterite)}", unit: "\\mathrm{SiO_4^{4-}}", shared: 0, cls: "orthosilicate (nesosilicate)" },
          { f: "\\mathrm{Sc_2Si_2O_7}\\text{ (thortveitite)}", unit: "\\mathrm{Si_2O_7^{6-}}", shared: 1, cls: "pyrosilicate (sorosilicate)" },
          { f: "\\mathrm{Be_3Al_2Si_6O_{18}}\\text{ (beryl)}", unit: "\\mathrm{Si_6O_{18}^{12-}}", shared: 2, cls: "cyclic silicate (6-membered ring)" },
          { f: "\\mathrm{CaMg(SiO_3)_2}\\text{ (diopside)}", unit: "(\\mathrm{SiO_3^{2-}})_n", shared: 2, cls: "single-chain silicate (pyroxene)" },
          { f: "\\mathrm{Ca_2Mg_5Si_8O_{22}(OH)_2}\\text{ (tremolite)}", unit: "(\\mathrm{Si_4O_{11}^{6-}})_n", shared: "2 and 3 (avg 2.5)", cls: "double-chain silicate (amphibole)" },
          { f: "\\mathrm{Mg_3Si_4O_{10}(OH)_2}\\text{ (talc)}", unit: "(\\mathrm{Si_2O_5^{2-}})_n", shared: 3, cls: "sheet silicate (phyllosilicate)" }
        ];
        const c = pick(cases);
        return {
          q: `Identify the silicate anion unit, the number of oxygen corners shared per $\\mathrm{SiO_4^{4-}}$ tetrahedron, and the structural class of ${c.f}.`,
          a: `Unit: $${c.unit}$, shared corners $= ${c.shared}$, ${c.cls}`,
          steps: [
            `Recall: $0$ shared $\\to \\mathrm{SiO_4^{4-}}$ (ortho); $1$ shared $\\to \\mathrm{Si_2O_7^{6-}}$ (pyro); $2$ shared $\\to (\\mathrm{SiO_3^{2-}})_n$ (cyclic / single chain); $2.5$ avg $\\to (\\mathrm{Si_4O_{11}^{6-}})_n$ (double chain); $3$ shared $\\to (\\mathrm{Si_2O_5^{2-}})_n$ (sheet); $4$ shared $\\to \\mathrm{SiO_2}$ (3D).`,
            `Matching the Si:O ratio in ${c.f} gives anion $${c.unit}$ (${c.shared} shared O per tetrahedron) $\\implies$ <b>${c.cls}</b>.`
          ]
        };
      }
    },

    // ---------- coord-01 ----------
    {
      id: "coord-cfse",
      label: "CFSE (octahedral + P & tetrahedral)",
      lesson: "coord-01",
      make() {
        const cases = [
          { geom: "octahedral", d: 3, spin: "high-spin", cfg: "t_{2g}^3 e_g^0", cfse: "-1.2\\Delta_o", P: 0 },
          { geom: "octahedral", d: 4, spin: "high-spin", cfg: "t_{2g}^3 e_g^1", cfse: "-0.6\\Delta_o", P: 0 },
          { geom: "octahedral", d: 4, spin: "low-spin",  cfg: "t_{2g}^4 e_g^0", cfse: "-1.6\\Delta_o + P", P: 1 },
          { geom: "octahedral", d: 5, spin: "high-spin", cfg: "t_{2g}^3 e_g^2", cfse: "0", P: 0 },
          { geom: "octahedral", d: 5, spin: "low-spin",  cfg: "t_{2g}^5 e_g^0", cfse: "-2.0\\Delta_o + 2P", P: 2 },
          { geom: "octahedral", d: 6, spin: "high-spin", cfg: "t_{2g}^4 e_g^2", cfse: "-0.4\\Delta_o", P: 0 },
          { geom: "octahedral", d: 6, spin: "low-spin",  cfg: "t_{2g}^6 e_g^0", cfse: "-2.4\\Delta_o + 2P", P: 2 },
          { geom: "octahedral", d: 7, spin: "high-spin", cfg: "t_{2g}^5 e_g^2", cfse: "-0.8\\Delta_o", P: 0 },
          { geom: "octahedral", d: 7, spin: "low-spin",  cfg: "t_{2g}^6 e_g^1", cfse: "-1.8\\Delta_o + P", P: 1 },
          { geom: "octahedral", d: 8, spin: "high-spin", cfg: "t_{2g}^6 e_g^2", cfse: "-1.2\\Delta_o", P: 0 },
          { geom: "tetrahedral", d: 2, spin: "high-spin", cfg: "e^2 t_2^0", cfse: "-1.2\\Delta_t\\ (-0.533\\Delta_o)", P: 0 },
          { geom: "tetrahedral", d: 4, spin: "high-spin", cfg: "e^2 t_2^2", cfse: "-0.4\\Delta_t\\ (-0.178\\Delta_o)", P: 0 },
          { geom: "tetrahedral", d: 7, spin: "high-spin", cfg: "e^4 t_2^3", cfse: "-1.2\\Delta_t\\ (-0.533\\Delta_o)", P: 0 },
          { geom: "tetrahedral", d: 8, spin: "high-spin", cfg: "e^4 t_2^4", cfse: "-0.8\\Delta_t\\ (-0.356\\Delta_o)", P: 0 }
        ];
        const c = pick(cases);
        return {
          q: `Calculate the Crystal Field Stabilization Energy (CFSE, including pairing energy $P$ for any extra forced electron pairs relative to the high-spin/free-ion state) for a ${c.spin} $d^{${c.d}}$ ${c.geom} complex.`,
          a: `$${c.cfse}$`,
          steps: c.geom === "octahedral" ? [
            `Octahedral configuration: $${c.cfg}$.`,
            `$\\text{CFSE} = n_{t_{2g}}(-0.4\\Delta_o) + n_{e_g}(+0.6\\Delta_o)${c.P ? ` + ${c.P}P` : ""}$.`,
            `With ${c.P} extra forced pair(s) vs the high-spin reference, $\\text{CFSE} = ${c.cfse}$.`
          ] : [
            `Tetrahedral configuration ($e$ at $-0.6\\Delta_t$, $t_2$ at $+0.4\\Delta_t$): $${c.cfg}$.`,
            `Using $\\Delta_t = \\tfrac{4}{9}\\Delta_o$, $\\text{CFSE} = ${c.cfse}$.`
          ]
        };
      }
    },
    {
      id: "coord-terms",
      label: "Ground-state term symbols ²ˢ⁺¹L_J & Oₕ term",
      lesson: "coord-01",
      make() {
        const cases = [
          { d: 1, S: "\\tfrac{1}{2}", L: 2, Ls: "D", J: "\\tfrac{3}{2}", term: "{}^2D_{3/2}", oh: "{}^2T_{2g}", mic: 10, whyJ: "less than half-filled ($d^1$), $J = |L - S| = |2 - \\tfrac{1}{2}| = \\tfrac{3}{2}$" },
          { d: 2, S: "1", L: 3, Ls: "F", J: "2", term: "{}^3F_2", oh: "{}^3T_{1g}", mic: 45, whyJ: "less than half-filled ($d^2$), $J = |L - S| = |3 - 1| = 2$" },
          { d: 3, S: "\\tfrac{3}{2}", L: 3, Ls: "F", J: "\\tfrac{3}{2}", term: "{}^4F_{3/2}", oh: "{}^4A_{2g}", mic: 120, whyJ: "less than half-filled ($d^3$), $J = |L - S| = |3 - \\tfrac{3}{2}| = \\tfrac{3}{2}$" },
          { d: 4, S: "2", L: 2, Ls: "D", J: "0", term: "{}^5D_0", oh: "{}^5E_g\\text{ (HS)}", mic: 210, whyJ: "less than half-filled ($d^4$), $J = |L - S| = |2 - 2| = 0$" },
          { d: 5, S: "\\tfrac{5}{2}", L: 0, Ls: "S", J: "\\tfrac{5}{2}", term: "{}^6S_{5/2}", oh: "{}^6A_{1g}\\text{ (HS)}", mic: 252, whyJ: "half-filled ($d^5$), $L=0$ so $J = S = \\tfrac{5}{2}$" },
          { d: 6, S: "2", L: 2, Ls: "D", J: "4", term: "{}^5D_4", oh: "{}^5T_{2g}\\text{ (HS)}", mic: 210, whyJ: "more than half-filled ($d^6$), $J = L + S = 2 + 2 = 4$" },
          { d: 7, S: "\\tfrac{3}{2}", L: 3, Ls: "F", J: "\\tfrac{9}{2}", term: "{}^4F_{9/2}", oh: "{}^4T_{1g}\\text{ (HS)}", mic: 120, whyJ: "more than half-filled ($d^7$), $J = L + S = 3 + \\tfrac{3}{2} = \\tfrac{9}{2}$" },
          { d: 8, S: "1", L: 3, Ls: "F", J: "4", term: "{}^3F_4", oh: "{}^3A_{2g}", mic: 45, whyJ: "more than half-filled ($d^8$), $J = L + S = 3 + 1 = 4$" },
          { d: 9, S: "\\tfrac{1}{2}", L: 2, Ls: "D", J: "\\tfrac{5}{2}", term: "{}^2D_{5/2}", oh: "{}^2E_g", mic: 10, whyJ: "more than half-filled ($d^9$), $J = L + S = 2 + \\tfrac{1}{2} = \\tfrac{5}{2}$" }
        ];
        const c = pick(cases);
        return {
          q: `For a free $d^{${c.d}}$ transition-metal ion, determine: (a) the total number of microstates, (b) the ground-state spectroscopic term symbol $^{2S+1}L_J$, and (c) the lowest-energy high-spin octahedral ligand-field term.`,
          a: `$${c.mic}$ microstates, $${c.term}$, octahedral ground term: $${c.oh}$`,
          steps: [
            `Microstates: $\\binom{10}{${c.d}} = \\dfrac{10!}{${c.d}!\\,${10 - c.d}!} = ${c.mic}$.`,
            `Hund's 1st & 2nd rules (filling $m_l = +2, +1, 0, -1, -2$): $S = ${c.S}$ and $L = ${c.L}$ ($${c.Ls}$ term).`,
            `Hund's 3rd rule: ${c.whyJ}, giving $${c.term}$.`,
            `In an octahedral field, the lowest high-spin state from this free-ion term is $${c.oh}$.`
          ]
        };
      }
    },
    {
      id: "coord-mag-jt",
      label: "Magnetic moment, orbital quenching & Jahn–Teller",
      lesson: "coord-01",
      make() {
        const cases = [
          { ex: "[\\mathrm{Ti(H_2O)_6}]^{3+}", d: 1, spin: "O_h", n: 1, term: "{}^2T_{2g}", orb: "Yes (unquenched $t_{2g}^1$)", jt: "Weak JT distortion ($t_{2g}$ asymmetric)" },
          { ex: "[\\mathrm{V(H_2O)_6}]^{3+}", d: 2, spin: "O_h", n: 2, term: "{}^3T_{1g}", orb: "Yes (unquenched $t_{2g}^2$)", jt: "Weak JT distortion ($t_{2g}$ asymmetric)" },
          { ex: "[\\mathrm{Cr(H_2O)_6}]^{3+}", d: 3, spin: "O_h", n: 3, term: "{}^4A_{2g}", orb: "No (quenched $A_{2g}$)", jt: "No JT distortion ($t_{2g}^3$)" },
          { ex: "[\\mathrm{Cr(H_2O)_6}]^{2+}", d: 4, spin: "HS\\ O_h", n: 4, term: "{}^5E_g", orb: "No (quenched $E_g$)", jt: "Strong JT distortion ($t_{2g}^3 e_g^1$)" },
          { ex: "[\\mathrm{Mn(H_2O)_6}]^{2+}", d: 5, spin: "HS\\ O_h", n: 5, term: "{}^6A_{1g}", orb: "No (quenched $A_{1g}$)", jt: "No JT distortion ($t_{2g}^3 e_g^2$)" },
          { ex: "[\\mathrm{Fe(H_2O)_6}]^{2+}", d: 6, spin: "HS\\ O_h", n: 4, term: "{}^5T_{2g}", orb: "Yes (unquenched $t_{2g}^4$)", jt: "Weak JT distortion ($t_{2g}^4 e_g^2$)" },
          { ex: "[\\mathrm{Fe(CN)_6}]^{4-}", d: 6, spin: "LS\\ O_h", n: 0, term: "{}^1A_{1g}", orb: "No (diamagnetic)", jt: "No JT distortion ($t_{2g}^6$)" },
          { ex: "[\\mathrm{Co(H_2O)_6}]^{2+}", d: 7, spin: "HS\\ O_h", n: 3, term: "{}^4T_{1g}", orb: "Yes (unquenched $t_{2g}^5$; $\\mu_{\\text{obs}} \\approx 4.8\\ \\mu_B$)", jt: "Weak JT distortion ($t_{2g}^5 e_g^2$)" },
          { ex: "[\\mathrm{Cu(H_2O)_6}]^{2+}", d: 9, spin: "O_h", n: 1, term: "{}^2E_g", orb: "No (quenched $E_g$)", jt: "Strong JT distortion ($t_{2g}^6 e_g^3$)" }
        ];
        const c = pick(cases);
        const mu = Math.sqrt(c.n * (c.n + 2));
        return {
          q: `For the octahedral complex $${c.ex}$ ($d^{${c.d}}$, $${c.spin}$), find: (a) the spin-only magnetic moment $\\mu_{\\mathrm{so}}$ in Bohr magnetons, (b) whether significant orbital angular momentum contributes to $\\mu_{\\mathrm{eff}}$, and (c) the strength of Jahn–Teller distortion.`,
          a: `$\\mu_{\\mathrm{so}} = ${mu.toFixed(2)}\\ \\mu_B$, Orbital contribution: ${c.orb}, ${c.jt}`,
          steps: [
            `Unpaired electrons $n = ${c.n}$, so $\\mu_{\\mathrm{so}} = \\sqrt{${c.n}(${c.n + 2})} = \\sqrt{${c.n * (c.n + 2)}} = ${mu.toFixed(2)}\\ \\mu_B$.`,
            `Ground term is $${c.term}$. Orbital angular momentum is unquenched only for $T_{1g}$ / $T_{2g}$ ground terms (asymmetric $t_{2g}$): ${c.orb}.`,
            `Jahn–Teller theorem: strong when $e_g$ is asymmetrically occupied, weak when $t_{2g}$ is asymmetric $\\implies$ <b>${c.jt}</b>.`
          ]
        };
      }
    },
    {
      id: "coord-orgel-mech",
      label: "d–d bands, trans-effect & electron transfer",
      lesson: "coord-01",
      make() {
        const cases = [
          {
            q: `Synthesise *cis*-$\\mathrm{[PtCl_2(NH_3)_2]}$ (cisplatin) vs *trans*-$\\mathrm{[PtCl_2(NH_3)_2]}$ starting from $\\mathrm{[PtCl_4]^{2-}}$ and $\\mathrm{[Pt(NH_3)_4]^{2+}}$, using the Chernyaev *trans*-effect series ($\\mathrm{Cl^- > NH_3}$).`,
            a: `$\\mathrm{[PtCl_4]^{2-} + 2\\,NH_3} \\to \\text{cis}$; $\\mathrm{[Pt(NH_3)_4]^{2+} + 2\\,Cl^-} \\to \\text{trans}$`,
            steps: [
              `First substitution on $\\mathrm{[PtCl_4]^{2-}}$ gives $\\mathrm{[PtCl_3(NH_3)]^-}$. Since $\\mathrm{Cl^-}$ has a stronger *trans* effect than $\\mathrm{NH_3}$, the second $\\mathrm{NH_3}$ enters *trans* to a $\\mathrm{Cl^-}$ (cis to the first $\\mathrm{NH_3}$) $\\implies$ *cis*-isomer.`,
              `Starting from $\\mathrm{[Pt(NH_3)_4]^{2-}}$? Careful: $\\mathrm{[Pt(NH_3)_4]^{2+}} \\xrightarrow{\\mathrm{Cl^-}} \\mathrm{[Pt(NH_3)_3Cl]^+}$; now the incoming second $\\mathrm{Cl^-}$ is directed *trans* to the first $\\mathrm{Cl^-}$ $\\implies$ *trans*-isomer.`
            ]
          },
          {
            q: `How many spin-allowed $d$–$d$ absorption bands are expected in the electronic spectrum of $\\mathrm{[Ni(H_2O)_6]^{2+}}$ ($d^8, O_h$), and what are their transitions from the $^3A_{2g}$ ground state?`,
            a: `3 spin-allowed bands: $^3A_{2g} \\to {}^3T_{2g}$ ($\\Delta_o$), $^3A_{2g} \\to {}^3T_{1g}(F)$, and $^3A_{2g} \\to {}^3T_{1g}(P)$`,
            steps: [
              `The free-ion ground term of $d^8$ is $^3F$, with higher triplet term $^3P$.`,
              `In an $O_h$ field, $^3F$ splits into $^3A_{2g} < {}^3T_{2g} < {}^3T_{1g}(F)$, and $^3P$ becomes $^3T_{1g}(P)$.`,
              `Transitions from $^3A_{2g}$ to the three excited triplet states give 3 spin-allowed bands; the lowest energy band directly equals $\\Delta_o$.`
            ]
          },
          {
            q: `Contrast the rate of reduction of $\\mathrm{[Co(NH_3)_5X]^{2+}}$ ($\\mathrm{X = F^-, Cl^-, Br^-, I^-}$) by $\\mathrm{[Cr(H_2O)_6]^{2+}}$ (Taube inner-sphere mechanism) vs $\\mathrm{[Eu(H_2O)_6]^{2+}}$ / $\\mathrm{[Fe(H_2O)_6]^{2+}}$, and explain why $\\mathrm{[Co(NH_3)_6]^{3+}}$ reacts $\\sim 10^{10}$ times slower with $\\mathrm{Cr^{2+}}$.`,
            a: `With $\\mathrm{Cr^{2+}}$: $\\mathrm{I^- > Br^- > Cl^- > F^-}$; with $\\mathrm{Eu^{2+}}$/$\\mathrm{Fe^{2+}}$: $\\mathrm{F^- > Cl^- > Br^- > I^-}$; $\\mathrm{[Co(NH_3)_6]^{3+}}$ lacks a bridging lone pair so must go outer-sphere.`,
            steps: [
              `For $\\mathrm{Cr^{2+}}$ (inner-sphere, soft/polarisable bridge mediates electron transfer): $\\mathrm{I^- > Br^- > Cl^- > F^-}$ ($3\\times 10^6$ down to $2.5\\times 10^5\\ \\mathrm{M^{-1}\\,s^{-1}}$).`,
              `For $\\mathrm{Eu^{2+}}$ or $\\mathrm{Fe^{2+}}$, thermodynamic stability of the $\\mathrm{M–X}$ bridge dominates and reverses the halide trend: $\\mathrm{F^- > Cl^- > Br^- > I^-}$.`,
              `$\\mathrm{[Co(NH_3)_6]^{3+}}$ has no lone pairs on $\\mathrm{NH_3}$ to bridge to $\\mathrm{Cr^{2+}}$, forcing a slow outer-sphere pathway ($8.9\\times 10^{-5}\\ \\mathrm{M^{-1}\\,s^{-1}}$).`
            ]
          },
          {
            q: `For an octahedral high-spin $d^5$ complex such as $\\mathrm{[Mn(H_2O)_6]^{2+}}$, explain why its aqueous solutions are almost colourless ($\\varepsilon \\approx 0.02\\ \\mathrm{L\\,mol^{-1}\\,cm^{-1}}$).`,
            a: `All $d$–$d$ transitions are BOTH spin-forbidden ($\\Delta S \\ne 0$) and Laporte-forbidden ($g \\to g$).`,
            steps: [
              `The $d^5$ high-spin configuration $t_{2g}^3 e_g^2$ has $^6A_{1g}$ as the unique sextet ($S = 5/2$) state.`,
              `Any $d$–$d$ excitation flips a spin ($S = 5/2 \\to 3/2$), violating $\\Delta S = 0$, AND occurs between centrosymmetric $g$ orbitals, violating $\\Delta l = \\pm 1$.`
            ]
          }
        ];
        return pick(cases);
      }
    },

    // ---------- coord-02 ----------
    {
      id: "coord-18e",
      label: "18-electron rule, oxidation state & M–M bonds",
      lesson: "coord-02",
      make() {
        const cases = [
          { f: "\\mathrm{Mn_2(CO)_{10}}", n: 2, ve: 34, b: 1, os: "0 ($d^7$)", note: "All CO terminal; $D_{4d}$ staggered." },
          { f: "\\mathrm{Fe_2(CO)_9}", n: 2, ve: 34, b: 1, os: "0 ($d^8$)", note: "Three $\\mu_2$-CO bridges + six terminal CO + 1 Fe–Fe bond." },
          { f: "\\mathrm{Co_2(CO)_8}", n: 2, ve: 34, b: 1, os: "0 ($d^9$)", note: "In solid state has two $\\mu_2$-CO + 1 Co–Co bond." },
          { f: "\\mathrm{Fe_3(CO)_{12}}", n: 3, ve: 48, b: 3, os: "0 ($d^8$)", note: "Triangle with 3 Fe–Fe bonds and two $\\mu_2$-CO." },
          { f: "\\mathrm{Co_4(CO)_{12}}", n: 4, ve: 60, b: 6, os: "0 ($d^9$)", note: "Tetrahedron of Co atoms with 6 Co–Co bonds." },
          { f: "[(\\eta^5\\text{-}\\mathrm{C_5H_5})\\mathrm{Fe(CO)_2}]_2", n: 2, ve: 34, b: 1, os: "+1 ($d^7$)", note: "Two $\\mathrm{Cp^-}$ ($6e^-$ each or $5e^-$ neutral) + 4 CO + 2 Fe: $2(8) + 2(5) + 4(2) = 34\\ e^-$." },
          { f: "[(\\eta^5\\text{-}\\mathrm{C_5H_5})\\mathrm{Mo(CO)_3}]_2", n: 2, ve: 34, b: 1, os: "+1 ($d^5$)", note: "$2(6) + 2(5) + 6(2) = 34\\ e^- \\implies 1$ Mo–Mo single bond." },
          { f: "[(\\eta^5\\text{-}\\mathrm{C_5H_5})\\mathrm{Cr(CO)_2}]_2", n: 2, ve: 30, b: 3, os: "+1 ($d^5$)", note: "$2(6) + 2(5) + 4(2) = 30\\ e^- \\implies \\frac{36 - 30}{2} = 3$ (Cr$\\equiv$Cr triple bond!)." },
          { f: "[(\\eta^5\\text{-}\\mathrm{C_5H_5})\\mathrm{Fe(CO)(\\mu\\text{-}CO)}]_2", n: 2, ve: 34, b: 1, os: "+1 ($d^7$)", note: "Bridging $\\mu_2$-CO still donates $2e^-$ total to the dimer." },
          { f: "\\mathrm{Ir_4(CO)_{12}}", n: 4, ve: 60, b: 6, os: "0 ($d^9$)", note: "All CO terminal; $T_d$ tetrahedron of Ir atoms." }
        ];
        const c = pick(cases);
        return {
          q: `Using the 18-electron rule, find the total valence electrons (TVE), the formal oxidation state of the metal, and the total number of M–M bonds in $${c.f}$.`,
          a: `TVE $= ${c.ve}$, metal ${c.os}, $${c.b}$ M–M bond(s)`,
          steps: [
            c.note,
            `Electrons needed for ${c.n} independent $18\\ e^-$ centers $= 18 \\times ${c.n} = ${18 * c.n}$.`,
            `Number of M–M bonds $= \\dfrac{${18 * c.n} - ${c.ve}}{2} = ${c.b}$. Formal oxidation state: ${c.os}.`
          ]
        };
      }
    },
    {
      id: "coord-vco-ir",
      label: "Metal carbonyl ν(CO) IR stretching trends",
      lesson: "coord-02",
      make() {
        const cases = [
          {
            q: `Order the isoelectronic hexacarbonyls $[\\mathrm{Ti(CO)_6}]^{2-}$, $[\\mathrm{V(CO)_6}]^-$, $\\mathrm{Cr(CO)_6}$, and $[\\mathrm{Mn(CO)_6}]^+$ in **increasing** order of $\\nu_{\\mathrm{CO}}$ IR stretching frequency.`,
            a: `$[\\mathrm{Ti(CO)_6}]^{2-} < [\\mathrm{V(CO)_6}]^- < \\mathrm{Cr(CO)_6} < [\\mathrm{Mn(CO)_6}]^+$`,
            steps: [
              `More negative charge on the metal raises its $d$-orbital energy and increases $\\pi$-backbonding ($M(d\\pi) \\to \\mathrm{CO}(\\pi^*)$).`,
              `Populating $\\pi^*_{\\mathrm{CO}}$ weakens the C–O bond and lowers $\\nu_{\\mathrm{CO}}$ ($1748 < 1859 < 2000 < 2098\\ \\mathrm{cm^{-1}}$).`
            ]
          },
          {
            q: `Arrange $\\mathrm{[Mo(CO)_3(PF_3)_3]}$, $\\mathrm{[Mo(CO)_3(PCl_3)_3]}$, $\\mathrm{[Mo(CO)_3(PPh_3)_3]}$, and $\\mathrm{[Mo(CO)_3(PMe_3)_3]}$ in **decreasing** order of $\\nu_{\\mathrm{CO}}$.`,
            a: `$\\mathrm{PF_3 > PCl_3 > PPh_3 > PMe_3}$ complex`,
            steps: [
              `Stronger $\\pi$-acceptor ligands ($\mathrm{PF_3 > PCl_3 > PPh_3 > PMe_3}$) compete with $\\mathrm{CO}$ for metal $d\\pi$ electron density.`,
              `Less backbonding to $\\mathrm{CO}(\\pi^*)$ keeps the C–O bond stronger and gives a higher $\\nu_{\\mathrm{CO}}$.`
            ]
          },
          {
            q: `How do the $\\nu_{\\mathrm{CO}}$ stretching wavenumbers compare for free $\\mathrm{CO}$, terminal $\\mathrm{M–CO}$, $\\mu_2$-bridging $\\mathrm{M_2(CO)}$, and $\\mu_3$-bridging $\\mathrm{M_3(CO)}$?`,
            a: `free $\\mathrm{CO}$ ($2143\\ \\mathrm{cm^{-1}}$) $>$ terminal ($2120\\text{–}1850$) $> \\mu_2$ ($1850\\text{–}1700$) $> \\mu_3$ ($1730\\text{–}1600\\ \\mathrm{cm^{-1}}$)`,
            steps: [
              `A bridging $\\mathrm{CO}$ accepts $\\pi$-backdonation into $\\pi^*$ from two ($\mu_2$) or three ($\mu_3$) metal centres simultaneously.`,
              `This progressively reduces the C–O bond order toward 2 and lowers $\\nu_{\\mathrm{CO}}$.`
            ]
          }
        ];
        return pick(cases);
      }
    },
    {
      id: "coord-om-rxn",
      label: "Organometallic reactions & catalytic cycles",
      lesson: "coord-02",
      make() {
        const cases = [
          {
            q: `Vaska's complex *trans*-$\\mathrm{[IrCl(CO)(PPh_3)_2]}$ reacts with $\\mathrm{H_2}$ to form $\\mathrm{[Ir(H)_2Cl(CO)(PPh_3)_2]}$. Identify the reaction type and state the changes in oxidation state ($\\Delta\\mathrm{OS}$), coordination number ($\\Delta\\mathrm{CN}$), and total valence electron count ($\\Delta\\mathrm{TVE}$).`,
            a: `Oxidative addition ($\\mathrm{Ir^I \\to Ir^{III}}$): $\\Delta\\mathrm{OS} = +2$, $\\Delta\\mathrm{CN} = +2$ ($4 \\to 6$), $\\Delta\\mathrm{TVE} = +2$ ($16 \\to 18\\ e^-$)`,
            steps: [
              `Start: $\\mathrm{Ir^I}$ ($d^8$), square planar $\\mathrm{CN}=4$, $16\\ e^-$.`,
              `Product: $\\mathrm{Ir^{III}}$ ($d^6$), octahedral $\\mathrm{CN}=6$, $18\\ e^-$ (cis-dihydride via concerted addition).`
            ]
          },
          {
            q: `In the migratory insertion $\\mathrm{[CH_3Mn(CO)_5] + CO \\to [(CH_3CO)Mn(CO)_5]}$, state what happens to the metal oxidation state, TVE (in the intermediate vs final product), and stereochemical site of migration using $^{13}\\mathrm{CO}$ labelling.`,
            a: `$\\Delta\\mathrm{OS} = 0$ ($\\mathrm{Mn^I}$ throughout); $18e^- \\to 16e^-\\text{ acyl} \\xrightarrow{\\text{CO}} 18e^-$; the $\\mathrm{CH_3}$ group migrates onto a *cis*-$\\mathrm{CO}$ (incoming $^{13}\\mathrm{CO}$ ends up *cis* to acyl).`,
            steps: [
              `Migratory insertion does not change metal oxidation state ($\\mathrm{Mn^I}$ stays $+1$, $d^6$).`,
              `First step gives a $16\\ e^-$ coordinatively unsaturated acyl intermediate, then external $^{13}\\mathrm{CO}$ traps the vacant site *cis* to the acetyl group (none of $^{13}\\mathrm{CO}$ is in the acyl C=O initially).`
            ]
          },
          {
            q: `Name the active catalytic species, rate-determining step, and main metal oxidation states in: (a) Wilkinson's hydrogenation, and (b) the Monsanto acetic acid process.`,
            a: `(a) $\\mathrm{RhCl(PPh_3)_2(solv)}$ ($\\mathrm{Rh^I/Rh^{III}}$, alkene insertion/H$_2$ OA); (b) $[\\mathrm{Rh(CO)_2I_2}]^-$ ($\\mathrm{Rh^I/Rh^{III}}$, OA of $\\mathrm{CH_3I}$ is RDS)`,
            steps: [
              `Wilkinson's precatalyst $\\mathrm{RhCl(PPh_3)_3}$ ($16e^-$) dissociates one $\\mathrm{PPh_3}$ to give active $14e^-$ $\\mathrm{RhCl(PPh_3)_2}$, cycles $\\mathrm{Rh^I}(16e^-) \\rightleftharpoons \\mathrm{Rh^{III}}(18e^-)$.`,
              `Monsanto process uses $[\\mathrm{Rh(CO)_2I_2}]^-$ ($16e^-$); the RDS is oxidative addition of $\\mathrm{CH_3I}$ ($S_N2$-like) to form $18e^-$ $[\\mathrm{CH_3Rh(CO)_2I_3}]^-$. (In BP's Cativa Ir-catalyst, reductive/migratory step is slower.)`
            ]
          },
          {
            q: `Why does $\\beta$-hydride elimination require a $16\\ e^-$ (or lower) complex with a vacant *cis* coordination site and syn-coplanar $\\mathrm{M–C–C–H}$ geometry? Give $\\Delta\\mathrm{OS}$, $\\Delta\\mathrm{CN}$, and $\\Delta\\mathrm{TVE}$.`,
            a: `Produces $\\mathrm{M(H)(\\eta^2\\text{-alkene})}$: $\\Delta\\mathrm{OS} = 0$, $\\Delta\\mathrm{CN} = +1$, $\\Delta\\mathrm{TVE} = +2$ ($16 \\to 18\\ e^-$).`,
            steps: [
              `Transfer of $\\beta$-H requires an empty metal orbital *cis* to the alkyl ligand and coplanar $\\mathrm{M–C_\\alpha–C_\\beta–H}$ ($0^\\circ$ dihedral).`,
              `Both alkyl ($X, 1e^-$) and hydride ($X, 1e^-$) are formally monoanionic, so metal oxidation state does not change ($\\Delta\\mathrm{OS}=0$), while Coordination Number increases by $1$ and TVE by $+2$.`
            ]
          }
        ];
        return pick(cases);
      }
    },

    // ---------- org-01 ----------
    {
      id: "org-huckel",
      label: "Aromaticity: Hückel, annulenes, Möbius & homoaromatic",
      lesson: "org-01",
      make() {
        const cases = [
          { f: "\\mathrm{C_5H_5^-}", smi: "[cH-]1cccc1", pi: 6, res: "aromatic", why: "Planar, cyclic, $6\\pi\\ e^-$ ($4n+2$, $n=1$)." },
          { f: "\\mathrm{C_5H_5^+}", smi: "[cH+]1cccc1", pi: 4, res: "antiaromatic", why: "Planar, cyclic, $4\\pi\\ e^-$ ($4n$, $n=1$)." },
          { f: "\\mathrm{C_7H_7^+}", smi: "[cH+]1cccccc1", pi: 6, res: "aromatic", why: "Tropylium cation: planar, cyclic, $6\\pi\\ e^-$ ($4n+2$, $n=1$)." },
          { f: "\\mathrm{C_3H_3^+}", smi: "C1=C[CH+]1", pi: 2, res: "aromatic", why: "Cyclopropenyl cation: planar, cyclic, $2\\pi\\ e^-$ ($4n+2$, $n=0$)." },
          { f: "\\mathrm{C_8H_8}", smi: "C1=CC=CC=CC=C1", pi: 8, res: "non-aromatic", why: "Neutral cyclooctatetraene adopts a non-planar tub conformation to avoid $8\\pi$ ($4n$) antiaromaticity." },
          { f: "\\mathrm{C_8H_8^{2-}}", smi: "[CH-]1C=CC=CC=C[CH-]1", pi: 10, res: "aromatic", why: "COT dianion flattens to a planar $10\\pi\\ e^-$ ($4n+2$, $n=2$) aromatic ring." },
          { f: "\\text{[10]annulene (all-cis/mono-trans)}", smi: "C/1=C\\C=C/C=C\\C=C\\C=C1", pi: 10, res: "non-aromatic", why: "Even with $10\\pi\\ e^-$, angle strain / internal H–H clash prevents planarity (unlike bridged $1,6$-methano[10]annulene, which is aromatic)." },
          { f: "\\text{1,6-methano[10]annulene}", smi: "C1=CC=CC2=CC=CC=C1C2", pi: 10, res: "aromatic", why: "The $-\\mathrm{CH_2}-$ bridge removes the transannular H–H clash and locks the $10\\pi$ perimeter nearly planar (diatropic ring current, bridgehead $\\mathrm{CH_2}$ at $\\delta -0.5$ ppm)." },
          { f: "\\text{[18]annulene}", smi: "C/1=C\\C=C\\C=C/C=C\\C=C\\C=C/C=C\\C=C\\C=C1", pi: 18, res: "aromatic", why: "Planar, strain-free $18\\pi\\ e^-$ ($4n+2$, $n=4$); exhibits diamagnetic ring current (outer H $\\delta\\ 9.3$, inner H $\\delta\\ -3.0$)." },
          { f: "\\text{azulene (C}_{10}\\text{H}_8\\text{)}", smi: "c1ccc2cccc2cc1", pi: 10, res: "aromatic (polar, $\\mu \\approx 1.0\\text{ D}$)", why: "Resonance pairs a $6\\pi$ cyclopentadienyl anion ($5$-ring, $-$ve) with a $6\\pi$ tropylium cation ($7$-ring, $+$ve)." },
          { f: "\\text{homotropylium cation (C}_8\\text{H}_9^+\\text{)}", smi: "C1[CH+]C=CC=CC=C1", pi: 6, res: "homoaromatic", why: "One $sp^3$ $\\mathrm{CH_2}$ interrupts the $\\sigma$-framework, but through-space $2p$ overlap closes a $6\\pi$ aromatic loop." },
          { f: "\\text{a twisted Möbius } 8\\pi\\text{ ring (1 phase inversion)}", pi: 8, res: "Möbius aromatic", why: "With an odd number of phase inversions (Möbius topology), $4n\\ \\pi\\ e^-$ systems ($n=2$) are aromatic!" }
        ];
        const c = pick(cases);
        return {
          q: `Classify ${c.smi ? `the species below (` : ""}$${c.f}$${c.smi ? `)` : ""}, which has $${c.pi}\\ \\pi\\ e^-$, as aromatic, antiaromatic, non-aromatic, homoaromatic, or Möbius aromatic, and justify briefly.${c.smi ? chemRow(chem(c.smi, "", 220, 140)) : ""}`,
          a: `${c.res}`,
          steps: [
            `Check planarity, cyclic conjugation, and topology (Hückel vs Möbius) with $${c.pi}\\ \\pi\\ e^-$.`,
            c.why,
            `Classification: <b>${c.res}</b>.`
          ]
        };
      }
    },
    {
      id: "org-hammett-ngp",
      label: "Hammett equation (ρσ) & NGP anchimeric assistance",
      lesson: "org-01",
      make() {
        if (Math.random() < 0.6) {
          const rho = pick([-4.5, -2.0, +1.0, +2.2]);
          const sub = pick([
            { x: "p\\text{-OCH}_3", sig: -0.27 },
            { x: "p\\text{-CH}_3", sig: -0.17 },
            { x: "p\\text{-Cl}", sig: +0.23 },
            { x: "p\\text{-NO}_2", sig: +0.78 }
          ]);
          const logRatio = rho * sub.sig;
          const ratio = Math.pow(10, logRatio);
          return {
            q: `A reaction series obeys the Hammett equation $\\log_{10}(k_X / k_H) = \\rho\\sigma$ with $\\rho = ${rho > 0 ? `+${rho}` : rho}$. For the substituent $X = ${sub.x}$ ($\\sigma = ${sub.sig > 0 ? `+${sub.sig}` : sub.sig}$), calculate $\\log_{10}(k_X / k_H)$ and the relative rate $k_X / k_H$, and state what the sign of $\\rho$ tells you about charge development in the transition state.`,
            a: `$\\log_{10}(k_X/k_H) = ${logRatio.toFixed(3)}$, $k_X/k_H = ${ratio >= 100 || ratio < 0.01 ? ratio.toExponential(2) : ratio.toFixed(2)}$`,
            steps: [
              `$\\log_{10}(k_X/k_H) = (${rho})(${sub.sig}) = ${logRatio.toFixed(3)} \\implies k_X/k_H = 10^{${logRatio.toFixed(3)}} \\approx ${ratio >= 100 || ratio < 0.01 ? ratio.toExponential(2) : ratio.toFixed(2)}$.`,
              rho < 0
                ? `Negative $\\rho$ means electron-donating groups accelerate the reaction $\\implies$ positive charge develops (or negative charge decreases) at the reaction centre in the rate-determining TS (e.g., $S_N1$ / carbocation formation).`
                : `Positive $\\rho$ means electron-withdrawing groups accelerate the reaction $\\implies$ negative charge develops (or positive charge decreases) at the reaction centre in the RDS (e.g., ester hydrolysis / deprotonation).`
            ]
          };
        }
        const ngp = pick([
          {
            q: `Why does *anti*-7-norbornenyl tosylate undergo acetolysis $\\sim 10^{11}$ times faster than 7-norbornyl tosylate, and with complete retention of configuration?${chemRow(chem("Cc1ccc(S(=O)(=O)O[C@@H]2[C@H]3C=C[C@@H]2CC3)cc1", "anti-7-norbornenyl OTs", 230, 140), chem("Cc1ccc(S(=O)(=O)OC2C3CCC2CC3)cc1", "7-norbornyl OTs", 230, 140))}`,
            a: `Neighboring group participation (anchimeric assistance) by the C2=C3 $\\pi$-bond via a symmetrical non-classical bishomocyclopropenyl cation.`,
            steps: [
              `The $\\pi$-bond backsides the departing *anti*-OTs via an internal $S_N2$-like step (first inversion), forming a bridged $2\\pi$ non-classical cation.`,
              `Solvent attacks from the face opposite the bridge (second inversion); two inversions = overall <b>retention</b>.`
            ]
          },
          {
            q: `Explain why *trans*-2-acetoxycyclohexyl tosylate reacts faster in acetolysis than the *cis* isomer, giving *trans*-diacetate with retention of configuration.${chemRow(chem("CC(=O)O[C@@H]1CCCC[C@H]1OS(=O)(=O)c1ccc(C)cc1", "trans-isomer", 230, 140), chem("CC(=O)O[C@@H]1CCCC[C@@H]1OS(=O)(=O)c1ccc(C)cc1", "cis-isomer", 230, 140))}`,
            a: `*trans*-Diaxial neighbouring group participation by the $\\beta$-OAc group forms a bridged cyclic acetoxonium ion (two inversions = retention).`,
            steps: [
              `Only in the *trans* isomer can the $\\beta$-OAc and leaving OTs attain an *anti*-periplanar ($180^\\circ$ diaxial) alignment for backside displacement.`,
              `Nucleophilic opening of the symmetrical acetoxonium intermediate by AcOH gives *trans* product (racemic if symmetrical, overall retention at C1).`
            ]
          }
        ]);
        return ngp;
      }
    },
    {
      id: "org-intermediates",
      label: "Carbenes, carbocations & rearrangements",
      lesson: "org-01",
      make() {
        const cases = [
          {
            q: `Compare singlet ($\\mathrm{:CH_2}$ or $\\mathrm{:CCl_2}$) and triplet ($\\mathrm{\\cdot\\dot{C}H_2}$) carbenes with respect to hybridisation, H–C–H bond angle, and stereospecificity in alkene cyclopropanation (Skell–Woodworth rule).`,
            a: `Singlet: $sp^2$ bent ($\\sim 102^\\circ$), concerted stereospecific *syn* addition; Triplet: $sp$ / wide ($\\sim 136^\\circ$), stepwise diradical non-stereospecific.`,
            steps: [
              `Singlet carbene has both non-bonding electrons paired in one $sp^2$ orbital and an empty $p$ orbital: concerted $[2+1]$ addition preserves alkene *cis/trans* stereochemistry.`,
              `Triplet carbene has two unpaired electrons ($136^\\circ$ for $:CH_2$); stepwise radical addition allows C–C bond rotation before spin inversion and ring closure, scrambling stereochemistry.`
            ]
          },
          {
            q: `Predict the major product and migrating group when the $(E)$-ketoxime below is treated with acid (Beckmann rearrangement).${chemRow(chem("COc1ccc(/C(=N/O)c2ccccc2)cc1", "(E)-4-methoxybenzophenone oxime", 240, 140))}`,
            a: `The *p*-methoxyphenyl group (positioned *anti* to $-\\mathrm{OH}$) migrates to N with retention to give *$N$-(*p*-methoxyphenyl)benzamide**.${rxn("COc1ccc(/C(=N/O)c2ccccc2)cc1", "H⁺, Δ", "COc1ccc(NC(=O)c2ccccc2)cc1", "oxime", "N-(p-methoxyphenyl)benzamide", false, 210, 125)}`,
            steps: [
              `Acid converts $-\\mathrm{OH}$ to $-\\mathrm{OH_2^+}$; concerted 1,2-shift occurs strictly *anti*-periplanar to the departing water molecule.`,
              `In this $(E)$-oxime, the *p*-methoxyphenyl ring is *anti* to $-\\mathrm{OH}$, so aryl migration + tautomerisation yields *$N$-(*p*-methoxyphenyl)benzamide* (not $N$-phenyl-4-methoxybenzamide).`
            ]
          },
          {
            q: `Predict the major lactone formed in the Baeyer–Villiger oxidation of 2-methylcyclohexanone with $m$CPBA, using the migratory aptitude series.${chemRow(chem("CC1CCCCC1=O", "2-methylcyclohexanone", 200, 125))}`,
            a: `Oxygen inserts between $\\mathrm{C=O}$ and the more substituted $2^\\circ$ carbon to give **7-methyl-2-oxepanone** ($3^\\circ > 2^\\circ > 1^\\circ > \\mathrm{CH_3}$).${rxn("CC1CCCCC1=O", "mCPBA", "CC1CCCCC(=O)O1", "2-methylcyclohexanone", "7-methyloxepan-2-one", false, 200, 125)}`,
            steps: [
              `Criegee intermediate breaks down via concerted migration to the electron-deficient $\\sigma^*_{\\text{O–O}}$ orbital.`,
              `The $2^\\circ$ $\\mathrm{-CH(CH_3)-}$ carbon better stabilises partial positive charge in the TS than the $1^\\circ$-like $-\\mathrm{CH_2}-$ side ($3^\\circ > 2^\\circ > 1^\\circ > \\mathrm{Me}$; $p$-MeO-Ar $>$ Ph $>$ $p$-NO$_2$-Ar), migrating with retention of configuration.`
            ]
          },
          {
            q: `State Bredt's rule and predict why bicyclo[2.2.1]hept-1-ene is unstable whereas 1-bromobicyclo[2.2.1]heptane (shown below) resists $S_N1$ solvolysis.${chemRow(chem("BrC12CCC(C1)CC2", "1-bromonorbornane", 190, 125))}`,
            a: `Bridgehead double bonds and planar $sp^2$ bridgehead carbocations are strongly destabilised by angle strain in small/medium bridged bicyclic systems.`,
            steps: [
              `Bredt's rule: a bridgehead alkene cannot exist stably unless the ring containing the trans-double bond has $\\ge 8$ carbons.`,
              `Similarly, a bridgehead carbocation cannot flatten to planar $sp^2$ geometry, causing $S_N1$ solvolysis of 1-bromonorbornane to be $\\sim 10^{13}$ slower than *tert*-butyl bromide.`
            ]
          }
        ];
        return pick(cases);
      }
    },

    // ---------- org-02 ----------
    {
      id: "org-stereo-ee",
      label: "Enantiomeric excess, optical purity & [α]",
      lesson: "org-02",
      make() {
        const amax = pick([40, 50, 60, 80, 100]);
        const ee = pick([20, 40, 50, 60, 75, 80]);
        const sgn = pick([1, -1]);
        const aobs = (sgn * amax * ee) / 100;
        const maj = (100 + ee) / 2, min = (100 - ee) / 2;
        return {
          q: `The pure $(R)$-enantiomer of a chiral compound has $[\\alpha]_D^{25} = +${amax}^\\circ$. A synthetic sample shows $[\\alpha]_D^{25} = ${aobs > 0 ? `+${aobs}` : aobs}^\\circ$. Calculate the enantiomeric excess ($\\mathrm{ee}$) and the percentage of $(R)$ and $(S)$ enantiomers in the mixture.`,
          a: `$\\mathrm{ee} = ${ee}\\%$; ${sgn > 0 ? `${maj}\\%\\ (R),\\ ${min}\\%\\ (S)` : `${min}\\%\\ (R),\\ ${maj}\\%\\ (S)`}`,
          steps: [
            `Optical purity $= \\mathrm{ee} = \\dfrac{|[\\alpha]_{\\text{obs}}|}{|[\\alpha]_{\\max}|} \\times 100\\% = \\dfrac{${Math.abs(aobs)}}{${amax}} \\times 100\\% = ${ee}\\%$.`,
            `Since $[\\alpha]_{\\text{obs}}$ is ${sgn > 0 ? "positive (same sign as $(R)$)" : "negative (opposite sign to $(R)$)"}, the major enantiomer is $(${sgn > 0 ? "R" : "S"})$.`,
            `Major $= \\dfrac{100 + ${ee}}{2} = ${maj}\\%$, Minor $= \\dfrac{100 - ${ee}}{2} = ${min}\\%$.`
          ]
        };
      }
    },
    {
      id: "org-stereo-axial",
      label: "Axial/planar chirality & topicity",
      lesson: "org-02",
      make() {
        const cases = [
          {
            q: `When is an allene $\\mathrm{R_1R_2C{=}C{=}CR_3R_4}$ chiral, and what is the axial configuration $(R_a)/(S_a)$ of the 4-chloro-2,3-pentadiene isomer drawn below?${chemRow(chem("CC=[C@]=C(C)Cl", "Determine (Rₐ) or (Sₐ)", 215, 120))}`,
            a: `Chiral whenever $R_1 \\ne R_2$ **AND** $R_3 \\ne R_4$ ($D_{2d} \\to C_2/C_1$). The structure shown is **$(R_a)$ / $(M)$** (CIP: front $\\mathrm{CH_3 > H}$, back $\\mathrm{Cl > CH_3}$).${chemRow(chem("CC=[C@]=C(C)Cl", "CIP helicity view", 215, 120, true))}`,
            steps: [
              `The two terminal planes in allene are orthogonal. Replacing with $R_1\\ne R_2$ and $R_3\\ne R_4$ destroys both $\\sigma_d$ planes and the $S_4$ axis.`,
              `CIP axial rule: front substituents outrank back ($1:\\mathrm{CH_3} > 2:\\mathrm{H}$; $3:\\mathrm{Cl} > 4:\\mathrm{CH_3}$). Viewing down the axis gives $1 \\to 2 \\to 3$ clockwise $\\implies (R_a)$ [CIP helical $M$].`
            ]
          },
          {
            q: `Determine the topicity relationship between the $\\mathrm{CH_2}$ protons in each of the three molecules shown below:${chemRow(chem("CCCl", "(a) chloroethane", 155, 105), chem("ClCCl", "(b) dichloromethane", 155, 105), chem("CC[C@@H](C)O", "(c) C3-CH₂ of (R)-2-butanol", 185, 105))}`,
            a: `(a) Enantiotopic; (b) Homotopic; (c) Diastereotopic (anisochronous in $^1$H NMR)`,
            steps: [
              `Use the $Q$-substitution test (replace each H in turn with Q) or molecular symmetry:`,
              `(a) $\\mathrm{CH_3CH_2Cl}$ has a $\\sigma$ plane reflecting the two H's (no $C_2$): substitution gives $(R)/(S)$ enantiomers $\\implies$ <b>enantiotopic</b>.`,
              `(b) $\\mathrm{CH_2Cl_2}$ has a $C_2$ axis interchanging the two H's $\\implies$ <b>homotopic</b>.`,
              `(c) Adjacent stereocentre at C2 in $(R)$-2-butanol means replacing each C3-H gives diastereomers $\\implies$ <b>diastereotopic</b> (different $\\delta$ even in an achiral solvent).`
            ]
          },
          {
            q: `State the stereochemical requirement for optical activity in *ortho*-substituted biphenyls (atropisomerism, left) and give the point group / chirality type of *trans*-cyclooctene (right).${chemRow(chem("O=C(O)c1cccc(-c2cccc(C(=O)O)c2[N+](=O)[O-])c1[N+](=O)[O-]", "substituted biphenyl", 215, 145), chem("C1/C=C/CCCCC1", "trans-cyclooctene", 175, 115))}`,
            a: `Biphenyls require $A \\ne B$ on one ring, $C \\ne D$ on the other, and bulky *ortho* groups to block C–C rotation ($\\Delta G^\\ddagger > 93\\ \\mathrm{kJ\\,mol^{-1}}$); *trans*-cyclooctene has $C_2$ symmetry (planar chirality).`,
            steps: [
              `Bulk at the *ortho* positions forces the two phenyl rings nearly perpendicular and prevents racemisation around the aryl–aryl single bond.`,
              `*trans*-Cyclooctene lacks $\\sigma$ and $i$ (point group $C_2$) and exists as resolvable $(pR)$ / $(pS)$ enantiomers.`
            ]
          }
        ];
        return pick(cases);
      }
    },
    {
      id: "org-conf-felkin",
      label: "Conformational ΔG° (A-values) & Felkin–Anh",
      lesson: "org-02",
      make() {
        if (Math.random() < 0.5) {
          const cases = [
            { sub: "CH_3", A: 7.3, name: "methylcyclohexane" },
            { sub: "C_2H_5", A: 7.5, name: "ethylcyclohexane" },
            { sub: "i\\text{-Pr}", A: 9.2, name: "isopropylcyclohexane" },
            { sub: "t\\text{-Bu}", A: 20.5, name: "*tert*-butylcyclohexane" },
            { sub: "Cl", A: 2.0, name: "chlorocyclohexane" }
          ];
          const c = pick(cases);
          const RT = 2.48; // kJ/mol at 298 K
          const K = Math.exp(c.A / RT);
          const pctEq = (100 * K) / (1 + K);
          return {
            q: `At $298\\ \\mathrm{K}$ ($RT = 2.48\\ \\mathrm{kJ\\,mol^{-1}}$), the conformational $A$-value ($-\\Delta G^\\circ_{\\mathrm{ax}\\to\\mathrm{eq}}$) of the $-\\mathrm{${c.sub}}$ group in ${c.name} is $${c.A}\\ \\mathrm{kJ\\,mol^{-1}}$. Calculate the equilibrium ratio $K = [\\mathrm{eq}]/[\\mathrm{ax}]$ and the percentage of equatorial conformer.`,
            a: `$K = ${K > 100 ? K.toExponential(2) : K.toFixed(1)}$, equatorial $= ${pctEq.toFixed(c.A > 15 ? 3 : 1)}\\%$`,
            steps: [
              `$\\Delta G^\\circ = -${c.A}\\ \\mathrm{kJ\\,mol^{-1}} = -RT\\ln K \\implies K = e^{${c.A}/2.48} = e^{${(c.A / RT).toFixed(3)}} = ${K > 100 ? K.toExponential(2) : K.toFixed(1)}$.`,
              `Fraction equatorial $= \\dfrac{K}{1 + K} = ${pctEq.toFixed(c.A > 15 ? 3 : 1)}\\%$.`
            ]
          };
        }
        return pick([
          {
            q: `Predict how the major diastereomer differs when the $\\alpha$-chiral ketone below ($\\mathrm{R^*–CH(OCH_3)–C(=O)CH_3}$) reacts with $\\mathrm{LiAlH_4}$ in non-chelating THF vs $\\mathrm{Zn(BH_4)_2}$ or $\\mathrm{TiCl_4}$–$\\mathrm{Me_2Zn}$:${chemRow(chem("CO[C@@H](C)C(C)=O", "(S)-3-methoxybutan-2-one", 205, 120))}`,
            a: `Non-chelating: Felkin–Anh (polar $\\sigma^*_{\\text{C–O}}$ perpendicular to $\\mathrm{C=O}$, Nu attacks opposite OMe); Chelating: Cram chelate (5-membered $\\mathrm{M}$ chelate locks $\\mathrm{C=O}$ and $\\mathrm{OMe}$ syn, giving the opposite diastereomer).`,
            steps: [
              `Felkin–Anh places the lowest-lying $\\sigma^*_{\\text{C–OMe}}$ orbital (most electronegative group) perpendicular to $\\mathrm{C=O}$ and attacks along the Bürgi–Dunitz $107^\\circ$ trajectory past the smallest group (H).`,
              `Chelating Lewis acids ($\\mathrm{Mg^{2+}, Zn^{2+}, Ti^{4+}}$) coordinate both carbonyl O and $\\alpha$-OMe in a rigid 5-membered ring; nucleophile attacks from the less hindered face opposite the remaining methyl group.`
            ]
          },
          {
            q: `Compare the 1,3- and 1,4-dimethylcyclohexane stereoisomers drawn below: in each pair, which isomer (*cis* vs *trans*) is thermodynamically more stable?${chemRow(chem("C[C@H]1CCC[C@@H](C)C1", "cis-1,3", 155, 110), chem("C[C@H]1CCC[C@H](C)C1", "trans-1,3", 155, 110), chem("C[C@H]1CC[C@@H](C)CC1", "cis-1,4", 155, 110), chem("C[C@H]1CC[C@H](C)CC1", "trans-1,4", 155, 110))}`,
            a: `1,3-dimethyl: **cis** ($e,e$) is more stable than *trans* ($e,a$); 1,4-dimethyl: **trans** ($e,e$) is more stable than *cis* ($e,a$).`,
            steps: [
              `Around a cyclohexane chair, axial/equatorial positions alternate (up-ax at C1, up-eq at C2, up-ax at C3, up-eq at C4).`,
              `Thus 1,2-trans ($e,e$), 1,3-cis ($e,e$), and 1,4-trans ($e,e$) allow both methyl substituents to occupy equatorial positions simultaneously.`
            ]
          }
        ]);
      }
    },
    {
      id: "org-csir-struct",
      label: "2D Structure Analysis: Oligo(benzyl) NMR symmetry & CIP (R/S)",
      lesson: "org-02",
      make() {
        const mode = pick(["oligomer", "cip"]);
        if (mode === "oligomer") {
          const chains = [
            {
              nm: "1,4-dibenzylbenzene (3-ring chain)",
              mf: "\\mathrm{C_{20}H_{18}}",
              dbe: 12,
              smi: "c1ccc(Cc2ccc(Cc3ccccc3)cc2)cc1",
              h1: 5,
              c13: 7,
              why: `By symmetry ($D_{2h}/C_{2v}$ in rapid rotation): the two $\\mathrm{CH_2}$ groups are equivalent ($1\\ ^1\\mathrm{H},\\ 1\\ ^{13}\\mathrm{C}$); the central *para*-$\\mathrm{C_6H_4}$ ring gives $1\\ ^1\\mathrm{H}$ singlet (all 4 H equivalent) and $2\\ ^{13}\\mathrm{C}$ signals (*ipso*, *CH*); the two equivalent terminal $\\mathrm{Ph}$ rings give $3\\ ^1\\mathrm{H}$ (*o,m,p*) and $4\\ ^{13}\\mathrm{C}$ signals (*ipso,o,m,p*).`
            },
            {
              nm: "4-ring *para*-oligo(benzyl) chain",
              mf: "\\mathrm{C_{27}H_{24}}",
              dbe: 16,
              smi: "c1ccc(Cc2ccc(Cc3ccc(Cc4ccccc4)cc3)cc2)cc1",
              h1: 7,
              c13: 10,
              why: `End-to-end $C_2/\\sigma$ symmetry relates left half to right half, but the central $\\mathrm{CH_2}$ differs from the two outer $\\mathrm{CH_2}$ linkers ($2\\ ^1\\mathrm{H},\\ 2\\ ^{13}\\mathrm{C}$). The two inner $-\\mathrm{C_6H_4}-$ rings are unsymmetrically *para*-substituted ($2\\ ^1\\mathrm{H}$ AA'BB' doublets, $4\\ ^{13}\\mathrm{C}$), and the terminal $\\mathrm{Ph}$ rings add $3\\ ^1\\mathrm{H}$ + $4\\ ^{13}\\mathrm{C}$.`
            },
            {
              nm: "5-ring *para*-oligo(benzyl) chain",
              mf: "\\mathrm{C_{34}H_{30}}",
              dbe: 20,
              smi: "c1ccc(Cc2ccc(Cc3ccc(Cc4ccc(Cc5ccccc5)cc4)cc3)cc2)cc1",
              h1: 8,
              c13: 12,
              why: `A mirror plane bisects the central 3rd ring: $\\mathrm{CH_2}$ gives $2$ sets (outer vs inner, $2\\ ^1\\mathrm{H},\\ 2\\ ^{13}\\mathrm{C}$); central symmetric ring gives $1\\ ^1\\mathrm{H}$ singlet + $2\\ ^{13}\\mathrm{C}$; rings 2 & 4 give $2\\ ^1\\mathrm{H}$ + $4\\ ^{13}\\mathrm{C}$; terminal $\\mathrm{Ph}$ rings 1 & 5 give $3\\ ^1\\mathrm{H}$ + $4\\ ^{13}\\mathrm{C}$.`
            }
          ];
          const ch = pick(chains);
          return {
            q: `For the oligomeric poly(benzyl) chain shown below ($${ch.mf}$), determine its Double Bond Equivalent (DBE) and the exact number of chemically distinct signals in its $^1\\mathrm{H}$ and $^{13}\\mathrm{C}$ NMR spectra (assuming rapid bond rotation):${chemRow(chem(ch.smi, ch.nm, 340, 170))}`,
            a: `$\\mathrm{DBE} = ${ch.dbe}$; **${ch.h1} $^1$H signals** and **${ch.c13} $^{13}$C signals**`,
            steps: [
              `Each benzene ring contributes $\\mathrm{DBE} = 4$ (and each saturated $-\\mathrm{CH_2}-$ contributes $0$): $\\mathrm{DBE} = ${ch.dbe}$.`,
              ch.why,
              `Total: <b>${ch.h1} $^1$H signals</b> and <b>${ch.c13} $^{13}$C signals</b>.`
            ]
          };
        }
        const stCases = [
          { smi: "O=C(O)[C@H](O)[C@H](O)C(=O)O", desc: "tartaric acid stereoisomer", ans: "$(2R,3S)$-tartaric acid (*meso*, achiral due to internal $\\sigma/i$)", why: "Assign CIP around C2 and C3: $-\\mathrm{OH} > -\\mathrm{COOH} > -\\mathrm{CH(OH)COOH} > -\\mathrm{H}$. One centre is $(R)$ and the other is $(S)$ $\\implies$ optically inactive *meso* form." },
          { smi: "O=C(O)[C@H](O)[C@@H](O)C(=O)O", desc: "tartaric acid stereoisomer", ans: "$(2R,3R)$-tartaric acid (chiral, optically active)", why: "Both stereocentres share the $(R)$ configuration ($C_2$ symmetry, no $\\sigma$ or $i$)." },
          { smi: "C[C@H]1C=C[C@H]1C", desc: "3,4-dimethylcyclobutene stereoisomer", ans: "$(3R,4S)$-3,4-dimethylcyclobutene (*cis* / *meso*)", why: "Both methyl groups are on the same face (wedge/wedge or hash/hash in the planar ring $\\implies$ internal mirror plane bisects C1=C2 and C3–C4)." },
          { smi: "C[C@H]1C=C[C@@H]1C", desc: "3,4-dimethylcyclobutene stereoisomer", ans: "$(3S,4S)$-3,4-dimethylcyclobutene (*trans*, chiral)", why: "Opposite faces gives $C_2$ symmetry with no mirror plane; both stereocentres have $(S)$ configuration." },
          { smi: "CO[C@@H](C)C(C)=O", desc: "3-methoxybutan-2-one enantiomer", ans: "$(3S)$-3-methoxybutan-2-one", why: "CIP priorities at C3: $-\\mathrm{OCH_3} (1) > -\\mathrm{C(=O)CH_3} (2) > -\\mathrm{CH_3} (3) > -\\mathrm{H} (4)$. With H pointing in back (or adjusting sign), $1 \\to 2 \\to 3$ gives $(S)$." }
        ];
        const st = pick(stCases);
        return {
          q: `Assign the complete CIP stereochemical descriptor $(R/S)$ and state whether the ${st.desc} below is chiral or *meso*:${chemRow(chem(st.smi, "Assign CIP (R/S)", 220, 130))}`,
          a: st.ans,
          steps: [
            st.why,
            `Verified stereostructure with CIP labels:${chemRow(chem(st.smi, "", 220, 130, true))}`
          ]
        };
      }
    },

    // ---------- ospec-01 ----------
    {
      id: "ospec-dbe",
      label: "Double Bond Equivalent (DBE)",
      lesson: "ospec-01",
      make() {
        const C = R(4, 10);
        const N = R(0, 2);
        const dbe = R(1, 5);
        const H = 2 * C + 2 + N - 2 * dbe;
        return {
          q: `Calculate the Double Bond Equivalent (DBE / IHD) for the molecular formula $\\mathrm{C_{${C}}H_{${H}}${N ? `N_{${N}}` : ""}O}$.`,
          a: `$${dbe}$`,
          steps: [
            `$\\text{DBE} = C - \\dfrac{H + X}{2} + \\dfrac{N}{2} + 1$.`,
            `$\\text{DBE} = ${C} - \\dfrac{${H}}{2} + \\dfrac{${N}}{2} + 1 = ${dbe}$.`
          ]
        };
      }
    },
    {
      id: "ospec-woodward-uv",
      label: "Woodward–Fieser UV-Vis λ_max (dienes & enones)",
      lesson: "ospec-01",
      make() {
        if (Math.random() < 0.6) {
          const mols = [
            {
              nm: "2,3-dimethyl-1,3-cyclohexadiene",
              smi: "CC1=C(C)C=CCC1",
              baseName: "homoannular conjugated diene",
              base: 253,
              terms: [
                { k: "2 ring residues ($2 \\times 5$)", v: 10 },
                { k: "2 methyl substituents ($2 \\times 5$)", v: 10 }
              ],
              tot: 273
            },
            {
              nm: "1,1'-bi(cyclohex-1-ene)",
              smi: "C1(=CCCCC1)C2=CCCCC2",
              baseName: "acyclic / heteroannular conjugated diene",
              base: 214,
              terms: [
                { k: "4 alkyl/ring-residue bonds on the diene ($4 \\times 5$)", v: 20 },
                { k: "0 exocyclic $\\mathrm{C=C}$ bonds", v: 0 }
              ],
              tot: 234
            },
            {
              nm: "3-methylcyclohex-2-en-1-one",
              smi: "CC1=CC(=O)CCC1",
              baseName: "6-membered cyclic enone",
              base: 215,
              terms: [{ k: "$1\\ \\beta$-alkyl substituent ($+12$)", v: 12 }],
              tot: 227
            },
            {
              nm: "2,3-dimethylcyclohex-2-en-1-one",
              smi: "CC1=C(C)C(=O)CCC1",
              baseName: "6-membered cyclic enone",
              base: 215,
              terms: [
                { k: "$1\\ \\alpha$-methyl ($+10$)", v: 10 },
                { k: "$1\\ \\beta$-methyl ($+12$)", v: 12 }
              ],
              tot: 237
            },
            {
              nm: "3-methylcyclopent-2-en-1-one",
              smi: "CC1=CC(=O)CC1",
              baseName: "5-membered cyclic enone (cyclopentenone)",
              base: 202,
              terms: [{ k: "$1\\ \\beta$-methyl ($+12$)", v: 12 }],
              tot: 214
            },
            {
              nm: "2,3-dimethylcyclopent-2-en-1-one",
              smi: "CC1=C(C)C(=O)CC1",
              baseName: "5-membered cyclic enone (cyclopentenone)",
              base: 202,
              terms: [
                { k: "$1\\ \\alpha$-methyl ($+10$)", v: 10 },
                { k: "$1\\ \\beta$-methyl ($+12$)", v: 12 }
              ],
              tot: 224
            }
          ];
          const m = pick(mols);
          return {
            q: `Using Woodward–Fieser rules, calculate the expected $\\lambda_{\\max}$ (in nm, in ethanol) for the conjugated system shown below:${chemRow(chem(m.smi, m.nm, 220, 130))}`,
            a: `$\\lambda_{\\max} = ${m.tot}\\ \\mathrm{nm}$`,
            steps: [
              `Chromophore base value (${m.baseName}): $${m.base}\\ \\mathrm{nm}$.`,
              `Increments: ${m.terms.map((t) => `${t.k} $= +${t.v}\\ \\mathrm{nm}$`).join("; ")}.`,
              `Sum $= ${m.base}${m.terms.map((t) => ` + ${t.v}`).join("")} = ${m.tot}\\ \\mathrm{nm}$.`
            ]
          };
        }
        if (Math.random() < 0.5) {
          const type = pick([
            { name: "heteroannular conjugated diene", base: 214 },
            { name: "homoannular conjugated diene", base: 253 }
          ]);
          const rres = R(2, 4), exo = R(0, 2), ext = R(0, 1);
          const tot = type.base + 5 * rres + 5 * exo + 30 * ext;
          return {
            q: `Using Woodward–Fieser rules, calculate $\\lambda_{\\max}$ (in nm) for a ${type.name} carrying ${rres} ring residue/alkyl substituents, ${exo} exocyclic double bond${exo === 1 ? "" : "s"}, and ${ext} additional conjugated double bond${ext === 1 ? "" : "s"}.`,
            a: `$\\lambda_{\\max} = ${tot}\\ \\mathrm{nm}$`,
            steps: [
              `Base value for ${type.name}: $${type.base}$ nm.`,
              `Alkyl/ring residues: $${rres} \\times 5 = ${5 * rres}$ nm; exocyclic C=C: $${exo} \\times 5 = ${5 * exo}$ nm; extended conjugation: $${ext} \\times 30 = ${30 * ext}$ nm.`,
              `Total $\\lambda_{\\max} = ${type.base} + ${5 * rres} + ${5 * exo} + ${30 * ext} = ${tot}$ nm.`
            ]
          };
        }
        const enone = pick([
          { name: "acyclic or 6-membered cyclic $\\alpha,\\beta$-unsaturated ketone", base: 215 },
          { name: "5-membered cyclic $\\alpha,\\beta$-unsaturated ketone (cyclopentenone)", base: 202 }
        ]);
        const alpha = R(0, 1), beta = R(1, 2), exo = R(0, 1), homo = R(0, 1);
        const tot = enone.base + 10 * alpha + 12 * beta + 5 * exo + 39 * homo;
        return {
          q: `Using Woodward–Fieser rules for enones (in ethanol), calculate $\\lambda_{\\max}$ for a ${enone.name} with ${alpha} $\\alpha$-alkyl substituent, ${beta} $\\beta$-alkyl substituent(s), ${exo} exocyclic double bond, and ${homo} homoannular diene component.`,
          a: `$\\lambda_{\\max} = ${tot}\\ \\mathrm{nm}$`,
          steps: [
            `Base value: $${enone.base}$ nm.`,
            `$\\alpha$-alkyl ($+10$ each): $${10 * alpha}$ nm; $\\beta$-alkyl ($+12$ each): $${12 * beta}$ nm; exocyclic C=C ($+5$): $${5 * exo}$ nm; homoannular diene ($+39$): $${39 * homo}$ nm.`,
            `Total $\\lambda_{\\max} = ${tot}$ nm.`
          ]
        };
      }
    },
    {
      id: "ospec-nmr-split",
      label: "NMR Hz/ppm conversion & heteronuclear multiplicity",
      lesson: "ospec-01",
      make() {
        const mode = pick(["het", "hz", "karplus"]);
        if (mode === "het") {
          const cases = [
            { sp: "$^{13}\\mathrm{C}$ signal of $\\mathrm{CDCl_3}$ ($^{13}\\mathrm{C}$ coupled to $1\\ ^2\\mathrm{H}$)", n: 1, I: 1, lines: 3, ratio: "$1 : 1 : 1$" },
            { sp: "$^{13}\\mathrm{C}$ signal of $\\mathrm{DMSO\\text{-}d_6}$ ($^{13}\\mathrm{C}$ coupled to $3\\ ^2\\mathrm{H}$)", n: 3, I: 1, lines: 7, ratio: "$1 : 3 : 6 : 7 : 6 : 3 : 1$" },
            { sp: "$^{1}\\mathrm{H}$ signal of $\\mathrm{BH_4^-}$ ($^{1}\\mathrm{H}$ coupled to $^{11}\\mathrm{B}$, $I = 3/2$)", n: 1, I: 1.5, lines: 4, ratio: "$1 : 1 : 1 : 1$" },
            { sp: "$^{1}\\mathrm{H}$ signal of $\\mathrm{NH_4^+}$ ($^{1}\\mathrm{H}$ coupled to $^{14}\\mathrm{N}$, $I = 1$)", n: 1, I: 1, lines: 3, ratio: "$1 : 1 : 1$" },
            { sp: "$^{31}\\mathrm{P}$ NMR of $\\mathrm{PF_6^-}$ ($^{31}\\mathrm{P}$ coupled to $6\\ ^{19}\\mathrm{F}$, $I = 1/2$)", n: 6, I: 0.5, lines: 7, ratio: "$1 : 6 : 15 : 20 : 15 : 6 : 1$" },
            { sp: "$^{1}\\mathrm{H}$ NMR of $\\mathrm{CH_2F_2}$ ($^1$H coupled to $2\\ ^{19}\\mathrm{F}$, $I = 1/2$)", n: 2, I: 0.5, lines: 3, ratio: "$1 : 2 : 1$" }
          ];
          const c = pick(cases);
          return {
            q: `Predict the multiplicity (number of lines) and relative peak intensity ratio for the ${c.sp}.`,
            a: `${c.lines} lines, ratio ${c.ratio}`,
            steps: [
              `Use $2nI + 1$ lines for coupling to $n$ equivalent nuclei of spin $I$: $2(${c.n})(${c.I}) + 1 = ${c.lines}$ lines.`,
              c.I === 0.5 ? `For $I = 1/2$, intensities follow Pascal's triangle $\\binom{${c.n}}{k}$: ${c.ratio}.` : `For $I \\ge 1$, intensities follow $(1 + x + \\dots + x^{2I})^n$ (single $I=1$ gives $1:1:1$; single $I=3/2$ gives $1:1:1:1$).`
            ]
          };
        }
        if (mode === "hz") {
          const MHz = pick([300, 400, 500]);
          const d = pick([1.2, 2.4, 3.6, 5.2, 7.2]);
          const J = pick([6, 7, 8, 12]);
          const center = Math.round(d * MHz);
          return {
            q: `On a $${MHz}\\ \\mathrm{MHz}$ $^1\\mathrm{H}$ NMR spectrometer, a proton resonates at $\\delta = ${d}\\ \\mathrm{ppm}$ and is split into a triplet with $J = ${J}\\ \\mathrm{Hz}$. Find the centre frequency in Hz downfield from TMS and the exact positions (in Hz) of the three lines.`,
            a: `Centre $= ${center}\\ \\mathrm{Hz}$; triplet lines at $${center - J},\\ ${center},\\ ${center + J}\\ \\mathrm{Hz}$`,
            steps: [
              `Shift in Hz $= \\delta\\,(\\mathrm{ppm}) \\times \\nu_0\\,(\\mathrm{MHz}) = ${d} \\times ${MHz} = ${center}\\ \\mathrm{Hz}$.`,
              `Coupling $J$ (in Hz) is field-independent: triplet peaks lie at $\\nu_c - J,\\ \\nu_c,\\ \\nu_c + J = ${center - J},\\ ${center},\\ ${center + J}\\ \\mathrm{Hz}$.`
            ]
          };
        }
        return {
          q: `Assign the typical $^1$H–$^1$H coupling constants $^3J$ (and $^2J$): (a) *trans*-alkene vs *cis*-alkene vs geminal $=\\mathrm{CH_2}$, and (b) cyclohexane axial–axial ($180^\\circ$) vs axial–equatorial ($60^\\circ$) protons (Karplus relation).`,
          a: `(a) *trans* $12\\text{–}18$ Hz $>$ *cis* $6\\text{–}12$ Hz $\\gg$ geminal $0\\text{–}3$ Hz; (b) $J_{aa} \\approx 8\\text{–}13$ Hz $> J_{ae} \\approx 2\\text{–}4$ Hz`,
          steps: [
            `Karplus equation: $^3J(\\phi) = A\\cos^2\\phi + B\\cos\\phi + C$ peaks at $\\phi = 180^\\circ$ (largest overlap) and $0^\\circ$, and dips near $90^\\circ$.`,
            `Hence *trans* ($180^\\circ$) > *cis* ($0^\\circ$) in alkenes, and diaxial ($180^\\circ$) > axial–equatorial ($60^\\circ$) in cyclohexanes.`
          ]
        };
      }
    },
    {
      id: "ospec-ir-ms",
      label: "IR ν(C=O) trends & Mass Spec isotopes / McLafferty",
      lesson: "ospec-01",
      make() {
        const mode = pick(["ms-iso", "ir-co", "mclafferty"]);
        if (mode === "ms-iso") {
          const cases = [
            { f: "1\\ \\mathrm{Cl}", ratio: "$3 : 1$ ($M : M+2$)", why: "$^{35}\\mathrm{Cl}:\\!{}^{37}\\mathrm{Cl} \\approx 3:1$." },
            { f: "2\\ \\mathrm{Cl}", ratio: "$9 : 6 : 1$ ($M : M+2 : M+4$)", why: "Expand $(3 + 1)^2 = 9 + 6 + 1$." },
            { f: "1\\ \\mathrm{Br}", ratio: "$1 : 1$ ($M : M+2$)", why: "$^{79}\\mathrm{Br}:\\!{}^{81}\\mathrm{Br} \\approx 1:1$." },
            { f: "2\\ \\mathrm{Br}", ratio: "$1 : 2 : 1$ ($M : M+2 : M+4$)", why: "Expand $(1 + 1)^2 = 1 + 2 + 1$." },
            { f: "1\\ \\mathrm{Cl} + 1\\ \\mathrm{Br}", ratio: "$3 : 4 : 1$ ($M : M+2 : M+4$)", why: "Expand $(3 + 1)(1 + 1) = 3 + 4 + 1$." }
          ];
          const c = pick(cases);
          return {
            q: `Predict the relative intensity ratio of the molecular ion isotope cluster ($M$, $M+2$, $M+4$, …) in the EI mass spectrum of a molecule containing $${c.f}$ atom(s).`,
            a: `${c.ratio}`,
            steps: [
              `Use the natural abundances $^{35}\\mathrm{Cl}:\\!{}^{37}\\mathrm{Cl} \\approx 3:1$ and $^{79}\\mathrm{Br}:\\!{}^{81}\\mathrm{Br} \\approx 1:1$.`,
              `${c.why} Thus the peak intensity ratio is ${c.ratio}.`
            ]
          };
        }
        if (mode === "ir-co") {
          return pick([
            {
              q: `Arrange the carbonyl stretching frequencies $\\tilde\\nu_{\\mathrm{C=O}}$ of the four acyl derivatives below in **decreasing** order:${chemRow(chem("CC(=O)Cl", "acetyl chloride", 150, 105), chem("CC(=O)OC", "methyl acetate", 150, 105), chem("CC(=O)C", "acetone", 145, 105), chem("CC(=O)N(C)C", "N,N-dimethylacetamide", 165, 105))}`,
              a: `acid chloride ($\\sim 1800$) $>$ ester ($\\sim 1735$) $>$ ketone ($\\sim 1715$) $>$ amide ($\\sim 1650\\ \\mathrm{cm^{-1}}$)`,
              steps: [
                `Strongly electronegative $-\\mathrm{I}$ Cl increases C=O $s$-character and double-bond strength ($1800\\ \\mathrm{cm^{-1}}$).`,
                `Resonance $+M$ donation ($\\mathrm{N}$ lone pair $\\gg \\mathrm{O}$ lone pair) lowers C=O bond order dramatically in amides ($\\sim 1650\\ \\mathrm{cm^{-1}}$).`
              ]
            },
            {
              q: `Order the four cyclic / conjugated ketones shown below by **decreasing** $\\tilde\\nu_{\\mathrm{C=O}}$:${chemRow(chem("O=C1CCC1", "cyclobutanone", 145, 105), chem("O=C1CCCC1", "cyclopentanone", 145, 105), chem("O=C1CCCCC1", "cyclohexanone", 145, 105), chem("O=C1C=CCCC1", "cyclohex-2-enone", 145, 105))}`,
              a: `cyclobutanone ($\\sim 1780$) $>$ cyclopentanone ($\\sim 1745$) $>$ cyclohexanone ($\\sim 1715$) $>$ cyclohexenone ($\\sim 1680\\ \\mathrm{cm^{-1}}$)`,
              steps: [
                `Decreasing ring size narrows the internal C–C(=O)–C angle, forcing more $p$-character into ring C–C bonds and more $s$-character into the exocyclic C=O bond (raising $\\tilde\\nu_{\\mathrm{C=O}}$).`,
                `Conjugation with a C=C double bond delocalises $\\pi$ electrons and lowers C=O bond order ($\\sim 1680\\ \\mathrm{cm^{-1}}$).`
              ]
            }
          ]);
        }
        const ket = pick([
          { nm: "2-pentanone (MW $= 86$)", smi: "CCCC(C)=O", enol: "C=C(O)C", base: 58, alk: "ethene ($m/z\\ 28$)" },
          { nm: "2-hexanone (MW $= 100$)", smi: "CCCCC(C)=O", enol: "C=C(O)C", base: 58, alk: "propene ($m/z\\ 42$)" },
          { nm: "3-methyl-2-pentanone (MW $= 100$)", smi: "CCC(C)C(C)=O", enol: "CC=C(O)C", base: 72, alk: "ethene ($m/z\\ 28$)" },
          { nm: "butyrophenone (MW $= 148$)", smi: "CCCC(=O)c1ccccc1", enol: "C=C(O)c1ccccc1", base: 120, alk: "ethene ($m/z\\ 28$)" }
        ]);
        return {
          q: `Predict the $m/z$ of the McLafferty rearrangement radical-cation fragment ion and the neutral alkene lost in the EI mass spectrum of ${ket.nm}:${chemRow(chem(ket.smi, ket.nm, 230, 120))}`,
          a: `McLafferty ion at $m/z\\ ${ket.base}$ (even mass!), neutral lost: ${ket.alk}${rxn(ket.smi, "EI McLafferty", ket.enol, "ketone", `enol radical cation (m/z ${ket.base}) + alkene`, false, 195, 115)}`,
          steps: [
            `A $\\gamma$-H transfers to the carbonyl oxygen through a 6-membered cyclic TS, followed by $\\alpha$–$\\beta$ C–C cleavage.`,
            `Neutral ${ket.alk} is eliminated, leaving the enol radical cation at $m/z = ${ket.base}$ (which is even because the molecular ion lost a neutral molecule rather than a radical).`
          ]
        };
      }
    },

    // ---------- ospec-02 ----------
    {
      id: "ospec-wh",
      label: "Woodward–Hoffmann electrocyclic stereochemistry",
      lesson: "ospec-02",
      make() {
        const cases = [
          { sub: "$(2E,4Z)$-2,4-hexadiene", subSmi: "C/C=C/C=C\\C", pi: 4, cond: "\\Delta\\text{ (thermal)}", mode: "conrotatory", prod: "*cis*-3,4-dimethylcyclobutene", prodSmi: "C[C@H]1C=C[C@H]1C" },
          { sub: "$(2E,4Z)$-2,4-hexadiene", subSmi: "C/C=C/C=C\\C", pi: 4, cond: "h\\nu\\text{ (photochemical)}", mode: "disrotatory", prod: "*trans*-3,4-dimethylcyclobutene", prodSmi: "C[C@H]1C=C[C@@H]1C" },
          { sub: "$(2E,4E)$-2,4-hexadiene", subSmi: "C/C=C/C=C/C", pi: 4, cond: "\\Delta\\text{ (thermal)}", mode: "conrotatory", prod: "*trans*-3,4-dimethylcyclobutene", prodSmi: "C[C@H]1C=C[C@@H]1C" },
          { sub: "$(2E,4E)$-2,4-hexadiene", subSmi: "C/C=C/C=C/C", pi: 4, cond: "h\\nu\\text{ (photochemical)}", mode: "disrotatory", prod: "*cis*-3,4-dimethylcyclobutene", prodSmi: "C[C@H]1C=C[C@H]1C" },
          { sub: "$(2E,4Z,6E)$-2,4,6-octatriene", subSmi: "C/C=C/C=C\\C=C\\C", pi: 6, cond: "\\Delta\\text{ (thermal)}", mode: "disrotatory", prod: "*cis*-5,6-dimethyl-1,3-cyclohexadiene", prodSmi: "C[C@H]1C=CC=C[C@H]1C" },
          { sub: "$(2E,4Z,6E)$-2,4,6-octatriene", subSmi: "C/C=C/C=C\\C=C\\C", pi: 6, cond: "h\\nu\\text{ (photochemical)}", mode: "conrotatory", prod: "*trans*-5,6-dimethyl-1,3-cyclohexadiene", prodSmi: "C[C@H]1C=CC=C[C@@H]1C" },
          { sub: "$(2E,4Z,6Z)$-2,4,6-octatriene", subSmi: "C/C=C/C=C\\C=C/C", pi: 6, cond: "\\Delta\\text{ (thermal)}", mode: "disrotatory", prod: "*trans*-5,6-dimethyl-1,3-cyclohexadiene", prodSmi: "C[C@H]1C=CC=C[C@@H]1C" },
          { sub: "$(2E,4Z,6Z)$-2,4,6-octatriene", subSmi: "C/C=C/C=C\\C=C/C", pi: 6, cond: "h\\nu\\text{ (photochemical)}", mode: "conrotatory", prod: "*cis*-5,6-dimethyl-1,3-cyclohexadiene", prodSmi: "C[C@H]1C=CC=C[C@H]1C" }
        ];
        const c = pick(cases);
        return {
          q: `Predict the allowed orbital rotation mode and exact stereochemistry (*cis* vs *trans*) of the electrocyclic ring-closure product of ${c.sub} under $${c.cond}$ conditions:${chemRow(chem(c.subSmi, c.sub, 235, 120))}`,
          a: `${c.mode} $\\implies$ ${c.prod}${rxn(c.subSmi, c.pi === 4 ? (c.mode === "conrotatory" ? "Δ (conrotatory)" : "hν (disrotatory)") : (c.mode === "disrotatory" ? "Δ (disrotatory)" : "hν (conrotatory)"), c.prodSmi, c.sub, c.prod, true, 195, 115)}`,
          steps: [
            `Count $\\pi$-electrons: $${c.pi}\\pi\\ e^-$ ($${c.pi === 4 ? "4n" : "4n+2"}$). Under $${c.cond}$, Woodward–Hoffmann gives <b>${c.mode}</b> closure.`,
            `Track the two terminal methyl groups (out-out in $(E,E)$ or $(E,Z,E)$; out-in in $(E,Z)$ or $(E,Z,Z)$): ${c.mode} rotation places them <b>${c.prod}</b>.`
          ]
        };
      }
    },
    {
      id: "ospec-cycloadd-sigma",
      label: "Cycloadditions & sigmatropic shifts (W–H)",
      lesson: "ospec-02",
      make() {
        const cases = [
          {
            q: `Using Woodward–Hoffmann rules, state the allowed antarafacial/suprafacial modes for: (a) thermal $[4+2]$ Diels–Alder, (b) $[2+2]$ alkene dimerisation, and (c) thermal $[2+2]$ ketene + alkene cycloaddition.`,
            a: `(a) $[\\pi4_s + \\pi2_s]$ thermal; (b) $[\\pi2_s + \\pi2_s]$ photochemical; (c) $[\\pi2_s + \\pi2_a]$ thermal (orthogonal $\\pi$-orbitals of ketene)`,
            steps: [
              `Total electrons $m + n = 4q + 2$: thermally allowed as supra–supra ($s+s$) or antara–antara ($a+a$).`,
              `Total electrons $m + n = 4q$: photochemically allowed as $s+s$, or thermally as $s+a$ (possible for sterically unhindered, orthogonal ketenes).`
            ]
          },
          {
            q: `Predict the suprafacial/antarafacial stereochemical feasibility of a $[1,3]$-H shift vs $[1,5]$-H shift vs $[1,7]$-H shift under thermal ($\\Delta$) conditions.`,
            a: `$[1,3]$-H: antara (impossible $\\to$ $h\\nu$ supra only); $[1,5]$-H: supra (facile thermally); $[1,7]$-H: antara (allowed thermally in flexible trienes)`,
            steps: [
              `$[1,j]$-H shifts involve $j+1$ electrons ($1$ from C–H $\\sigma$ + $\\pi$-system): $[1,3]$ has $4e^-$, $[1,5]$ has $6e^-$, $[1,7]$ has $8e^-$.`,
              `Thermal $4n$ requires antarafacial H transfer (impossible for $[1,3]$ in small chains, feasible for flexible $[1,7]$); thermal $4n+2$ ($[1,5]$) is suprafacial and facile.`
            ]
          },
          {
            q: `If a $[1,3]$-alkyl (carbon) sigmatropic shift occurs thermally in a constrained ring (necessarily suprafacial), what happens to the stereochemistry of the migrating chiral carbon?`,
            a: `Complete **inversion** of configuration at the migrating carbon (Woodward–Hoffmann / Berson $[\\sigma2_a + \\pi2_s]$ or $[\\sigma2_s + \\pi2_a]$).`,
            steps: [
              `A $4e^-$ thermal shift needs one antarafacial component. Since the $\\pi$-framework must react suprafacially in a small ring, the migrating C uses both opposite lobes of its $p$-orbital (antarafacial on C = inversion!).`
            ]
          },
          {
            q: `Predict the stereochemistry of the $[3,3]$-sigmatropic Cope rearrangement of *meso*-3,4-dimethyl-1,5-hexadiene upon heating:${chemRow(chem("C=C[C@@H](C)[C@@H](C)C=C", "meso-3,4-dimethyl-1,5-hexadiene", 230, 120))}`,
            a: `Proceeds through a chair-like $6\\ e^-$ aromatic TS ($[\\pi2_s + \\sigma2_s + \\pi2_s]$) to give exclusively **$(2E,6Z)$-2,6-octadiene**.${rxn("C=C[C@@H](C)[C@@H](C)C=C", "Δ [3,3]-Cope", "C/C=C/CC/C=C\\C", "meso-diene", "(2E,6Z)-2,6-octadiene", true, 200, 115)}`,
            steps: [
              `Chair TS places one methyl equatorial and one axial (for *meso*), directly yielding the $(E,Z)$-diene rather than $(E,E)$ (which comes from the *racemic* $d,l$ isomer).`
            ]
          },
          {
            q: `Predict the product and mechanism when allyl phenyl ether is heated at $\\sim 200^\\circ\\mathrm{C}$ (aromatic Claisen rearrangement):${chemRow(chem("C=CCOc1ccccc1", "allyl phenyl ether", 215, 120))}`,
            a: `Concerted $[3,3]$-sigmatropic shift followed by tautomerisation restores aromaticity to give **2-allylphenol** (with allyl terminus inversion).${rxn("C=CCOc1ccccc1", "Δ [3,3] → taut.", "C=CCc1ccccc1O", "allyl phenyl ether", "2-allylphenol", false, 195, 115)}`,
            steps: [
              `A concerted $[3,3]$-sigmatropic shift forms a cyclohexadienone intermediate (bonding the terminal $\\gamma$-carbon of the allyl chain to the *ortho* ring carbon).`,
              `Rapid keto–enol tautomerisation restores benzene aromaticity, affording 2-allylphenol.`
            ]
          }
        ];
        return pick(cases);
      }
    },
    {
      id: "ospec-photochem",
      label: "Photochemistry: Norrish, Paternò–Büchi & DPM",
      lesson: "ospec-02",
      make() {
        const cases = [
          {
            q: `Compare Norrish Type I and Norrish Type II photochemical reactions of ketones: structural requirement, key intermediate, and products.`,
            a: `Type I: $\\alpha$-cleavage to acyl–alkyl radical pair (CO loss / decarbonylation); Type II: requires a $\\gamma$-H $\\to$ 1,4-biradical $\\to$ alkene + enol/methyl ketone (or Yang cyclobutanol).`,
            steps: [
              `Norrish Type I breaks the weaker $\\alpha$ C–C bond from $n \\to \\pi^*$ excited state (faster when forming stable $3^\\circ$/benzyl radicals).`,
              `Norrish Type II is intramolecular 6-membered $\\gamma$-H abstraction giving a 1,4-biradical that undergoes either $\\beta$-scission (alkene + ketone) or ring closure (cyclobutanol).`
            ]
          },
          {
            q: `Predict the regioselectivity of the Paternò–Büchi ($[2+2]$ photocycloaddition) reaction between benzophenone and isobutene under $h\\nu$:${chemRow(chem("O=C(c1ccccc1)c1ccccc1", "benzophenone", 195, 115), chem("CC(C)=C", "isobutene", 145, 105))}`,
            a: `**3,3-dimethyl-2,2-diphenyloxetane** (formed via the more stable $3^\\circ$–benzylic 1,4-biradical intermediate).${chemRow(chem("CC1(C)COC1(c1ccccc1)c1ccccc1", "3,3-dimethyl-2,2-diphenyloxetane", 220, 125))}`,
            steps: [
              `Triplet $n \\to \\pi^*$ carbonyl oxygen (electrophilic half-filled $n$-orbital) attacks the less substituted C of the alkene to generate the more stable $3^\\circ$ carbon radical.`,
              `Intersystem crossing and C–C bond closure yield the oxetane.`
            ]
          },
          {
            q: `What substrate motif undergoes the di-$\\pi$-methane (Zimmerman) rearrangement (e.g. barrelene shown below), what is the product skeleton, and which excited state ($S_1$ vs $T_1$) is active for acyclic vs cyclic dienes?${chemRow(chem("C1=CC2C=CC1C=C2", "barrelene", 190, 120))}`,
            a: `1,4-diene $\\xrightarrow{h\\nu}$ vinylcyclopropane (barrelene $\\to$ **semibullvalene**); acyclic 1,4-dienes react via $S_1$ (triplet undergoes cis–trans free-rotor relaxation), while rigid cyclic 1,4-dienes react via $T_1$ (triplet sensitiser).${rxn("C1=CC2C=CC1C=C2", "hν, sens. (T₁)", "C1=CC2C3C2C=CC13", "barrelene", "semibullvalene", false, 185, 115)}`,
            steps: [
              `Two $\\pi$-systems separated by one $sp^3$ carbon undergo C2–C4 bridging to a 1,4-biradical, followed by fragmentation of one cyclopropane bond to a 1,3-biradical and closure to a vinylcyclopropane.`
            ]
          },
          {
            q: `Identify the reaction and major product when an alkyl nitrite containing a $\\delta$-C–H bond (e.g. butyl nitrite below) is irradiated ($h\\nu$, Barton reaction):${chemRow(chem("CCCCON=O", "butyl nitrite", 195, 110))}`,
            a: `Homolytic O–N cleavage + 6-membered $\\delta$-H abstraction yields a $\\delta$-nitroso alcohol, which tautomerises to a **$\\delta$-oxime alcohol** (**4-(hydroxyimino)butan-1-ol**).${rxn("CCCCON=O", "hν (δ-H transfer)", "OCCC/C=N/O", "butyl nitrite", "δ-oxime alcohol", false, 185, 110)}`,
            steps: [
              `Nitrite $h\\nu$ cleaves O–NO to an alkoxy radical + $\\cdot\\mathrm{NO}$.`,
              `The alkoxy radical abstracts a $\\delta$-H through a chair-like 6-membered TS, followed by radical trapping by $\\cdot\\mathrm{NO}$ and tautomerisation.`
            ]
          }
        ];
        return pick(cases);
      }
    },

    // ---------- hsc ----------
    {
      id: "hsc-dilution",
      label: "Molarity & dilution (M₁V₁ = M₂V₂)",
      lesson: "hsc-01",
      make() {
        const m1 = 1 + Math.floor(Math.random() * 4);
        const v1 = (1 + Math.floor(Math.random() * 4)) * 50;
        const v2 = v1 * (2 + Math.floor(Math.random() * 3));
        const m2 = (m1 * v1) / v2;
        return {
          q: `A volume of $${v1}\\text{ mL}$ of $${m1}\\text{ M}$ hydrochloric acid is diluted with water to a final volume of $${v2}\\text{ mL}$. Calculate the final molarity.`,
          a: `$${m2.toFixed(2)}\\text{ M}$`,
          steps: [
            `Use $M_1 V_1 = M_2 V_2$.`,
            `$${m1} \\times ${v1} = M_2 \\times ${v2} \\implies M_2 = \\frac{${m1 * v1}}{${v2}} = ${m2.toFixed(2)}\\text{ M}$.`
          ]
        };
      }
    },

    // ---------- solid state ----------
    {
      id: "sp-bragg",
      label: "Cubic crystals: d spacing and Bragg angle",
      lesson: "spec-02",
      make() {
        const planes = [[1, 0, 0], [1, 1, 0], [1, 1, 1], [2, 0, 0], [2, 1, 0], [2, 1, 1], [2, 2, 0]];
        const hkl = planes[Math.floor(Math.random() * planes.length)];
        const N = hkl[0] * hkl[0] + hkl[1] * hkl[1] + hkl[2] * hkl[2];
        const theta = [15, 20, 25, 30, 35, 40, 45][Math.floor(Math.random() * 7)];
        const lam = [154, 71, 179, 229][Math.floor(Math.random() * 4)];
        const d = lam / (2 * Math.sin(theta * Math.PI / 180));
        const a = d * Math.sqrt(N);
        const idx = hkl.join("");
        return {
          q: `X-rays of wavelength $${lam}\\text{ pm}$ give a first-order reflection from the $(${idx})$ planes of a cubic crystal at a Bragg angle of $${theta}^\\circ$. Calculate the spacing $d_{${idx}}$ and the edge length $a$ of the unit cell, in pm to one decimal place.`,
          a: `$d = ${d.toFixed(1)}\\text{ pm}$, $a = ${a.toFixed(1)}\\text{ pm}$`,
          steps: [
            `Bragg's law: $\\lambda = 2d\\sin\\theta$.`,
            `$d = \\dfrac{${lam}}{2\\sin ${theta}^\\circ} = ${d.toFixed(1)}\\text{ pm}$.`,
            `For a cubic crystal $a = d\\sqrt{h^2+k^2+l^2} = d\\sqrt{${N}}$.`,
            `$a = ${a.toFixed(1)}\\text{ pm}$.`
          ]
        };
      }
    },
    {
      id: "sp-density",
      label: "Density of a cubic crystal",
      lesson: "spec-02",
      make() {
        const cell = [["simple cubic", 1], ["body centred cubic", 2], ["face centred cubic", 4]][Math.floor(Math.random() * 3)];
        const Z = cell[1];
        const M = 20 + Math.floor(Math.random() * 181);
        const a = 250 + 10 * Math.floor(Math.random() * 31);
        const vol = Math.pow(a * 1e-10, 3);
        const rho = Z * M / (6.022e23 * vol);
        const e = Math.floor(Math.log10(vol));
        const v = `${(vol / Math.pow(10, e)).toFixed(3)}\\times10^{${e}}`;
        return {
          q: `A metal of molar mass $${M}\\text{ g mol}^{-1}$ crystallises in a ${cell[0]} lattice with a unit cell edge of $${a}\\text{ pm}$. Calculate its density in $\\text{g cm}^{-3}$ to two decimal places. (Take $N_A = 6.022\\times10^{23}\\text{ mol}^{-1}$.)`,
          a: `$${rho.toFixed(2)}\\text{ g cm}^{-3}$`,
          steps: [
            `A ${cell[0]} cell contains $Z = ${Z}$ atom${Z === 1 ? "" : "s"}.`,
            `$a^3 = (${a}\\times10^{-10}\\text{ cm})^3 = ${v}\\text{ cm}^3$.`,
            `$\\rho = \\dfrac{ZM}{N_A a^3} = \\dfrac{${Z}\\times${M}}{6.022\\times10^{23}\\times ${v}}$.`,
            `$\\rho = ${rho.toFixed(2)}\\text{ g cm}^{-3}$.`
          ]
        };
      }
    },
    {
      id: "sp-absences",
      label: "Cubic lattice type from a powder pattern",
      lesson: "spec-02",
      make() {
        const sets = [
          ["primitive cubic", [1, 2, 3, 4, 5, 6, 8]],
          ["body centred cubic", [2, 4, 6, 8, 10, 12, 14]],
          ["face centred cubic", [3, 4, 8, 11, 12, 16, 19]]
        ];
        const set = sets[Math.floor(Math.random() * 3)];
        const x = (2 + Math.floor(Math.random() * 5)) / 100;
        const vals = set[1].map((n) => (n * x).toFixed(2));
        return {
          q: `The first seven lines of the X-ray powder pattern of a cubic solid have $\\sin^2\\theta$ equal to $${vals.join(",\\ ")}$. Identify the lattice type.`,
          a: `${set[0]}`,
          steps: [
            `$\\sin^2\\theta$ is proportional to $N = h^2+k^2+l^2$.`,
            `Dividing by the common factor $${x.toFixed(2)}$ gives $N = ${set[1].join(", ")}$.`,
            `Primitive: $1,2,3,4,5,6,8$ (7 is not a sum of three squares). Body centred: $2,4,6,8,10,12,14$. Face centred: $3,4,8,11,12,16,19$.`
          ]
        };
      }
    },

    // ---------- higher secondary ----------
    {
      id: "hsc-ean",
      label: "Oxidation state and EAN of a complex",
      lesson: "hsc-03",
      make() {
        const list = [
          ["Fe", 26, 2, "CN", -1, 6], ["Fe", 26, 3, "CN", -1, 6], ["Co", 27, 3, "NH_3", 0, 6], ["Cr", 24, 3, "NH_3", 0, 6],
          ["Ni", 28, 2, "CN", -1, 4], ["Ni", 28, 2, "NH_3", 0, 6], ["Cu", 29, 2, "NH_3", 0, 4], ["Pt", 78, 4, "Cl", -1, 6],
          ["Pt", 78, 2, "NH_3", 0, 4], ["Fe", 26, 3, "F", -1, 6], ["Co", 27, 2, "Cl", -1, 4], ["Zn", 30, 2, "NH_3", 0, 4]
        ];
        const [m, Z, ox, lig, ql, n] = list[Math.floor(Math.random() * list.length)];
        const q = ox + ql * n;
        const charge = q === 0 ? "" : `^{${Math.abs(q) === 1 ? "" : Math.abs(q)}${q > 0 ? "+" : "-"}}`;
        const formula = `[\\mathrm{${m}(${lig})_{${n}}}]${charge}`;
        const ean = Z - ox + 2 * n;
        return {
          q: `For the complex $${formula}$, find the oxidation state of the metal and its effective atomic number. (The atomic number of ${m} is ${Z}.)`,
          a: `oxidation state $+${ox}$, EAN $${ean}$`,
          steps: [
            `The charge on the complex is $${q}$. The ${n} ligands contribute $${ql * n}$ in total.`,
            `Oxidation state $= ${q} - (${ql * n}) = +${ox}$.`,
            `All these ligands are monodentate, so the coordination number is $${n}$.`,
            `EAN $= ${Z} - ${ox} + 2\\times${n} = ${ean}$.`
          ]
        };
      }
    },
    {
      id: "hsc-bonds",
      label: "Sigma and pi bonds in a hydrocarbon",
      lesson: "hsc-04",
      make() {
        const n = 3 + Math.floor(Math.random() * 6);
        const kind = Math.floor(Math.random() * 3);
        const name = [["alkane", 2 * n + 2, 0], ["open-chain alkene with one double bond", 2 * n, 1], ["open-chain alkyne with one triple bond", 2 * n - 2, 2]][kind];
        const H = name[1];
        const pi = name[2];
        const sigma = H + (n - 1);
        return {
          q: `An ${name[0]} has the molecular formula $\\mathrm{C_{${n}}H_{${H}}}$. Find the number of $\\sigma$ bonds and of $\\pi$ bonds in one molecule.`,
          a: `$${sigma}$ sigma and $${pi}$ pi`,
          steps: [
            `Every H makes one $\\sigma$ bond: $${H}$ C–H bonds.`,
            `An open chain of $${n}$ carbons has $${n - 1}$ C–C $\\sigma$ bonds.`,
            `Total $\\sigma = ${H} + ${n - 1} = ${sigma}$. The multiple bond adds $${pi}$ $\\pi$ bond${pi === 1 ? "" : "s"}.`
          ]
        };
      }
    },
    {
      id: "hsc-peptide",
      label: "Molar mass of a peptide",
      lesson: "hsc-05",
      make() {
        const pool = [["glycine", 75], ["alanine", 89], ["serine", 105], ["valine", 117], ["leucine", 131], ["phenylalanine", 165]];
        const k = 2 + Math.floor(Math.random() * 4);
        const chosen = [];
        while (chosen.length < k) {
          const aa = pool[Math.floor(Math.random() * pool.length)];
          if (!chosen.includes(aa)) chosen.push(aa);
        }
        const total = chosen.reduce((t, a) => t + a[1], 0);
        const M = total - 18 * (k - 1);
        return {
          q: `A linear peptide is made from one molecule each of ${chosen.map((a) => `${a[0]} $(M = ${a[1]}\\text{ g mol}^{-1})$`).join(", ")}. Calculate the molar mass of the peptide. (Take the molar mass of water as $18\\text{ g mol}^{-1}$.)`,
          a: `$${M}\\text{ g mol}^{-1}$`,
          steps: [
            `Sum of the amino acids: $${chosen.map((a) => a[1]).join(" + ")} = ${total}$.`,
            `${k} residues are joined by $${k - 1}$ peptide bond${k === 2 ? "" : "s"}, each releasing one water.`,
            `$M = ${total} - ${k - 1}\\times18 = ${M}\\text{ g mol}^{-1}$.`
          ]
        };
      }
    }
  ];

  // ---- data tables used by the generators above ----
  var ORD_N = [
    { s: "\\sigma_{2s}", c: 2, b: true }, { s: "\\sigma^*_{2s}", c: 2, b: false }, { s: "\\pi_{2p}", c: 4, b: true },
    { s: "\\sigma_{2p}", c: 2, b: true }, { s: "\\pi^*_{2p}", c: 4, b: false }, { s: "\\sigma^*_{2p}", c: 2, b: false }
  ];
  var ORD_O = [
    { s: "\\sigma_{2s}", c: 2, b: true }, { s: "\\sigma^*_{2s}", c: 2, b: false }, { s: "\\sigma_{2p}", c: 2, b: true },
    { s: "\\pi_{2p}", c: 4, b: true }, { s: "\\pi^*_{2p}", c: 4, b: false }, { s: "\\sigma^*_{2p}", c: 2, b: false }
  ];
  var SPECIES = [
    { n: "\\mathrm{Li_2}", ve: 2, t: "n" }, { n: "\\mathrm{Be_2}", ve: 4, t: "n" }, { n: "\\mathrm{B_2}", ve: 6, t: "n" },
    { n: "\\mathrm{B_2^{+}}", ve: 5, t: "n" }, { n: "\\mathrm{C_2}", ve: 8, t: "n" }, { n: "\\mathrm{C_2^{-}}", ve: 9, t: "n" },
    { n: "\\mathrm{C_2^{2-}}", ve: 10, t: "n" }, { n: "\\mathrm{N_2}", ve: 10, t: "n" }, { n: "\\mathrm{N_2^{+}}", ve: 9, t: "n" },
    { n: "\\mathrm{N_2^{-}}", ve: 11, t: "n" }, { n: "\\mathrm{O_2^{+}}", ve: 11, t: "o" }, { n: "\\mathrm{O_2}", ve: 12, t: "o" },
    { n: "\\mathrm{O_2^{-}}", ve: 13, t: "o" }, { n: "\\mathrm{O_2^{2-}}", ve: 14, t: "o" }, { n: "\\mathrm{F_2^{+}}", ve: 13, t: "o" },
    { n: "\\mathrm{F_2}", ve: 14, t: "o" }, { n: "\\mathrm{F_2^{-}}", ve: 15, t: "o" }
  ];
  var PG = [
    { q: "$\\mathrm{H_2O}$", g: "C_{2v}", r: "One $C_2$ axis through O, two mirror planes containing it, no other axes and no $\\sigma_h$ or $i$." },
    { q: "$\\mathrm{NH_3}$", g: "C_{3v}", r: "One $C_3$ axis and three $\\sigma_v$ planes; no $C_2$ perpendicular to the axis and no $\\sigma_h$." },
    { q: "$\\mathrm{BF_3}$", g: "D_{3h}", r: "One $C_3$ axis, three perpendicular $C_2$ axes, a $\\sigma_h$ (the molecular plane) and three $\\sigma_v$ planes." },
    { q: "$\\mathrm{CH_4}$", g: "T_d", r: "Four $C_3$ axes, three $C_2$ (which are also $S_4$ axes), six $\\sigma_d$ planes, and no inversion centre: tetrahedral." },
    { q: "$\\mathrm{SF_6}$", g: "O_h", r: "Three $C_4$ axes, four $C_3$ axes, nine mirror planes and an inversion centre: octahedral." },
    { q: "$\\mathrm{CO_2}$", g: "D_{\\infty h}", r: "Linear with an inversion centre: a $C_\\infty$ axis, perpendicular $C_2$ axes, $\\sigma_h$ and $i$." },
    { q: "$\\mathrm{HCl}$", g: "C_{\\infty v}", r: "Linear without an inversion centre: a $C_\\infty$ axis and an infinite set of $\\sigma_v$ planes." },
    { q: "$\\mathrm{N_2O}$ (linear, $\\mathrm{N{-}N{-}O}$)", g: "C_{\\infty v}", r: "Linear but not symmetric end to end, so no inversion centre and no $\\sigma_h$: $C_\\infty$ axis with $\\sigma_v$ planes." },
    { q: "trans-$\\mathrm{N_2F_2}$ (planar)", g: "C_{2h}", r: "A $C_2$ axis perpendicular to the molecular plane, a $\\sigma_h$ (the plane) and an inversion centre; no $\\sigma_v$." },
    { q: "cis-$\\mathrm{N_2F_2}$ (planar)", g: "C_{2v}", r: "A $C_2$ axis in the molecular plane (bisecting the N=N bond) and two $\\sigma_v$ planes (the molecular plane and the plane perpendicular to it)." },
    { q: "allene, $\\mathrm{H_2C{=}C{=}CH_2}$", g: "D_{2d}", r: "Three mutually perpendicular $C_2$ axes (one along the C=C=C axis, which is also $S_4$), two $\\sigma_d$ planes, no $\\sigma_h$ and no $i$." },
    { q: "ethane in the staggered conformation", g: "D_{3d}", r: "A $C_3$ axis along C–C, three perpendicular $C_2$ axes, three $\\sigma_d$ planes, an inversion centre and an $S_6$ axis; no $\\sigma_h$." },
    { q: "ethane in the eclipsed conformation", g: "D_{3h}", r: "A $C_3$ axis, three perpendicular $C_2$ axes, a $\\sigma_h$ halfway along the C–C bond and three $\\sigma_v$ planes; no inversion centre." },
    { q: "benzene", g: "D_{6h}", r: "A $C_6$ axis perpendicular to the ring, six perpendicular $C_2$ axes, a $\\sigma_h$, six vertical planes and an inversion centre." },
    { q: "naphthalene", g: "D_{2h}", r: "Three mutually perpendicular $C_2$ axes, three mirror planes and an inversion centre; no axis higher than $C_2$." },
    { q: "$\\mathrm{XeF_4}$ (square planar)", g: "D_{4h}", r: "A $C_4$ axis, four perpendicular $C_2$ axes, a $\\sigma_h$ (the molecular plane), four vertical planes and an inversion centre." },
    { q: "$\\mathrm{PCl_5}$ (trigonal bipyramid)", g: "D_{3h}", r: "A $C_3$ axis through the axial atoms, three perpendicular $C_2$ axes through the equatorial atoms, a $\\sigma_h$ and three $\\sigma_v$ planes." },
    { q: "cyclopropane, $\\mathrm{C_3H_6}$", g: "D_{3h}", r: "A $C_3$ axis perpendicular to the ring, three $C_2$ axes through the carbons, a $\\sigma_h$ (the plane of the ring) and three $\\sigma_v$ planes." },
    { q: "chloroform, $\\mathrm{CHCl_3}$", g: "C_{3v}", r: "A $C_3$ axis along the C–H bond and three $\\sigma_v$ planes, each containing one Cl; no other elements." },
    { q: "dichloromethane, $\\mathrm{CH_2Cl_2}$", g: "C_{2v}", r: "A $C_2$ axis bisecting the H–C–H and Cl–C–Cl angles and two $\\sigma_v$ planes (the HCH plane and the ClCCl plane)." },
    { q: "cyclohexane in the chair conformation", g: "D_{3d}", r: "A $C_3$ axis through the ring centre, three perpendicular $C_2$ axes, three $\\sigma_d$ planes and an inversion centre." },
    { q: "cyclohexane in the boat conformation", g: "C_{2v}", r: "One $C_2$ axis through the midpoints of the two opposite bonds and two $\\sigma_v$ planes; no higher axis." },
    { q: "$\\mathrm{SF_4}$ (see-saw)", g: "C_{2v}", r: "One $C_2$ axis through S bisecting the two equatorial positions and two mirror planes; no higher axis." },
    { q: "$\\mathrm{ClF_3}$ (T-shaped)", g: "C_{2v}", r: "A $C_2$ axis through Cl and the unique F, with two $\\sigma_v$ planes (the molecular plane and the plane perpendicular to it)." },
    { q: "$\\mathrm{BrF_5}$ (square pyramidal)", g: "C_{4v}", r: "A $C_4$ axis through Br and the apical F, and four $\\sigma_v$ planes; no $\\sigma_h$." },
    { q: "$\\mathrm{IF_7}$ (pentagonal bipyramid)", g: "D_{5h}", r: "A $C_5$ axis through the axial F atoms, five perpendicular $C_2$ axes, a $\\sigma_h$ and five $\\sigma_v$ planes." },
    { q: "ferrocene in the eclipsed conformation", g: "D_{5h}", r: "A $C_5$ axis through the metal and ring centres, five perpendicular $C_2$ axes, a $\\sigma_h$ through the metal and five $\\sigma_v$ planes." },
    { q: "ferrocene in the staggered conformation", g: "D_{5d}", r: "A $C_5$ axis, five perpendicular $C_2$ axes, five $\\sigma_d$ planes and an inversion centre; no $\\sigma_h$." },
    { q: "$\\mathrm{B_2H_6}$ (diborane)", g: "D_{2h}", r: "Three mutually perpendicular $C_2$ axes, three mirror planes and an inversion centre; no axis higher than $C_2$." },
    { q: "$\\mathrm{P_4}$ (tetrahedron)", g: "T_d", r: "Four $C_3$ axes, three $C_2$ axes, six $\\sigma_d$ planes and no inversion centre: the same symmetry as methane." },
    { q: "$\\mathrm{SO_2}$ (bent)", g: "C_{2v}", r: "One $C_2$ axis through S and two mirror planes (the molecular plane and the plane perpendicular to it)." },
    { q: "hydrogen peroxide, $\\mathrm{H_2O_2}$ (skew gauche form)", g: "C_{2}", r: "Only one element: a $C_2$ axis through the middle of the O–O bond, perpendicular to it. No mirror planes and no inversion centre." },
    { q: "hypochlorous acid, $\\mathrm{HOCl}$ (bent)", g: "C_{s}", r: "The only symmetry element is the mirror plane containing all three atoms." },
    { q: "$\\mathrm{CHFClBr}$", g: "C_{1}", r: "No symmetry element other than the identity: four different substituents on carbon." },
    { q: "$\\mathrm{[Co(en)_3]^{3+}}$ (en = ethylenediamine, treated as a symmetric chelate)", g: "D_{3}", r: "A $C_3$ axis and three perpendicular $C_2$ axes, but no mirror planes and no inversion centre (a chiral propeller)." },
    { q: "1,1-dichloroethene, $\\mathrm{H_2C{=}CCl_2}$", g: "C_{2v}", r: "A $C_2$ axis along the C=C bond and two mirror planes (the molecular plane and the plane perpendicular to it)." },
    { q: "trans-1,2-dichloroethene", g: "C_{2h}", r: "A $C_2$ axis perpendicular to the molecular plane, a $\\sigma_h$ (the plane) and an inversion centre." },
    { q: "$\\mathrm{S_8}$ (crown conformation)", g: "D_{4d}", r: "An $S_8$ axis (which contains the $C_4$ axis), four perpendicular $C_2$ axes and four $\\sigma_d$ planes; no inversion centre and no $\\sigma_h$." }
  ];

  // ---------- Module 8: Physical Chemistry ----------
  const RG = 8.314; // J K^-1 mol^-1
  const sci = (x, nd = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(nd)}\\times10^{${e}}`; };
  LIST.push(
    {
      id: "th-isothermal-work", label: "Work in isothermal expansion", lesson: "phys-01",
      make() {
        const n = R(1, 5), T = pick([250, 300, 350, 400]), V1 = R(2, 10), f = R(2, 5), V2 = V1 * f;
        const w = -n * RG * T * Math.log(f);
        return {
          q: `An ideal gas sample of ${n} mol expands reversibly and isothermally at ${T} K from ${V1} L to ${V2} L. Calculate the work done on the gas in kJ. ($R = 8.314$ J K$^{-1}$ mol$^{-1}$.)`,
          a: `$w = ${(w / 1000).toFixed(2)}$ kJ`,
          steps: [
            `For a reversible isothermal path $w = -nRT\\ln(V_2/V_1)$.`,
            `$nRT = ${n}\\times 8.314\\times ${T} = ${(n * RG * T).toFixed(0)}$ J.`,
            `$\\ln(${V2}/${V1}) = \\ln ${f} = ${Math.log(f).toFixed(4)}$.`,
            `$w = -${(n * RG * T).toFixed(0)}\\times ${Math.log(f).toFixed(4)} = ${w.toFixed(0)}$ J.`
          ]
        };
      }
    },
    {
      id: "th-adiabatic", label: "Reversible adiabatic change", lesson: "phys-01",
      make() {
        const g = pick([
          { name: "monatomic", cv: 1.5, cvt: "\\tfrac32", f: 8, ratio: 4, ex: "2/3" },
          { name: "monatomic", cv: 1.5, cvt: "\\tfrac32", f: 27, ratio: 9, ex: "2/3" },
          { name: "diatomic", cv: 2.5, cvt: "\\tfrac52", f: 32, ratio: 4, ex: "2/5" }
        ]);
        const expand = Math.random() < 0.5, T1 = expand ? g.ratio * pick([50, 75, 100]) : pick([100, 150, 200, 300]);
        const T2 = expand ? T1 / g.ratio : T1 * g.ratio, n = R(1, 3), dU = n * g.cv * RG * (T2 - T1);
        return {
          q: `A sample of ${n} mol of a ${g.name} ideal gas at ${T1} K ${expand ? `expands reversibly and adiabatically to ${g.f} times` : `is compressed reversibly and adiabatically to $1/${g.f}$ of`} its initial volume. Find the final temperature and $\\Delta U$. ($C_{V,m} = ${g.cvt}R$, $R = 8.314$ J K$^{-1}$ mol$^{-1}$.)`,
          a: `$T_2 = ${T2}$ K, $\\Delta U = ${(dU / 1000).toFixed(2)}$ kJ`,
          steps: [
            `$TV^{\\gamma-1}$ is constant, with $\\gamma - 1 = R/C_{V,m} = ${g.ex}$.`,
            `$T_2 = ${T1}\\times (${expand ? `1/${g.f}` : g.f})^{${g.ex}} = ${T2}$ K.`,
            `$\\Delta U = nC_{V,m}(T_2 - T_1) = ${n}\\times ${g.cv}\\times 8.314\\times (${T2 - T1})$.`,
            `$\\Delta U = ${(dU / 1000).toFixed(2)}$ kJ.`
          ]
        };
      }
    },
    {
      id: "th-mixing", label: "Ideal mixing: ΔG and ΔS", lesson: "phys-01",
      make() {
        const a = R(1, 4), b = R(1, 4), T = pick([273, 298, 300, 350]), n = a + b, xa = a / n, xb = b / n;
        const s = xa * Math.log(xa) + xb * Math.log(xb), dG = n * RG * T * s;
        return {
          q: `${a} mol of ideal gas A and ${b} mol of ideal gas B are mixed at ${T} K and constant total pressure. Calculate $\\Delta_{mix}G$ and $\\Delta_{mix}S$. ($R = 8.314$ J K$^{-1}$ mol$^{-1}$.)`,
          a: `$\\Delta_{mix}G = ${dG.toFixed(0)}$ J, $\\Delta_{mix}S = ${(-dG / T).toFixed(2)}$ J K$^{-1}$`,
          steps: [
            `Mole fractions: $x_A = ${fr(a, n)}$ and $x_B = ${fr(b, n)}$.`,
            `$\\sum x\\ln x = ${s.toFixed(4)}$.`,
            `$\\Delta_{mix}G = nRT\\sum x\\ln x = ${n}\\times 8.314\\times ${T}\\times (${s.toFixed(4)}) = ${dG.toFixed(0)}$ J.`,
            `$\\Delta_{mix}H = 0$, so $\\Delta_{mix}S = -\\Delta_{mix}G/T = ${(-dG / T).toFixed(2)}$ J K$^{-1}$.`
          ]
        };
      }
    },
    {
      id: "sm-counting", label: "Counting microstates", lesson: "phys-02",
      make() {
        const g = R(3, 6), n = R(2, 3);
        const C = (p, k) => { let c = 1; for (let i = 0; i < k; i++) c = (c * (p - i)) / (i + 1); return Math.round(c); };
        const d = g ** n, bos = C(n + g - 1, n), fer = C(g, n);
        return {
          q: `${n} particles are distributed among ${g} single-particle states of equal energy. Find the number of microstates if the particles are (a) distinguishable, (b) identical bosons and (c) identical fermions.`,
          a: `(a) ${d}, (b) ${bos}, (c) ${fer}`,
          steps: [
            `Distinguishable: each particle has ${g} choices, so $${g}^{${n}} = ${d}$.`,
            `Bosons: $\\binom{n+g-1}{n} = \\binom{${n + g - 1}}{${n}} = ${bos}$.`,
            `Fermions: at most one per state, $\\binom{g}{n} = \\binom{${g}}{${n}} = ${fer}$.`
          ]
        };
      }
    },
    {
      id: "sm-boltzmann", label: "Two-level populations", lesson: "phys-02",
      make() {
        const g = pick([1, 2, 3, 5]), x = pick([0.5, 1, 1.5, 2, 3]), r = g * Math.exp(-x), f = r / (1 + r);
        return {
          q: `A molecule has a non-degenerate ground level and an excited level of degeneracy ${g} lying $${x}\\,k_BT$ above it. Calculate the fraction of molecules in the excited level at temperature $T$.`,
          a: `${f.toFixed(3)}`,
          steps: [
            `$n_1/n_0 = g_1 e^{-\\Delta\\varepsilon/k_BT} = ${g}\\,e^{-${x}}$.`,
            `$n_1/n_0 = ${r.toFixed(4)}$.`,
            `Fraction $= \\dfrac{n_1/n_0}{1 + n_1/n_0} = ${f.toFixed(3)}$.`
          ]
        };
      }
    },
    {
      id: "kin-order", label: "Order from half-lives", lesson: "phys-03",
      make() {
        const n = pick([0, 1, 2, 3]), c = pick([0.1, 0.2, 0.3]), t = pick([80, 120, 160, 240]), t2 = t * 2 ** (1 - n);
        return {
          q: `The half-life of a reaction is ${t} s when the initial reactant concentration is ${c.toFixed(2)} mol L$^{-1}$ and ${t2} s when it is ${(2 * c).toFixed(2)} mol L$^{-1}$. Determine the order of the reaction.`,
          a: `order ${n}`,
          steps: [
            `$t_{1/2} \\propto [A]_0^{\\,1-n}$.`,
            `$t_{1/2}(2c)/t_{1/2}(c) = ${t2}/${t} = 2^{${1 - n}}$.`,
            `So $1 - n = ${1 - n}$, and $n = ${n}$.`
          ]
        };
      }
    },
    {
      id: "kin-arrhenius", label: "Activation energy from two temperatures", lesson: "phys-03",
      make() {
        const T1 = pick([290, 300, 310, 320]), T2 = T1 + pick([10, 20]), f = pick([2, 3, 4, 5]);
        const d = 1 / T1 - 1 / T2, Ea = (RG * Math.log(f)) / d;
        return {
          q: `The rate constant of a reaction increases by a factor of ${f} when the temperature is raised from ${T1} K to ${T2} K. Calculate the activation energy. ($R = 8.314$ J K$^{-1}$ mol$^{-1}$.)`,
          a: `$E_a = ${(Ea / 1000).toFixed(1)}$ kJ mol$^{-1}$`,
          steps: [
            `$\\ln(k_2/k_1) = (E_a/R)(1/T_1 - 1/T_2)$.`,
            `$1/${T1} - 1/${T2} = ${sci(d, 4)}$ K$^{-1}$.`,
            `$E_a = 8.314\\times \\ln ${f} / (${sci(d, 4)}) = ${(Ea / 1000).toFixed(1)}$ kJ mol$^{-1}$.`
          ]
        };
      }
    },
    {
      id: "kin-salt", label: "Primary kinetic salt effect", lesson: "phys-03",
      make() {
        const [za, zb] = pick([[1, 1], [1, -1], [2, 1], [2, -1], [-2, -1], [3, -1]]), I = pick([0.0025, 0.01, 0.04]);
        const lg = 1.02 * za * zb * Math.sqrt(I), r = 10 ** lg, ion = (z) => (z > 0 ? `+${z}` : `${z}`);
        return {
          q: `A reaction between ions of charges ${ion(za)} and ${ion(zb)} takes place in water at 298 K. Using the Debye–Hückel limiting law with $A = 0.51$, find $k/k_0$ at an ionic strength of ${I} mol L$^{-1}$.`,
          a: `$k/k_0 = ${r.toFixed(2)}$`,
          steps: [
            `$\\log(k/k_0) = 1.02\\,z_Az_B\\sqrt I$.`,
            `$z_Az_B = ${za * zb}$ and $\\sqrt I = ${Math.sqrt(I).toFixed(2)}$.`,
            `$\\log(k/k_0) = ${lg.toFixed(3)}$.`,
            `$k/k_0 = 10^{${lg.toFixed(3)}} = ${r.toFixed(2)}$.`
          ]
        };
      }
    },
    {
      id: "kin-michaelis", label: "Michaelis–Menten rate", lesson: "phys-03",
      make() {
        const Km = R(1, 5), m = pick([1, 3, 4, 9]), S = Km * m, V = (m + 1) * R(2, 8), v = (V * m) / (m + 1);
        return {
          q: `An enzyme obeys Michaelis–Menten kinetics with $K_M = ${Km}$ mmol L$^{-1}$ and $V_{max} = ${V}$ μmol L$^{-1}$ s$^{-1}$. Find the initial rate at a substrate concentration of ${S} mmol L$^{-1}$.`,
          a: `$${v}$ μmol L$^{-1}$ s$^{-1}$`,
          steps: [
            `$v = V_{max}[S]/(K_M + [S])$.`,
            `$v = ${V}\\times ${S}/(${Km} + ${S})$.`,
            `$v = ${V}\\times ${fr(m, m + 1)} = ${v}$ μmol L$^{-1}$ s$^{-1}$.`
          ]
        };
      }
    },
    {
      id: "ec-ionic", label: "Ionic strength and activity coefficient", lesson: "phys-04",
      make() {
        const s = pick([
          { f: "KCl", zc: 1, za: 1, nc: 1, na: 1 }, { f: "CaCl_2", zc: 2, za: 1, nc: 1, na: 2 },
          { f: "K_2SO_4", zc: 1, za: 2, nc: 2, na: 1 }, { f: "MgSO_4", zc: 2, za: 2, nc: 1, na: 1 },
          { f: "LaCl_3", zc: 3, za: 1, nc: 1, na: 3 }
        ]);
        const c = pick([0.001, 0.002, 0.005]), I = 0.5 * c * (s.nc * s.zc ** 2 + s.na * s.za ** 2);
        const lg = -0.509 * s.zc * s.za * Math.sqrt(I), g = 10 ** lg;
        return {
          q: `Calculate the ionic strength and the mean ionic activity coefficient of a ${c} mol L$^{-1}$ aqueous solution of $\\mathrm{${s.f}}$ at 298 K, using the Debye–Hückel limiting law ($A = 0.509$).`,
          a: `$I = ${+I.toFixed(4)}$ mol L$^{-1}$, $\\gamma_\\pm = ${g.toFixed(3)}$`,
          steps: [
            `Ion concentrations: cation $${+(s.nc * c).toFixed(4)}$ (charge $+${s.zc}$), anion $${+(s.na * c).toFixed(4)}$ (charge $-${s.za}$).`,
            `$I = \\tfrac12\\sum c_iz_i^2 = ${+I.toFixed(4)}$ mol L$^{-1}$.`,
            `$\\log\\gamma_\\pm = -0.509\\times ${s.zc * s.za}\\times\\sqrt{${+I.toFixed(4)}} = ${lg.toFixed(4)}$.`,
            `$\\gamma_\\pm = ${g.toFixed(3)}$.`
          ]
        };
      }
    },
    {
      id: "ec-nernst", label: "Nernst equation", lesson: "phys-04",
      make() {
        const E0 = pick([0.46, 0.78, 1.10, 1.56]), n = pick([1, 2]), k = pick([-4, -3, -2, 2, 3, 4]);
        const E = E0 - (0.0592 / n) * k;
        return {
          q: `A galvanic cell has $E^\\circ = ${E0.toFixed(2)}$ V and transfers ${n} electron${n > 1 ? "s" : ""} per reaction. Calculate its potential at 298 K when the reaction quotient is $Q = 10^{${k}}$.`,
          a: `$E = ${E.toFixed(3)}$ V`,
          steps: [
            `$E = E^\\circ - (0.0592/n)\\log Q$ at 298 K.`,
            `$\\log Q = ${k}$.`,
            `$E = ${E0.toFixed(2)} - (0.0592/${n})\\times ${sg2(k)} = ${E.toFixed(3)}$ V.`
          ]
        };
      }
    },
    {
      id: "ec-weak-acid", label: "Weak acid from conductivity", lesson: "phys-04",
      make() {
        const L0 = pick([350, 390, 400]), al = pick([0.02, 0.04, 0.05, 0.10]), c = pick([0.01, 0.02, 0.05]);
        const Lm = +(al * L0).toFixed(1), K = (c * al * al) / (1 - al);
        return {
          q: `A ${c.toFixed(3)} mol L$^{-1}$ solution of a weak monoprotic acid has a molar conductivity of ${Lm} S cm$^2$ mol$^{-1}$. Its limiting molar conductivity is ${L0} S cm$^2$ mol$^{-1}$. Calculate the acid dissociation constant.`,
          a: `$K_a = ${sci(K)}$`,
          steps: [
            `$\\alpha = \\Lambda_m/\\Lambda_m^\\circ = ${Lm}/${L0} = ${al.toFixed(2)}$.`,
            `$K_a = c\\alpha^2/(1-\\alpha)$.`,
            `$K_a = ${c}\\times (${al.toFixed(2)})^2/(1 - ${al.toFixed(2)}) = ${sci(K)}$.`
          ]
        };
      }
    },
    {
      id: "pol-averages", label: "Molar mass averages", lesson: "phys-05",
      make() {
        const a = R(1, 4), b = R(1, 4), m1 = pick([10, 20]), m2 = m1 * pick([2, 3, 4]);
        const s0 = a + b, s1 = a * m1 + b * m2, s2 = a * m1 * m1 + b * m2 * m2, Mn = s1 / s0, Mw = s2 / s1;
        return {
          q: `A polymer sample contains ${a * 10} molecules of molar mass ${m1} kg mol$^{-1}$ and ${b * 10} molecules of molar mass ${m2} kg mol$^{-1}$. Calculate $\\bar M_n$, $\\bar M_w$ and the dispersity.`,
          a: `$\\bar M_n = ${Mn.toFixed(2)}$, $\\bar M_w = ${Mw.toFixed(2)}$ kg mol$^{-1}$, dispersity ${(Mw / Mn).toFixed(3)}`,
          steps: [
            `The numbers are in the ratio $${a}:${b}$.`,
            `$\\bar M_n = (${a}\\times ${m1} + ${b}\\times ${m2})/${s0} = ${Mn.toFixed(2)}$ kg mol$^{-1}$.`,
            `$\\bar M_w = (${a}\\times ${m1}^2 + ${b}\\times ${m2}^2)/${s1} = ${Mw.toFixed(2)}$ kg mol$^{-1}$.`,
            `Dispersity $= \\bar M_w/\\bar M_n = ${(Mw / Mn).toFixed(3)}$.`
          ]
        };
      }
    },
    {
      id: "pol-carothers", label: "Carothers equation", lesson: "phys-05",
      make() {
        const p = pick([0.90, 0.95, 0.98, 0.99, 0.995]), M0 = pick([100, 113, 192]), X = 1 / (1 - p);
        return {
          q: `A step-growth polymerisation of exactly equivalent monomers reaches an extent of reaction $p = ${p}$. The mean repeat-unit molar mass is ${M0} g mol$^{-1}$. Find the number-average degree of polymerisation and molar mass, neglecting end groups.`,
          a: `$\\bar X_n = ${+X.toFixed(1)}$, $\\bar M_n = ${Math.round(X * M0)}$ g mol$^{-1}$`,
          steps: [
            `$\\bar X_n = 1/(1-p)$.`,
            `$\\bar X_n = 1/(1 - ${p}) = ${+X.toFixed(1)}$.`,
            `$\\bar M_n = \\bar X_n M_0 = ${+X.toFixed(1)}\\times ${M0} = ${Math.round(X * M0)}$ g mol$^{-1}$.`
          ]
        };
      }
    }
  );

  LIST.push(
    {
      id: "sur-langmuir", label: "Competitive Langmuir adsorption", lesson: "phys-06",
      make() {
        const a = R(1, 6), b = R(1, 4), d = 1 + a + b;
        return {
          q: `Two gases A and B compete for the same sites on a surface. Under the conditions used, $K_Ap_A = ${a}$ and $K_Bp_B = ${b}$. Calculate the fraction of sites occupied by each gas and the fraction left empty.`,
          a: `$\\theta_A = ${fr(a, d)}$, $\\theta_B = ${fr(b, d)}$, empty $${fr(1, d)}$`,
          steps: [
            `Denominator $= 1 + K_Ap_A + K_Bp_B = ${d}$.`,
            `$\\theta_A = ${a}/${d} = ${(a / d).toFixed(3)}$.`,
            `$\\theta_B = ${b}/${d} = ${(b / d).toFixed(3)}$.`,
            `Empty fraction $= 1/${d} = ${(1 / d).toFixed(3)}$.`
          ]
        };
      }
    },
    {
      id: "sur-bet-area", label: "Surface area from the monolayer volume", lesson: "phys-06",
      make() {
        const V = pick([11.2, 22.4, 45, 60, 90, 120]), n = V / 22414, area = n * 6.022e23 * 1.62e-19;
        return {
          q: `A BET analysis shows that 1.0 g of a solid takes up ${V} cm$^3$ (at STP) of N$_2$ in a monolayer. Calculate the surface area per gram. (One N$_2$ molecule covers $1.62\\times10^{-19}$ m$^2$, $N_A = 6.022\\times10^{23}$ mol$^{-1}$, molar volume at STP 22414 cm$^3$.)`,
          a: `$${area.toFixed(0)}$ m$^2$ g$^{-1}$`,
          steps: [
            `$n = ${V}/22414 = ${sci(n, 3)}$ mol.`,
            `Molecules $= n N_A = ${sci(n * 6.022e23, 3)}$.`,
            `Area $= ${sci(n * 6.022e23, 3)}\\times 1.62\\times10^{-19} = ${area.toFixed(0)}$ m$^2$.`
          ]
        };
      }
    },
    {
      id: "da-sd", label: "Mean and standard deviation", lesson: "phys-07",
      make() {
        const m = R(15, 40), d = R(1, 4), set = pick([[-1, 0, 1], [-2, -1, 0, 1, 2], [-1, -1, 0, 1, 1], [-3, -1, 1, 3]]);
        const x = set.map((k) => m + k * d).sort(() => Math.random() - 0.5), n = x.length;
        const ss = set.reduce((t, k) => t + (k * d) ** 2, 0), sd = Math.sqrt(ss / (n - 1));
        return {
          q: `Repeated determinations of an analyte give ${x.join(", ")} ppm. Calculate the mean and the sample standard deviation.`,
          a: `mean $${m}$ ppm, $s = ${sd.toFixed(2)}$ ppm`,
          steps: [
            `$\\bar x = ${x.reduce((t, v) => t + v, 0)}/${n} = ${m}$.`,
            `Sum of squared deviations $= ${ss}$.`,
            `$s = \\sqrt{${ss}/${n - 1}} = ${sd.toFixed(2)}$ ppm.`
          ]
        };
      }
    },
    {
      id: "da-least-squares", label: "Least-squares straight line", lesson: "phys-07",
      make() {
        const m = R(2, 6), c = R(1, 5), k = pick([1, 2]);
        const x = [1, 2, 3, 4], e = [k, -k, -k, k], y = x.map((v, i) => m * v + c + e[i]); // e is orthogonal to 1 and x
        const sx = 10, sy = y.reduce((t, v) => t + v, 0), sxy = x.reduce((t, v, i) => t + v * y[i], 0), sxx = 30;
        return {
          q: `Find the least-squares straight line $y = mx + c$ through the points ${x.map((v, i) => `(${v}, ${y[i]})`).join(", ")}.`,
          a: `$y = ${m}x + ${c}$`,
          steps: [
            `$\\sum x = ${sx}$, $\\sum y = ${sy}$, $\\sum xy = ${sxy}$, $\\sum x^2 = ${sxx}$.`,
            `$m = (4\\times ${sxy} - ${sx}\\times ${sy})/(4\\times ${sxx} - ${sx}^2) = ${4 * sxy - sx * sy}/20 = ${m}$.`,
            `$c = \\bar y - m\\bar x = ${sy / 4} - ${m}\\times 2.5 = ${c}$.`
          ]
        };
      }
    },
    {
      id: "da-propagation", label: "Propagation of error", lesson: "phys-07",
      make() {
        const [a, b] = pick([[3, 4], [6, 8], [5, 12], [1, 2], [2, 2]]), u = Math.hypot(a, b) / 10;
        return {
          q: `A result is calculated as a mass divided by a volume. The relative uncertainty is ${(a / 10).toFixed(1)} % in the mass and ${(b / 10).toFixed(1)} % in the volume. Calculate the percentage uncertainty in the result.`,
          a: `$${u.toFixed(2)}$ %`,
          steps: [
            `For a quotient, relative errors add in quadrature.`,
            `$\\sqrt{(${(a / 10).toFixed(1)})^2 + (${(b / 10).toFixed(1)})^2} = ${u.toFixed(2)}$ %.`
          ]
        };
      }
    }
  );

  LIST.push(
    {
      id: "org-kie", label: "Maximum primary isotope effect", lesson: "org-04",
      make() {
        const T = pick([250, 273, 298, 350, 400]), dv = pick([700, 750, 800]), x = 1.439 * dv / (2 * T);
        return {
          q: `The stretching wavenumber of a C–H bond exceeds that of the corresponding C–D bond by ${dv} cm$^{-1}$. Estimate the largest primary isotope effect $k_H/k_D$ expected at ${T} K from zero-point energies. ($hc/k = 1.439$ cm K.)`,
          a: `$k_H/k_D = ${Math.exp(x).toFixed(1)}$`,
          steps: [
            `$\\ln(k_H/k_D) = (hc/k)\\,\\Delta\\tilde\\nu/2T$.`,
            `$= 1.439\\times ${dv}/(2\\times ${T}) = ${x.toFixed(3)}$.`,
            `$k_H/k_D = e^{${x.toFixed(3)}} = ${Math.exp(x).toFixed(1)}$.`
          ]
        };
      }
    }
  );

  LIST.push(
    {
      id: "coord-ln-moment", label: "Lanthanide magnetic moment", lesson: "coord-03",
      make() {
        const [ion, n, S, Lq, J, sym] = pick([["Ce", 1, 0.5, 3, 2.5, "f^1"], ["Pr", 2, 1, 5, 4, "f^2"], ["Nd", 3, 1.5, 6, 4.5, "f^3"], ["Gd", 7, 3.5, 0, 3.5, "f^7"], ["Tb", 8, 3, 3, 6, "f^8"], ["Dy", 9, 2.5, 5, 7.5, "f^9"], ["Ho", 10, 2, 6, 8, "f^{10}"], ["Er", 11, 1.5, 6, 7.5, "f^{11}"], ["Tm", 12, 1, 5, 6, "f^{12}"], ["Yb", 13, 0.5, 3, 3.5, "f^{13}"]]);
        const g = 1 + (J * (J + 1) + S * (S + 1) - Lq * (Lq + 1)) / (2 * J * (J + 1)), mu = g * Math.sqrt(J * (J + 1));
        return {
          q: `The ${ion}³⁺ ion has the configuration $${sym}$, with $S = ${S}$, $L = ${Lq}$ and $J = ${J}$ in its ground state. Calculate its magnetic moment in Bohr magnetons using the spin-orbit coupled formula.`,
          a: `$\\mu = ${mu.toFixed(2)}$ BM`,
          steps: [
            `$g_J = 1 + [J(J+1)+S(S+1)-L(L+1)]/2J(J+1) = ${g.toFixed(3)}$.`,
            `$\\mu = g_J\\sqrt{J(J+1)} = ${g.toFixed(3)}\\times\\sqrt{${J * (J + 1)}} = ${mu.toFixed(2)}$ BM.`
          ]
        };
      }
    },
    {
      id: "coord-marcus", label: "Marcus cross relation", lesson: "coord-04",
      make() {
        const a = R(1, 4), c = R(1, 4), d = 2 * R(2, 4) - ((a + c) % 2), e = (a + c + d) / 2;
        return {
          q: `The self-exchange rate constants of two redox couples are $k_{11} = 10^{${a}}$ and $k_{22} = 10^{${c}}$ M$^{-1}$s$^{-1}$, and the equilibrium constant of the cross reaction is $K_{12} = 10^{${d}}$. Take $f = 1$. Calculate the rate constant of the outer-sphere cross reaction.`,
          a: `$k_{12} = 10^{${e}}$ M$^{-1}$s$^{-1}$`,
          steps: [
            `$k_{12} = \\sqrt{k_{11}k_{22}K_{12}f}$.`,
            `$k_{11}k_{22}K_{12} = 10^{${a}+${c}+${d}} = 10^{${a + c + d}}$.`,
            `$k_{12} = 10^{${e}}$ M$^{-1}$s$^{-1}$.`
          ]
        };
      }
    },
    {
      id: "anal-extract", label: "Repeated solvent extraction", lesson: "anal-01",
      make() {
        const D = pick([3, 4, 9, 19]), n = R(2, 3), left = (1 / (1 + D)) ** n;
        return {
          q: `A solute has a distribution ratio $D = ${D}$ between an organic solvent and water. An aqueous solution of 100 mL is extracted ${n} times, each time with 100 mL of fresh solvent. Calculate the percentage of solute that is extracted.`,
          a: `${(100 * (1 - left)).toFixed(2)} %`,
          steps: [
            `The fraction left after one extraction is $100/(100 + ${D}\\times 100) = 1/${D + 1}$.`,
            `After ${n} extractions: $(1/${D + 1})^{${n}} = ${left.toPrecision(3)}$.`,
            `Extracted $= (1 - ${left.toPrecision(3)})\\times 100 = ${(100 * (1 - left)).toFixed(2)}$ %.`
          ]
        };
      }
    },
    {
      id: "anal-plates", label: "Plate number and plate height", lesson: "anal-01",
      make() {
        const w = pick([0.2, 0.25, 0.4, 0.5]), r = pick([10, 20, 25, 30]), t = +(w * r).toFixed(2), len = pick([1, 2, 3]), N = 16 * r * r;
        return {
          q: `A chromatographic peak has a retention time of ${t} min and a width at the base of ${w} min on a column of length ${len} m. Calculate the number of theoretical plates and the plate height.`,
          a: `$N = ${N}$ and $H = ${(1000 * len / N).toFixed(3)}$ mm`,
          steps: [
            `$N = 16(t_R/w)^2 = 16\\times(${t}/${w})^2 = ${N}$.`,
            `$H = L/N = ${1000 * len}\\ \\text{mm}/${N} = ${(1000 * len / N).toFixed(3)}$ mm.`
          ]
        };
      }
    },
    {
      id: "anal-faraday", label: "Coulometry", lesson: "anal-02",
      make() {
        const [el, M, z] = pick([["silver", 107.9, 1], ["copper", 63.5, 2], ["nickel", 58.7, 2], ["cadmium", 112.4, 2]]);
        const I = pick([0.2, 0.5, 1, 2]), t = 193 * R(1, 8), Q = I * t, m = Q * M / (z * 96485);
        return {
          q: `A current of ${I} A is passed for ${t} s through a solution, and ${el} (molar mass ${M} g mol$^{-1}$, $n = ${z}$) is deposited with 100 % current efficiency. Calculate the mass deposited. ($F = 96485$ C mol$^{-1}$.)`,
          a: `$m = ${m.toPrecision(3)}$ g`,
          steps: [
            `$Q = It = ${I}\\times ${t} = ${Q.toFixed(1)}$ C.`,
            `$m = QM/nF = ${Q.toFixed(1)}\\times ${M}/(${z}\\times 96485) = ${m.toPrecision(3)}$ g.`
          ]
        };
      }
    },
    {
      id: "anal-epr", label: "EPR hyperfine lines", lesson: "anal-04",
      make() {
        const [m, Im] = pick([["⁶³Cu", 1.5], ["⁵¹V", 3.5], ["⁵⁵Mn", 2.5], ["⁵⁹Co", 3.5]]), n = R(1, 4), [x, Ix] = pick([["¹⁴N", 1], ["¹H", 0.5], ["¹⁹F", 0.5]]);
        const a = 2 * Im + 1, b = 2 * n * Ix + 1;
        return {
          q: `The unpaired electron of a complex couples to one ${m} nucleus ($I = ${Im}$) and to ${n} equivalent ${x} nuclei ($I = ${Ix}$). All the couplings are resolved and no lines overlap. How many hyperfine lines appear in the EPR spectrum?`,
          a: `${a * b} lines`,
          steps: [
            `From the metal: $2I + 1 = ${a}$.`,
            `From the ${n} equivalent ligand nuclei: $2nI + 1 = ${b}$.`,
            `Total $= ${a}\\times ${b} = ${a * b}$.`
          ]
        };
      }
    },
    {
      id: "anal-decay", label: "Radioactive decay", lesson: "anal-05",
      make() {
        const T = pick([2, 5, 6, 8, 12]), n = R(2, 5), A0 = pick([3, 5, 10, 25]) * 2 ** n * 10;
        return {
          q: `A radioactive source has an activity of ${A0} Bq and a half-life of ${T} hours. Calculate its activity after ${n * T} hours.`,
          a: `${A0 / 2 ** n} Bq`,
          steps: [
            `The number of half-lives is $${n * T}/${T} = ${n}$.`,
            `$A = ${A0}/2^{${n}} = ${A0 / 2 ** n}$ Bq.`
          ]
        };
      }
    }
  );

  LIST.push(
    {
      id: "org-ee", label: "Enantiomeric excess and energy", lesson: "org-09",
      make() {
        const major = pick([80, 90, 95, 97.5, 99]), T = pick([195, 250, 298]);
        const ee = 2 * major - 100, ratio = major / (100 - major), ddg = 8.314 * T * Math.log(ratio) / 1000;
        return {
          q: `A reaction carried out at ${T} K gives two enantiomers in the ratio ${major} : ${+(100 - major).toFixed(1)}. Calculate the enantiomeric excess and the difference in free energy of activation of the two pathways. ($R = 8.314$ J K$^{-1}$ mol$^{-1}$.)`,
          a: `ee = ${ee} %, $\\Delta\\Delta G^\\ddagger = ${ddg.toFixed(2)}$ kJ mol$^{-1}$`,
          steps: [
            `ee $= ${major} - ${+(100 - major).toFixed(1)} = ${ee}$ %.`,
            `The ratio is $${major}/${+(100 - major).toFixed(1)} = ${ratio.toFixed(1)}$.`,
            `$\\Delta\\Delta G^\\ddagger = RT\\ln(\\text{ratio}) = ${ddg.toFixed(2)}$ kJ mol$^{-1}$.`
          ]
        };
      }
    },
    {
      id: "org-bicyclo", label: "Bicyclic names", lesson: "org-10",
      make() {
        const x = R(2, 4), y = R(1, x), z = R(0, y), n = x + y + z + 2;
        const stem = { 5: "pent", 6: "hex", 7: "hept", 8: "oct", 9: "non", 10: "dec", 11: "undec", 12: "dodec", 13: "tridec", 14: "tetradec", 4: "but" }[n];
        return {
          q: `A saturated bicyclic hydrocarbon has two bridgehead carbon atoms joined by three bridges containing ${z}, ${x} and ${y} carbon atoms. Write its systematic name.`,
          a: `bicyclo[${x}.${y}.${z}]${stem}ane`,
          steps: [
            `Bridge sizes, largest first: ${x}.${y}.${z}.`,
            `Total carbon atoms $= ${x} + ${y} + ${z} + 2 = ${n}$.`,
            `The name is bicyclo[${x}.${y}.${z}]${stem}ane.`
          ]
        };
      }
    },
    {
      id: "supra-dg", label: "Binding constant and ΔG°", lesson: "inter-01",
      make() {
        const p = R(2, 8), T = pick([278, 298, 310]), dg = -8.314 * T * p * Math.LN10 / 1000;
        return {
          q: `A host binds a guest with an association constant $K = 10^{${p}}$ (standard state 1 mol L$^{-1}$) at ${T} K. Calculate the standard free energy of binding. ($R = 8.314$ J K$^{-1}$ mol$^{-1}$.)`,
          a: `$\\Delta G^\\circ = ${dg.toFixed(1)}$ kJ mol$^{-1}$`,
          steps: [
            `$\\Delta G^\\circ = -RT\\ln K = -8.314\\times ${T}\\times ${p}\\times 2.303$.`,
            `$\\Delta G^\\circ = ${dg.toFixed(1)}$ kJ mol$^{-1}$.`
          ]
        };
      }
    },
    {
      id: "nano-scherrer", label: "Scherrer crystallite size", lesson: "inter-02",
      make() {
        const beta = pick([0.3, 0.4, 0.5, 0.8, 1.0]), th = pick([15, 18, 20, 22, 25]), rad = beta * Math.PI / 180, D = 0.9 * 0.154 / (rad * Math.cos(th * Math.PI / 180));
        return {
          q: `An X-ray diffraction peak measured with radiation of wavelength 0.154 nm appears at a Bragg angle $\\theta = ${th}^\\circ$ and has a width at half height of ${beta}$^\\circ$ (in $2\\theta$). Take $K = 0.9$ and calculate the crystallite size.`,
          a: `$D = ${D.toFixed(1)}$ nm`,
          steps: [
            `$\\beta = ${beta}\\times\\pi/180 = ${rad.toFixed(5)}$ rad.`,
            `$D = K\\lambda/(\\beta\\cos\\theta) = 0.9\\times 0.154/(${rad.toFixed(5)}\\times\\cos ${th}^\\circ)$.`,
            `$D = ${D.toFixed(1)}$ nm.`
          ]
        };
      }
    },
    {
      id: "env-cod", label: "Chemical oxygen demand", lesson: "inter-03",
      make() {
        const blank = pick([24, 25, 26]), used = R(3, 12), N = pick([0.05, 0.1, 0.25]), V = pick([20, 25, 50]), cod = used * N * 8000 / V;
        return {
          q: `A water sample of ${V} mL is digested with potassium dichromate. The excess dichromate needs ${blank - used} mL of ${N} N ferrous ammonium sulfate, while a blank needs ${blank} mL. Calculate the chemical oxygen demand in mg L$^{-1}$.`,
          a: `COD = ${+cod.toFixed(1)} mg L$^{-1}$`,
          steps: [
            `The volume equivalent to the oxygen used is $${blank} - ${blank - used} = ${used}$ mL.`,
            `COD $= ${used}\\times ${N}\\times 8000/${V} = ${+cod.toFixed(1)}$ mg L$^{-1}$.`
          ]
        };
      }
    },
    {
      id: "env-bod", label: "Biochemical oxygen demand", lesson: "inter-03",
      make() {
        const v = pick([3, 5, 6, 10, 15]), di = pick([8, 8.5, 9]), used = pick([2, 3, 4, 5]), f = 300 / v;
        return {
          q: `A waste water sample of ${v} mL is diluted to 300 mL with aerated water. The dissolved oxygen is ${di} mg L$^{-1}$ at the start and ${di - used} mg L$^{-1}$ after 5 days at 20 °C. Ignore the blank correction and calculate the BOD.`,
          a: `BOD = ${used * f} mg L$^{-1}$`,
          steps: [
            `Dilution factor $= 300/${v} = ${f}$.`,
            `BOD $= (${di} - ${di - used})\\times ${f} = ${used * f}$ mg L$^{-1}$.`
          ]
        };
      }
    },
    {
      id: "green-ae", label: "Atom economy", lesson: "inter-04",
      make() {
        const [text, m, r] = pick([["ethanol (46 g mol$^{-1}$) is dehydrated to ethene (28 g mol$^{-1}$)", 28, 46], ["benzaldehyde (106 g mol$^{-1}$) reacts with Ph$_3$P=CH$_2$ (276 g mol$^{-1}$) to give styrene (104 g mol$^{-1}$)", 104, 382], ["2-bromopropane (123 g mol$^{-1}$) reacts with KOH (56 g mol$^{-1}$) to give propene (42 g mol$^{-1}$)", 42, 179], ["butan-1-ol (74 g mol$^{-1}$) reacts with HBr (81 g mol$^{-1}$) to give 1-bromobutane (137 g mol$^{-1}$)", 137, 155], ["butadiene (54 g mol$^{-1}$) reacts with ethene (28 g mol$^{-1}$) to give cyclohexene (82 g mol$^{-1}$)", 82, 82]]);
        const ae = 100 * m / r;
        return {
          q: `In a synthesis, ${text}. Calculate the atom economy of the reaction.`,
          a: `${ae.toFixed(1)} %`,
          steps: [
            `The total molar mass of the reactants is ${r} g mol$^{-1}$.`,
            `Atom economy $= ${m}/${r}\\times 100 = ${ae.toFixed(1)}$ %.`
          ]
        };
      }
    }
  );

  // ---------- Engine ----------
  const GEN = {};
  // A few texts mark emphasis as **word** or *cis*; turn those into HTML (math such as \pi^* is left alone).
  const md = (t) => t.replace(/\*\*([A-Za-z -]+)\*\*/g, "<b>$1</b>").replace(/(^|[^\^\\_A-Za-z{])\*(cis|trans|meso|endo|exo|syn|anti)\*/g, "$1<i>$2</i>");
  for (const g of LIST) GEN[g.id] = { lesson: g.lesson, name: g.label, make: () => { const r = g.make(); return { prompt: md(r.q), steps: [...r.steps, `Answer: ${r.a}`].map(md), ans: md(r.a) }; } };
  // ---------- Calculus & Differential Equations (module 11, shared from Physics) ----------
  {
  const sig = (x) => {
    if (x === 0) return "0";
    const ax = Math.abs(x);
    if (ax >= 0.01 && ax < 1e4) return `${Number(x.toPrecision(3))}`;
    let e = Math.floor(Math.log10(ax)), m = Number((ax / 10 ** e).toPrecision(3));
    if (m >= 10) { m = Number((m / 10).toPrecision(3)); e += 1; }
    return `${x < 0 ? "-" : ""}${m}\\times10^{${e}}`;
  };
  const sigEq = (x) => (Number(x.toPrecision(3)) === x ? `= ${sig(x)}` : `\\approx ${sig(x)}`);
  const W = (lesson, key, name, make) => { GEN[key] = { lesson, name, make }; };
  const out = (v, prompt, ...steps) => ({ v, prompt, steps: steps.filter(Boolean) });
  const n3 = (x) => sig(x);
  const eq = (x) => sigEq(x);
  // Calculus, chapter 11
  W("cal-11b", "chainpow", "Chain rule at a point", () => {
    const a = R(1, 4), b = R(1, 5), n = R(3, 5), ans = n * (a + b) ** (n - 1) * 2 * a;
    return out({ a, b, n, ans }, `Given $y = (${a === 1 ? "" : a}x^2 + ${b})^{${n}}$, find $\\dfrac{dy}{dx}$ at $x = 1$.`,
      `$y' = ${n}(${a === 1 ? "" : a}x^2 + ${b})^{${n - 1}}\\cdot ${2 * a}x$.`, `At $x = 1$: $${n}\\cdot ${a + b}^{${n - 1}}\\cdot ${2 * a}$.`, `Answer: $${ans}$.`);
  });
  W("cal-11b", "prodzero", "Product rule at x = 0", () => {
    const k = R(2, 9), c = R(1, 9), m = R(1, 9), ans = k * c + m;
    return out({ k, c, m, ans }, `Given $y = e^{${k}x}(${m}x + ${c})$, find $\\dfrac{dy}{dx}$ at $x = 0$.`,
      `$y' = ${k}e^{${k}x}(${m}x + ${c}) + ${m}e^{${k}x}$.`, `At $x = 0$: $${k}\\cdot${c} + ${m}$.`, `Answer: $${ans}$.`);
  });
  W("cal-11d", "implicitslope", "Slope of an implicit curve", () => {
    const x = R(1, 5), y = R(1, 5), a = R(1, 5), c = x * x + a * x * y + y * y, ans = -(2 * x + a * y) / (a * x + 2 * y);
    return out({ x, y, a, ans }, `The curve $x^2 + ${a === 1 ? "" : a}xy + y^2 = ${c}$ passes through the point $(${x}, ${y})$. Find $\\dfrac{dy}{dx}$ there.`,
      `$2x + ${a === 1 ? "" : a}(y + xy') + 2yy' = 0$.`, `$y' = -\\dfrac{2x + ${a === 1 ? "" : a}y}{${a === 1 ? "" : a}x + 2y}$.`, `Answer: $y' = -\\dfrac{${2 * x + a * y}}{${a * x + 2 * y}} ${eq(ans)}$.`);
  });
  W("cal-11d", "paramslope", "Parametric derivative", () => {
    const m = R(2, 5), n = R(2, 5), t = R(1, 3), ans = (n * t ** (n - 1)) / (m * t ** (m - 1));
    return out({ m, n, t, ans }, `A curve is given by $x = t^{${m}} + 1$ and $y = t^{${n}} - 2$. Find $\\dfrac{dy}{dx}$ at $t = ${t}$.`,
      `$dx/dt = ${m}t^{${m - 1}}$ and $dy/dt = ${n}t^{${n - 1}}$.`, `At $t = ${t}$: $\\dfrac{${n * t ** (n - 1)}}{${m * t ** (m - 1)}}$.`, `Answer: $\\dfrac{dy}{dx} ${eq(ans)}$.`);
  });

  // Calculus, chapter 19
  W("cal-19a", "linpower", "Integral of a linear power", () => {
    const a = R(2, 6), b = R(1, 9), n = R(2, 6), ans = a * (n + 1);
    return out({ a, b, n, ans }, `Given $\\displaystyle\\int (${a}x + ${b})^{${n}}\\,dx = \\dfrac{(${a}x + ${b})^{${n + 1}}}{k} + C$, find $k$.`,
      `$\\int f(ax+b)\\,dx = F(ax+b)/a$.`, `$k = ${a}\\times${n + 1}$.`, `Answer: $k = ${ans}$.`);
  });
  W("cal-19c", "atanform", "Inverse tangent form", () => {
    const p = R(2, 6), q = R(1, 7), ans = 1 / (p * q);
    return out({ p, q, ans }, `Given $\\displaystyle\\int \\dfrac{dx}{${p * p}x^2 + ${q * q}} = k\\tan^{-1}\\left(\\dfrac{${p}x}{${q}}\\right) + C$, find $k$.`,
      `Put $t = ${p}x$, so $dx = dt/${p}$.`, `$\\dfrac1{${p}}\\int\\dfrac{dt}{t^2 + ${q * q}} = \\dfrac{1}{${p}\\times${q}}\\tan^{-1}\\dfrac{t}{${q}}$.`, `Answer: $k = \\dfrac{1}{${p * q}}$.`);
  });
  W("cal-19d", "byparts", "By parts with an exponential", () => {
    const k = R(2, 6), ans = 1 / (k * k);
    return out({ k, ans }, `Given $\\displaystyle\\int x e^{${k}x}\\,dx = m\\,(${k}x - 1)e^{${k}x} + C$, find $m$.`,
      `$\\int xe^{${k}x}dx = \\dfrac{x e^{${k}x}}{${k}} - \\dfrac{e^{${k}x}}{${k * k}}$.`, `Answer: $m = \\dfrac{1}{${k * k}}$.`);
  });
  W("cal-19e", "coverup", "Partial fractions by cover-up", () => {
    const a = R(1, 5), b = R(1, 5) + 5, p = R(1, 6), q = R(1, 9), ans = (p * a + q) / (a - b);
    return out({ a, b, p, q, ans }, `Given $\\dfrac{${p === 1 ? "" : p}x + ${q}}{(x - ${a})(x - ${b})} = \\dfrac{A}{x - ${a}} + \\dfrac{B}{x - ${b}}$, find $A$.`,
      `Cover $(x - ${a})$ and put $x = ${a}$.`, `$A = \\dfrac{${p * a + q}}{${a} - ${b}}$.`, `Answer: $A = -\\dfrac{${p * a + q}}{${b - a}} ${eq(ans)}$.`);
  });

  // Calculus, chapter 20
  W("cal-20a", "defpoly", "Definite integral of a polynomial", () => {
    const p = R(1, 5), q = R(1, 9), b = R(2, 6), ans = p * b * b * b + q * b;
    return out({ p, q, b, ans }, `Evaluate $\\displaystyle\\int_0^{${b}} (${3 * p}x^2 + ${q})\\,dx$.`,
      `$F = ${p === 1 ? "" : p}x^3 + ${q}x$.`, `$F(${b}) - F(0) = ${p}\\times${b * b * b} + ${q}\\times${b}$.`, `Answer: $${ans}$.`);
  });
  W("cal-20c", "splitmod", "Integral of a modulus", () => {
    const c = R(1, 6), b = c + R(1, 6), ans = (c * c + (b - c) * (b - c)) / 2;
    return out({ c, b, ans }, `Evaluate $\\displaystyle\\int_0^{${b}} |x - ${c}|\\,dx$.`,
      `The sign changes at $x = ${c}$, giving two triangles.`, `$\\tfrac12(${c})^2 + \\tfrac12(${b - c})^2$.`, `Answer: $${n3(ans)}$.`);
  });
  W("cal-20d", "seriesint", "A series as an integral", () => {
    const k = R(2, 8), ans = 1 / (k + 1);
    return out({ k, ans }, `Find $\\displaystyle\\lim_{n\\to\\infty} \\dfrac{1^{${k}} + 2^{${k}} + \\dots + n^{${k}}}{n^{${k + 1}}}$.`,
      `This is $\\dfrac1n\\sum (r/n)^{${k}}$.`, `$\\int_0^1 x^{${k}}\\,dx$.`, `Answer: $\\dfrac{1}{${k + 1}}$.`);
  });

  // Calculus, chapter 22
  W("cal-22b", "sepcircle", "Separable equation with a condition", () => {
    const [p, q, r] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25], [9, 12, 15]][R(0, 5)];
    return out({ p, q, r, ans: q }, `The function $y \\gt 0$ satisfies $\\dfrac{dy}{dx} = -\\dfrac{x}{y}$ with $y(0) = ${r}$. Find $y(${p})$.`,
      `$y\\,dy = -x\\,dx$, so $x^2 + y^2 = ${r * r}$.`, `$y^2 = ${r * r} - ${p * p} = ${q * q}$.`, `Answer: $${q}$.`);
  });
  W("cal-22d", "linpart", "Particular part of a linear equation", () => {
    const n = R(1, 5), m = R(1, 5), ans = 1 / (m + n);
    return out({ n, m, ans }, `The equation $x\\dfrac{dy}{dx} + ${n === 1 ? "" : n}y = x^{${m}}$ has solution $y = k x^{${m}} + C x^{-${n}}$ for $x \\gt 0$. Find $k$.`,
      `Standard form: $y' + \\dfrac{${n}}{x}y = x^{${m - 1}}$, with $\\mu = x^{${n}}$.`, `$x^{${n}}y = \\int x^{${m + n - 1}}dx + C$.`, `Answer: $k = \\dfrac{1}{${m + n}}$.`);
  });
  W("cal-22e", "cooling", "Newton's law of cooling", () => {
    const s = R(2, 6) * 5, D = 16 * R(2, 6), T = R(2, 10), n = R(2, 4), ans = s + D / Math.pow(2, n);
    return out({ s, D, T, n, ans }, `A body at $${s + D}^\\circ$C is placed in surroundings at $${s}^\\circ$C. It cools to $${s + D / 2}^\\circ$C in $${T}$ minutes. Find its temperature after $${n * T}$ minutes.`,
      `The excess $${D}$ halves every $${T}$ minutes.`, `After $${n}$ halvings the excess is $${D}/${Math.pow(2, n)} = ${D / Math.pow(2, n)}$.`, `Answer: $${n3(ans)}^\\circ$C.`);
  });

  }
  window.GYM_GEN = GEN; // exposed for testing
  const defaultLesson = LIST[0].lesson;
  const started = () => {
    const LS = HUB.S.lessons || {};
    const ids = new Set(Object.keys(GEN).map((k) => GEN[k].lesson).filter((id) => LS[id] && (LS[id].finished || LS[id].max > 0)));
    if (!ids.size) ids.add(defaultLesson);
    return Object.keys(GEN).filter((k) => ids.has(GEN[k].lesson));
  };
  // Mixed mode: pick a started lesson first (equal chance each), then a type within it, avoiding recent types.
  const recent = [];
  const pickMixed = () => {
    const keys = started(), byLesson = {};
    for (const k of keys) (byLesson[GEN[k].lesson] = byLesson[GEN[k].lesson] || []).push(k);
    const lessons = Object.keys(byLesson), avoid = recent.slice(-Math.min(3, keys.length - 1));
    let k;
    for (let tries = 0; tries < 20; tries++) { k = pick(byLesson[pick(lessons)]); if (!avoid.includes(k)) break; }
    recent.push(k); if (recent.length > 5) recent.shift();
    return k;
  };
  window.GYM_PICK_MIXED = pickMixed;

  // One problem in `area`, with line-by-line solution and self-rating. Used by the Gym page and by lessons.
  const render = (area, k, rated) => {
    const pr = GEN[k].make();
    area.innerHTML = `<div class="try"><span class="tagline">✍️ ${GEN[k].name}: solve on paper first</span><div>${pr.prompt}</div>
      <div class="walk">${pr.steps.map((s) => `<div class="ln">${s}</div>`).join("")}</div>
      <div class="walkctl rategym" style="display:none"><span class="stepcount">How did you do?</span>
        <button class="btn good" data-r="r">✓ Got it right</button><button class="btn bad" data-r="w">✗ Slipped somewhere</button></div></div>`;
    HUB.math(area);
    if (HUB.chem) HUB.chem(area);
    const walk = area.querySelector(".walk");
    setupWalk(walk);
    const lines = walk.querySelectorAll(".ln");
    const obs = new MutationObserver(() => { if (![...lines].some((l) => l.classList.contains("hid"))) area.querySelector(".rategym").style.display = "flex"; });
    lines.forEach((l) => obs.observe(l, { attributes: true }));
    area.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => {
      const g = (HUB.S.gym = HUB.S.gym || {}); g[k] = g[k] || { r: 0, w: 0 }; g[k][b.dataset.r]++; HUB.markActive(); HUB.save(); rated();
    }));
  };
  window.GYM_RENDER = render;

  if (typeof document === "undefined") return;
  document.addEventListener("DOMContentLoaded", () => {
    const sel = document.getElementById("type"), area = document.getElementById("problem"), statEl = document.getElementById("gymstats");
    if (!sel || !area) return;
    const groups = (window.LESSONS || []).filter((l) => Object.values(GEN).some((g) => g.lesson === l.id));
    sel.innerHTML = `<option value="mixed">🔀 Mixed: every lesson you've started (best for memory)</option>` +
      groups.map((l) => `<optgroup label="Lesson ${l.n} · ${l.title}">` +
        Object.entries(GEN).filter(([, g]) => g.lesson === l.id).map(([k, g]) => `<option value="${k}">${g.name}</option>`).join("") + `</optgroup>`).join("");
    const qpType = new URLSearchParams(location.search).get("type");
    if (qpType && GEN[qpType]) sel.value = qpType;
    const G = () => (HUB.S.gym = HUB.S.gym || {});
    function showStats() {
      const g = G(); const rows = Object.entries(GEN).map(([k, x]) => { const s = g[k] || { r: 0, w: 0 }; return { k, name: x.name, ...s, n: s.r + s.w }; });
      const tot = rows.reduce((a, b) => a + b.n, 0), right = rows.reduce((a, b) => a + b.r, 0);
      const weak = rows.filter((r) => r.n >= 2).sort((a, b) => a.r / a.n - b.r / b.n)[0];
      statEl.innerHTML = `<div class="stats"><div><b>${tot}</b>problems solved</div><div><b>${tot ? Math.round((100 * right) / tot) : 0}%</b>right first time</div><div><b>${HUB.streak()} 🔥</b>day streak</div></div>` +
        (weak && weak.r / weak.n < 0.8 ? `<p>Weakest spot: <b>${weak.name}</b> (${weak.r}/${weak.n}). <a href="#" id="drill">Drill it →</a></p>` : "") +
        `<table><tr><th>Type</th><th>Right</th><th>Slipped</th></tr>${rows.map((r) => `<tr><td>${r.name}</td><td>${r.r}</td><td>${r.w}</td></tr>`).join("")}</table>`;
      const dr = document.getElementById("drill"); if (dr) dr.onclick = (e) => { e.preventDefault(); sel.value = weak.k; newProblem(); };
      HUB.math(statEl);
    }
    function newProblem() {
      const k = sel.value === "mixed" ? pickMixed() : sel.value;
      const pr = GEN[k].make(); cur = k;
      render(area, k, () => { showStats(); newProblem(); });
    }
    document.getElementById("newp").onclick = newProblem;
    sel.onchange = newProblem;
    newProblem(); showStats();
  });
})();
