// Part A (General Aptitude), taken from the physics hub. opts[0] is correct; the engine shuffles.
(() => {
  const r = String.raw;
  const G = (window.MOCK_GEN = []);
  const add = (id, sec, mod, lesson, topic, make) => G.push({ id, sec, mod, lesson, topic, make });
  const n3 = (x) => {
    const s = Number(x.toPrecision(3));
    return Math.abs(s) >= 1e4 || (s !== 0 && Math.abs(s) < 1e-2) ? x.toExponential(2).replace(/e\+?(-?\d+)/, r`\times10^{` + "$1}") : String(s);
  };
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const fr = (a, b) => { const g = gcd(a, b) || 1; a /= g; b /= g; return b === 1 ? String(a) : `\\dfrac{${a}}{${b}}`; };
  // Four different options from a correct one and candidate distractors.
  const four = (correct, wrong) => {
    const out = [correct];
    for (const w of wrong) if (out.length < 4 && !out.includes(w)) out.push(w);
    if (out.length < 4) throw new Error("too few distinct options: " + correct);
    return out;
  };
  const M = (s) => `$${s}$`;

  window.MOCK_APT = [
 {
  "id": "apt-A01",
  "sec": "A",
  "mod": 0,
  "topic": "Work & Pipes",
  "q": "Pipe A fills a tank in $4\\text{ h}$, pipe B fills it in $6\\text{ h}$, and an outlet pipe C empties the full tank in $12\\text{ h}$. If all three are opened together, how long will it take to fill the tank?",
  "sol": "Net filling rate $= \\frac{1}{4} + \\frac{1}{6} - \\frac{1}{12} = \\frac{3 + 2 - 1}{12} = \\frac{4}{12} = \\frac{1}{3}$ tank/h. Hence time $= 3\\text{ h}$.",
  "opts": [
   "$3\\text{ h}$",
   "$2\\text{ h}$",
   "$3.5\\text{ h}$",
   "$4\\text{ h}$"
  ]
 },
 {
  "id": "apt-A02",
  "sec": "A",
  "mod": 0,
  "topic": "Speed & Distance",
  "q": "A car travels from P to Q at $40\\text{ km/h}$ and returns from Q to P at $60\\text{ km/h}$. What is its average speed for the whole round trip?",
  "sol": "Over equal distances, average speed is the harmonic mean: $\\dfrac{2 v_1 v_2}{v_1 + v_2} = \\dfrac{2(40)(60)}{40+60} = \\dfrac{4800}{100} = 48\\text{ km/h}$.",
  "opts": [
   "$48\\text{ km/h}$",
   "$50\\text{ km/h}$",
   "$52\\text{ km/h}$",
   "$45\\text{ km/h}$"
  ]
 },
 {
  "id": "apt-A03",
  "sec": "A",
  "mod": 0,
  "topic": "Percentages",
  "q": "The radius of a sphere is increased by $10\\%$. By what percentage does its volume increase?",
  "sol": "$V \\propto r^3$, so $V'/V = (1.1)^3 = 1.331$, a $33.1\\%$ increase.",
  "opts": [
   "$33.1\\%$",
   "$30\\%$",
   "$31\\%$",
   "$21\\%$"
  ]
 },
 {
  "id": "apt-A04",
  "sec": "A",
  "mod": 0,
  "topic": "Clocks",
  "q": "What is the smaller angle between the hour and minute hands of a clock at $3:40$?",
  "sol": "$\\theta = |30H - 5.5M| = |30(3) - 5.5(40)| = |90 - 220| = 130^\\circ$.",
  "opts": [
   "$130^\\circ$",
   "$120^\\circ$",
   "$140^\\circ$",
   "$150^\\circ$"
  ]
 },
 {
  "id": "apt-A05",
  "sec": "A",
  "mod": 0,
  "topic": "Combinatorics",
  "q": "How many distinct $4$-letter words (with or without meaning) can be formed using the letters of the word $\\text{PHYSICS}$ if each letter is used at most once per word (ignoring repetition of S, i.e., from $\\text{P,H,Y,S,I,C}$)?",
  "sol": "From $6$ distinct letters $\\{\\text{P,H,Y,S,I,C}\\}$, the number of $4$-letter permutations is $^6P_4 = 6\\times 5\\times 4\\times 3 = 360$.",
  "opts": [
   "$360$",
   "$120$",
   "$240$",
   "$720$"
  ]
 },
 {
  "id": "apt-A06",
  "sec": "A",
  "mod": 0,
  "topic": "Probability",
  "q": "Two fair dice are thrown simultaneously. What is the probability that the sum of the two numbers is a prime number?",
  "sol": "Prime sums possible: $2$ (1 way), $3$ (2 ways), $5$ (4 ways), $7$ (6 ways), $11$ (2 ways). Total $= 1+2+4+6+2 = 15$ out of $36$, so $P = 15/36 = 5/12$.",
  "opts": [
   "$\\frac{5}{12}$",
   "$\\frac{7}{12}$",
   "$\\frac{1}{2}$",
   "$\\frac{13}{36}$"
  ]
 },
 {
  "id": "apt-A07",
  "sec": "A",
  "mod": 0,
  "topic": "Number Series",
  "q": "Find the next number in the sequence: $2,\\ 6,\\ 12,\\ 20,\\ 30,\\ 42,\\ ?$",
  "sol": "Terms are $n(n+1)$ for $n = 1, 2, 3, 4, 5, 6$: next is $7\\times 8 = 56$ (or differences $4,6,8,10,12,14$).",
  "opts": [
   "$56$",
   "$52$",
   "$54$",
   "$60$"
  ]
 },
 {
  "id": "apt-A08",
  "sec": "A",
  "mod": 0,
  "topic": "Venn Diagrams",
  "q": "In a class of $60$ students, $35$ like Quantum Mechanics, $30$ like Electromagnetism, and $10$ like neither. How many students like both?",
  "sol": "$|Q \\cup E| = 60 - 10 = 50$. By inclusion–exclusion, $|Q \\cap E| = 35 + 30 - 50 = 15$.",
  "opts": [
   "$15$",
   "$5$",
   "$10$",
   "$20$"
  ]
 },
 {
  "id": "apt-A09",
  "sec": "A",
  "mod": 0,
  "topic": "Geometry",
  "q": "A wire of length $44\\text{ cm}$ is bent first into a circle and then into a square. What is the ratio of the area of the circle to the area of the square? (Take $\\pi = 22/7$.)",
  "sol": "Circle: $2\\pi r = 44 \\implies r = 7\\text{ cm}$, $A_c = \\pi r^2 = 154\\text{ cm}^2$. Square: side $= 44/4 = 11\\text{ cm}$, $A_s = 121\\text{ cm}^2$. Ratio $= 154/121 = 14/11$.",
  "opts": [
   "$14 : 11$",
   "$11 : 14$",
   "$4 : \\pi$",
   "$7 : 11$"
  ]
 },
 {
  "id": "apt-A10",
  "sec": "A",
  "mod": 0,
  "topic": "Pigeonhole Principle",
  "q": "A bag contains $5$ red, $7$ blue, and $9$ green balls. What is the minimum number of balls you must draw blindfolded to be guaranteed at least $3$ balls of the same colour?",
  "sol": "Worst case without $3$ of any colour: $2$ red $+ 2$ blue $+ 2$ green $= 6$ balls. The $7$th ball guarantees $3$ of one colour.",
  "opts": [
   "$7$",
   "$4$",
   "$6$",
   "$9$"
  ]
 },
 {
  "id": "apt-A11",
  "sec": "A",
  "mod": 0,
  "topic": "Calendar / Remainders",
  "q": "What is the remainder when $2^{100}$ is divided by $7$?",
  "sol": "$2^3 = 8 \\equiv 1 \\pmod 7$. Since $100 = 3(33) + 1$, $2^{100} = (2^3)^{33}\\cdot 2 \\equiv 1^{33}\\cdot 2 = 2 \\pmod 7$.",
  "opts": [
   "$2$",
   "$1$",
   "$4$",
   "$6$"
  ]
 },
 {
  "id": "apt-A12",
  "sec": "A",
  "mod": 0,
  "topic": "Averages",
  "q": "The average of $5$ consecutive odd numbers is $27$. What is the product of the first and the last of these numbers?",
  "sol": "The middle (3rd) number is $27$, so the numbers are $23, 25, 27, 29, 31$. Product $= 23 \\times 31 = 713$.",
  "opts": [
   "$713$",
   "$725$",
   "$729$",
   "$697$"
  ]
 },
 {
  "id": "apt-A13",
  "sec": "A",
  "mod": 0,
  "topic": "Boats & Streams",
  "q": "A boat goes $24\\text{ km}$ downstream in $2\\text{ h}$ and returns the same distance upstream in $3\\text{ h}$. What is the speed of the stream?",
  "sol": "Downstream $v_d = 24/2 = 12\\text{ km/h}$; upstream $v_u = 24/3 = 8\\text{ km/h}$. Stream speed $= (v_d - v_u)/2 = (12-8)/2 = 2\\text{ km/h}$.",
  "opts": [
   "$2\\text{ km/h}$",
   "$1\\text{ km/h}$",
   "$3\\text{ km/h}$",
   "$4\\text{ km/h}$"
  ]
 },
 {
  "id": "apt-A14",
  "sec": "A",
  "mod": 0,
  "topic": "Mixtures & Ratios",
  "q": "A $60\\text{ L}$ mixture of milk and water has milk and water in the ratio $2:1$. How much water must be added to make the ratio $1:2$?",
  "sol": "Initially milk $= 40\\text{ L}$, water $= 20\\text{ L}$. For $1:2$ with $40\\text{ L}$ milk, water must be $80\\text{ L}$, so add $80 - 20 = 60\\text{ L}$.",
  "opts": [
   "$60\\text{ L}$",
   "$30\\text{ L}$",
   "$40\\text{ L}$",
   "$80\\text{ L}$"
  ]
 },
 {
  "id": "apt-A15",
  "sec": "A",
  "mod": 0,
  "topic": "Geometry",
  "q": "A solid cube of side $3\\text{ cm}$ is painted red on all faces and then cut into $27$ smaller cubes of side $1\\text{ cm}$. How many small cubes have exactly $2$ faces painted?",
  "sol": "Cubes with $2$ painted faces sit on the $12$ edges (excluding the $8$ corners). Each edge of length $3$ has $3-2 = 1$ such cube, so $12 \\times 1 = 12$.",
  "opts": [
   "$12$",
   "$6$",
   "$8$",
   "$16$"
  ]
 },
 {
  "id": "apt-a-ratio",
  "sec": "A",
  "mod": 0,
  "topic": "Ratios",
  "q": "The ratio of the ages of two persons is $3 : 4$ today. Six years from now the ratio will be $4 : 5$. What is the present age of the older person?",
  "sol": "Let the ages be $3x$ and $4x$.<br>$5(3x + 6) = 4(4x + 6)$ gives $x = 6$.<br>The older person is $24$.",
  "opts": [
   "$24$ years",
   "$18$ years",
   "$30$ years",
   "$20$ years"
  ]
 },
 {
  "id": "apt-a-work",
  "sec": "A",
  "mod": 0,
  "topic": "Work and time",
  "q": "Twelve workers complete a job in $15$ days. After they have worked for $5$ days, $3$ workers leave. How many more days are needed to finish the job?",
  "sol": "Total work is $180$ worker-days, of which $60$ are done.<br>$120/9 = 13\\tfrac13$ days.",
  "opts": [
   "$13\\tfrac13$",
   "$12$",
   "$10$",
   "$15$"
  ]
 },
 {
  "id": "apt-a-remain",
  "sec": "A",
  "mod": 0,
  "topic": "Number theory",
  "q": "What is the units digit of $7^{2026}$?",
  "sol": "The units digits of powers of $7$ repeat as $7, 9, 3, 1$.<br>$2026 = 4\\times506 + 2$, so the digit is $9$.",
  "opts": [
   "$9$",
   "$7$",
   "$3$",
   "$1$"
  ]
 },
 {
  "id": "apt-a-prob",
  "sec": "A",
  "mod": 0,
  "topic": "Probability",
  "q": "A box contains $4$ red and $6$ black balls. Two balls are drawn one after the other without replacement. What is the probability that they have different colours?",
  "sol": "$P = 2\\times\\dfrac{4}{10}\\times\\dfrac{6}{9} = \\dfrac{8}{15}$.",
  "opts": [
   "$\\dfrac{8}{15}$",
   "$\\dfrac{12}{25}$",
   "$\\dfrac{4}{15}$",
   "$\\dfrac{7}{15}$"
  ]
 },
 {
  "id": "apt-a-area",
  "sec": "A",
  "mod": 0,
  "topic": "Geometry",
  "q": "A square is inscribed in a circle, and a second circle is inscribed in that square. What is the ratio of the area of the larger circle to the area of the smaller circle?",
  "sol": "For side $s$, the radii are $s/\\sqrt2$ and $s/2$.<br>The squared ratio is $2$.",
  "opts": [
   "$2 : 1$",
   "$\\sqrt2 : 1$",
   "$4 : 1$",
   "$\\pi : 2$"
  ]
 },
 {
  "id": "apt-a-logic",
  "sec": "A",
  "mod": 0,
  "topic": "Logical reasoning",
  "q": "Exactly one of the following three statements is true. Statement 1: “The key is in box A.” Statement 2: “The key is not in box B.” Statement 3: “The key is not in box A.” The key is in one of the boxes A, B or C. Where is it?",
  "sol": "Statements 1 and 3 are opposites, so exactly one of them is true.<br>Therefore statement 2 must be false.<br>So the key is in box B.",
  "opts": [
   "Box B",
   "Box A",
   "Box C",
   "It cannot be determined"
  ]
 },
 {
  "id": "apt-a-series",
  "sec": "A",
  "mod": 0,
  "topic": "Series",
  "q": "What is the next term in the sequence $1,\\ 4,\\ 27,\\ 256,\\ \\ldots$?",
  "sol": "The terms are $1^1, 2^2, 3^3, 4^4$.<br>The next is $5^5 = 3125$.",
  "opts": [
   "$3125$",
   "$1024$",
   "$625$",
   "$2500$"
  ]
 },
 {
  "id": "apt-a-mean",
  "sec": "A",
  "mod": 0,
  "topic": "Data interpretation",
  "q": "The mean of $10$ numbers is $24$. When two of the numbers are removed, the mean of the remaining $8$ is $22$. What is the mean of the two removed numbers?",
  "sol": "The sum falls from $240$ to $176$.<br>The removed pair sums to $64$, with mean $32$.",
  "opts": [
   "$32$",
   "$26$",
   "$30$",
   "$28$"
  ]
 },
 {
  "id": "apt-a-ladder",
  "sec": "A",
  "mod": 0,
  "topic": "Geometry",
  "q": "A ladder of length $10\\ \\text{m}$ rests against a vertical wall with its foot $6\\ \\text{m}$ from the wall. The top of the ladder slides down by $2\\ \\text{m}$. How far does the foot move further from the wall?",
  "sol": "The initial height is $8\\ \\text{m}$; the new height is $6\\ \\text{m}$.<br>The new foot distance is $8\\ \\text{m}$, so it moved $2\\ \\text{m}$.",
  "opts": [
   "$2\\ \\text{m}$",
   "$1\\ \\text{m}$",
   "$3\\ \\text{m}$",
   "$4\\ \\text{m}$"
  ]
 },
 {
  "id": "apt-a-digits",
  "sec": "A",
  "mod": 0,
  "topic": "Counting",
  "q": "How many three-digit numbers have all three digits different?",
  "sol": "The hundreds digit has $9$ choices, the tens digit $9$, and the units digit $8$.<br>$9\\times9\\times8 = 648$.",
  "opts": [
   "$648$",
   "$720$",
   "$504$",
   "$729$"
  ]
 }
];
  // ---------- Part A ----------
  add("g-a-clock", "A", 0, "apt-03", "Clocks", (R) => {
    const h = R(1, 11), m = 2 * R(1, 29);
    let a = Math.abs(30 * h - 5.5 * m); if (a > 180) a = 360 - a;
    const f = (x) => M(r`${x}^\circ`);
    return {
      q: r`What is the smaller angle between the hour hand and the minute hand of a clock at ${h}:${String(m).padStart(2, "0")}?`,
      opts: four(f(a), [f(Math.min(Math.abs(30 * h - 6 * m), 360 - Math.abs(30 * h - 6 * m))), f(360 - a), f(Math.abs(a - m / 2)), f(a + 15), f(Math.abs(a - 10))]),
      sol: r`The hour hand is at $30\times ${h} + 0.5\times ${m}$ degrees and the minute hand at $6\times ${m}$ degrees.<br>The smaller angle between them is $${a}^\circ$.`,
      val: { h, m, ans: a },
    };
  });
  add("g-a-speed", "A", 0, "apt-01", "Average speed", (R) => {
    const [a, b] = [[30, 60], [40, 60], [20, 30], [60, 90], [45, 90], [36, 45]][R(0, 5)];
    const v = (2 * a * b) / (a + b);
    const f = (x) => M(r`${n3(x)}\ \text{km/h}`);
    return {
      q: r`A car covers a certain distance at $${a}\ \text{km/h}$ and returns over the same distance at $${b}\ \text{km/h}$. What is its average speed for the whole journey?`,
      opts: four(f(v), [f((a + b) / 2), f(Math.sqrt(a * b)), f(a + (b - a) / 3), f(b - (b - a) / 4), f(v + 5)]),
      sol: r`For equal distances the average speed is $2ab/(a+b)$.<br>$2\times ${a}\times ${b}/${a + b} = ${n3(v)}$.`,
      val: { a, b, ans: v },
    };
  });
  add("g-a-pct", "A", 0, "apt-01", "Percentages", (R) => {
    const p = 10 * R(1, 4), q2 = 10 * R(1, 4);
    const net = p - q2 - (p * q2) / 100;
    const f = (x) => (x === 0 ? "No change" : `${Math.abs(x)}% ${x > 0 ? "increase" : "decrease"}`);
    return {
      q: `The price of an article is first raised by ${p}% and then lowered by ${q2}%. What is the net change in the price?`,
      opts: four(f(net), [f(p - q2), f(p - q2 + (p * q2) / 100), f(-net), f(net - 5), f(net + 5)]),
      sol: r`The net factor is $(1 + ${p}/100)(1 - ${q2}/100)$.<br>This is a change of ${f(net)}.`,
      val: { p, q: q2, ans: net },
    };
  });
  add("g-a-hands", "A", 0, "apt-02", "Counting", (R) => {
    const n = R(8, 16), k = (n * (n - 1)) / 2;
    return {
      q: `In a gathering, every person shook hands exactly once with every other person. There were ${k} handshakes in all. How many people attended?`,
      opts: four(M(String(n)), [M(String(n - 1)), M(String(n + 1)), M(String(n + 2)), M(String(2 * n))]),
      sol: r`$n(n-1)/2 = ${k}$.<br>So $n(n-1) = ${2 * k} = ${n}\times ${n - 1}$.`,
      val: { k, ans: n },
    };
  });
})();
