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
  const jn = (parts) => parts.map((p) => p).join(" + ");

  const LIST = [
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
          { qn: [1, 2, 3], sum: 14, deg: 6 }
        ];
        const c = cases[Math.floor(Math.random() * cases.length)];
        return {
          q: `A particle is confined to a three-dimensional cubic box. Find the energy (in units of $E_0 = \\frac{h^2}{8mL^2}$) and the degeneracy of the level that contains the state $(n_x, n_y, n_z) = (${c.qn.join(", ")})$.`,
          a: `$E = ${c.sum} E_0$, degeneracy $= ${c.deg}$`,
          steps: [
            `$n_x^2 + n_y^2 + n_z^2 = ${c.qn[0]}^2 + ${c.qn[1]}^2 + ${c.qn[2]}^2 = ${c.sum}$, so $E = ${c.sum} E_0$.`,
            `Count distinct permutations of $(${c.qn.join(", ")})$: there are ${c.deg}.`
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
        const e1m = { 0.5: 1504, 1: 376, 2: 94 }[L]; // E1 in thousandths of an eV (exact)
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
        const o = orbitals[Math.floor(Math.random() * orbitals.length)];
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
      id: "qc-slater",
      label: "Slater's rules: Z* for 4s and 3d",
      lesson: "qchem-04",
      make() {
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
        const lv = xs.map((x, i) => `$x_${i + 1} = ${x.toFixed(4)}$`).join(", ");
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
    // ---------- spec-03 ----------
    {
      id: "spec-rot-trans",
      label: "Rotational transition wavenumber",
      lesson: "spec-03",
      make() {
        const B = R(2, 12);
        const J = R(0, 4);
        const nu = 2 * B * (J + 1);
        return {
          q: `A linear diatomic molecule has rotational constant $B = ${B}\\text{ cm}^{-1}$. At what wavenumber does the $J = ${J} \\to ${J + 1}$ rotational absorption line appear?`,
          a: `$${nu}\\text{ cm}^{-1}$`,
          steps: [
            `For a rigid rotor, $\\bar{\\nu}_{J \\to J+1} = 2B(J + 1)$.`,
            `$\\bar{\\nu}_{${J} \\to ${J + 1}} = 2(${B})(${J} + 1) = ${nu}\\text{ cm}^{-1}$.`
          ]
        };
      }
    },
    // ---------- inorg-01 ----------
    {
      id: "inorg-vsepr",
      label: "VSEPR shape & steric number",
      lesson: "inorg-01",
      make() {
        const cases = [
          { f: "\\mathrm{ClF_3}", sn: 5, lp: 2, g: "T-shaped" },
          { f: "\\mathrm{SF_4}", sn: 5, lp: 1, g: "see-saw" },
          { f: "\\mathrm{XeF_4}", sn: 6, lp: 2, g: "square planar" },
          { f: "\\mathrm{BrF_5}", sn: 6, lp: 1, g: "square pyramidal" },
          { f: "\\mathrm{I_3^-}", sn: 5, lp: 3, g: "linear" },
          { f: "\\mathrm{XeF_2}", sn: 5, lp: 3, g: "linear" }
        ];
        const c = pick(cases);
        return {
          q: `Determine the steric number and molecular geometry of $${c.f}$.`,
          a: `SN $= ${c.sn}$, ${c.g}`,
          steps: [
            `Steric number $\\text{SN} = ${c.sn}$ with ${c.lp} lone pair(s) on the central atom.`,
            `Removing ${c.lp} lone-pair position(s) gives a <b>${c.g}</b> geometry.`
          ]
        };
      }
    },
    // ---------- inorg-02 ----------
    {
      id: "inorg-wade",
      label: "Wade's rules borane classification",
      lesson: "inorg-02",
      make() {
        const n = R(5, 10);
        const types = [
          { c: 2, name: "closo", sep: n + 1 },
          { c: 4, name: "nido", sep: n + 2 },
          { c: 6, name: "arachno", sep: n + 3 }
        ];
        const t = pick(types);
        return {
          q: `Classify the borane anion $[\\mathrm{B_{${n}}H_{${n}}}]^{${t.c}-}$ using Wade's rules.`,
          a: `${t.name} ($${t.sep}$ SEPs)`,
          steps: [
            `Total valence $e^- = 3(${n}) + ${n} + ${t.c} = ${4 * n + t.c}$.`,
            `Subtract $2n = ${2 * n}$ for radial B–H bonds: skeletal $e^- = ${2 * n + t.c}$, so $\\text{SEPs} = ${t.sep}$.`,
            `Since $n = ${n}$ and $\\text{SEPs} = n + ${t.sep - n}$, the structure is <b>${t.name}</b>.`
          ]
        };
      }
    },
    // ---------- coord-01 ----------
    {
      id: "coord-cfse",
      label: "Octahedral CFSE",
      lesson: "coord-01",
      make() {
        const cases = [
          { d: 3, spin: "high-spin", t2g: 3, eg: 0, cfse: "-1.2" },
          { d: 4, spin: "high-spin", t2g: 3, eg: 1, cfse: "-0.6" },
          { d: 5, spin: "high-spin", t2g: 3, eg: 2, cfse: "0.0" },
          { d: 6, spin: "low-spin", t2g: 6, eg: 0, cfse: "-2.4" },
          { d: 7, spin: "high-spin", t2g: 5, eg: 2, cfse: "-0.8" },
          { d: 8, spin: "high-spin", t2g: 6, eg: 2, cfse: "-1.2" }
        ];
        const c = pick(cases);
        return {
          q: `Calculate the Crystal Field Stabilization Energy (CFSE, in $\\Delta_o$, ignoring pairing energy) for a ${c.spin} $d^{${c.d}}$ octahedral complex.`,
          a: `$${c.cfse}\\Delta_o$`,
          steps: [
            `Configuration: $t_{2g}^{${c.t2g}} e_g^{${c.eg}}$.`,
            `$\\text{CFSE} = ${c.t2g}(-0.4\\Delta_o) + ${c.eg}(+0.6\\Delta_o) = ${c.cfse}\\Delta_o$.`
          ]
        };
      }
    },
    // ---------- coord-02 ----------
    {
      id: "coord-18e",
      label: "18-electron rule & M–M bonds",
      lesson: "coord-02",
      make() {
        const cases = [
          { f: "\\mathrm{Mn_2(CO)_{10}}", n: 2, ve: 34, b: 1 },
          { f: "\\mathrm{Fe_2(CO)_9}", n: 2, ve: 34, b: 1 },
          { f: "\\mathrm{Co_2(CO)_8}", n: 2, ve: 34, b: 1 },
          { f: "\\mathrm{Fe_3(CO)_{12}}", n: 3, ve: 48, b: 3 },
          { f: "\\mathrm{Co_4(CO)_{12}}", n: 4, ve: 60, b: 6 }
        ];
        const c = pick(cases);
        return {
          q: `Using the 18-electron rule, find the total number of M–M bonds in $${c.f}$.`,
          a: `$${c.b}$`,
          steps: [
            `Total valence electrons $= ${c.ve}$.`,
            `Electrons needed for ${c.n} independent $18\\ e^-$ centers $= 18 \\times ${c.n} = ${18 * c.n}$.`,
            `Number of M–M bonds $= \\dfrac{${18 * c.n} - ${c.ve}}{2} = ${c.b}$.`
          ]
        };
      }
    },
    // ---------- org-01 ----------
    {
      id: "org-huckel",
      label: "Hückel aromaticity",
      lesson: "org-01",
      make() {
        const cases = [
          { f: "\\mathrm{C_5H_5^-}", pi: 6, res: "aromatic" },
          { f: "\\mathrm{C_5H_5^+}", pi: 4, res: "antiaromatic" },
          { f: "\\mathrm{C_7H_7^+}", pi: 6, res: "aromatic" },
          { f: "\\mathrm{C_3H_3^+}", pi: 2, res: "aromatic" },
          { f: "\\mathrm{C_4H_4}", pi: 4, res: "antiaromatic" }
        ];
        const c = pick(cases);
        return {
          q: `Classify the planar cyclic conjugated species $${c.f}$ as aromatic or antiaromatic.`,
          a: `${c.res}`,
          steps: [
            `Count $\\pi$ electrons: $${c.pi}\\ \\pi\\ e^-$.`,
            `$${c.pi}$ fits $${c.res === "aromatic" ? "4n + 2" : "4n"}$ $\\implies$ <b>${c.res}</b>.`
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
    // ---------- ospec-02 ----------
    {
      id: "ospec-wh",
      label: "Woodward–Hoffmann electrocyclic rule",
      lesson: "ospec-02",
      make() {
        const cases = [
          { pi: 4, cond: "thermal (\\Delta)", mode: "conrotatory" },
          { pi: 4, cond: "photochemical (h\\nu)", mode: "disrotatory" },
          { pi: 6, cond: "thermal (\\Delta)", mode: "disrotatory" },
          { pi: 6, cond: "photochemical (h\\nu)", mode: "conrotatory" }
        ];
        const c = pick(cases);
        return {
          q: `Predict the stereochemical mode (conrotatory or disrotatory) for an electrocyclic ring closure of a $${c.pi}\\pi$-electron polyene under $${c.cond}$ conditions.`,
          a: `${c.mode}`,
          steps: [
            `A $${c.pi}\\pi$ system has $${c.pi === 4 ? "4n" : "4n+2"}$ electrons.`,
            `Under $${c.cond}$, Woodward–Hoffmann rules predict a <b>${c.mode}</b> ring closure.`
          ]
        };
      }
    }
  ];

  function sg2(x) { return x < 0 ? `(${x})` : `${x}`; }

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

  // ---------- Engine ----------
  const GEN = {};
  for (const g of LIST) GEN[g.id] = { lesson: g.lesson, name: g.label, make: () => { const r = g.make(); return { prompt: r.q, steps: [...r.steps, `Answer: ${r.a}`], ans: r.a }; } };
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

  if (typeof document === "undefined") return;
  document.addEventListener("DOMContentLoaded", () => {
    const sel = document.getElementById("type"), area = document.getElementById("problem"), statEl = document.getElementById("gymstats");
    if (!sel || !area) return;
    const groups = (window.LESSONS || []).filter((l) => Object.values(GEN).some((g) => g.lesson === l.id));
    sel.innerHTML = `<option value="mixed">🔀 Mixed: every lesson you've started (best for memory)</option>` +
      groups.map((l) => `<optgroup label="Lesson ${l.n} · ${l.title}">` +
        Object.entries(GEN).filter(([, g]) => g.lesson === l.id).map(([k, g]) => `<option value="${k}">${g.name}</option>`).join("") + `</optgroup>`).join("");
    const G = () => (HUB.S.gym = HUB.S.gym || {});
    let cur;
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
      area.innerHTML = `<div class="try"><span class="tagline">✍️ ${GEN[k].name}: solve on paper first</span><div>${pr.prompt}</div>
        <div class="walk">${pr.steps.map((s) => `<div class="ln">${s}</div>`).join("")}</div>
        <div class="walkctl" id="rategym" style="display:none"><span class="stepcount">How did you do?</span>
          <button class="btn good" data-r="r">✓ Got it right</button><button class="btn bad" data-r="w">✗ Slipped somewhere</button></div></div>`;
      HUB.math(area);
      const walk = area.querySelector(".walk");
      setupWalk(walk);
      const lines = walk.querySelectorAll(".ln");
      const obs = new MutationObserver(() => { if (![...lines].some((l) => l.classList.contains("hid"))) area.querySelector("#rategym").style.display = "flex"; });
      lines.forEach((l) => obs.observe(l, { attributes: true }));
      area.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => {
        const g = G(); g[cur] = g[cur] || { r: 0, w: 0 }; g[cur][b.dataset.r]++; HUB.markActive(); HUB.save(); showStats(); newProblem();
      }));
    }
    document.getElementById("newp").onclick = newProblem;
    sel.onchange = newProblem;
    newProblem(); showStats();
  });
})();
