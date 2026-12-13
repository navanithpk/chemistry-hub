// The Library: recommended books + free resources, and which pages go with which lesson step.
// Books: put the PDF or DjVu file in chemistry-hub/library/ under the `file` name below, then set have: true.
// offset = (file page number) - (printed page number). If a scan has repeated or missing pages, use
// offsets: [[fromPrintedPage, offset], ...] instead; the last entry whose page is <= the page wins.
// module = 1-based index into MODULES (lessons.js); 0 = general / exam practice.
window.LIBRARY = {
  books: {
    // 0 · Exam practice
    badgujar: { module: 0, title: "Chemical Sciences CSIR-NET & GATE: Topicwise Complete Solution", author: "Vivek C. Badgujar et al.", level: "start", why: "The topic-wise question bank used for every 'Exam lens' step. Use it for previous-year questions after each lesson.", file: "badgujar-2024.pdf", have: true, offset: 9, edition: "4th edition (2024)" },
    // 2 · Quantum Chemistry & Atomic Structure
    mcquarrie: { module: 2, title: "Quantum Chemistry", author: "Donald A. McQuarrie", level: "start", why: "The clearest chemistry-first quantum course: box, oscillator, rotor, hydrogen, variation and perturbation theory, bonding and Hückel theory, all with worked examples.", file: "mcquarrie.pdf", have: true, offset: 14, edition: "2nd edition (University Science Books, 2008)" },
    levine: { module: 2, title: "Quantum Chemistry", author: "Ira N. Levine", level: "alt", why: "A second voice with more rigour: operators, perturbation theory, symmetry and molecular orbitals. Use it when McQuarrie's argument does not click.", file: "levine.pdf", have: true, offset: 18, edition: "2nd edition, Allyn and Bacon (scan)" },
    atkins_qm: { module: 2, title: "Molecular Quantum Mechanics", author: "Atkins & Friedman", level: "ref", why: "Angular momentum, group theory in quantum mechanics, perturbation theory and the Rayleigh-Ritz method at MSc depth.", file: "atkins-qm.pdf", have: true, offset: 15, edition: "4th edition (Oxford)" },
    atkins_pc: { module: 2, title: "Atkins' Physical Chemistry", author: "Atkins, de Paula & Keeler", level: "alt", why: "The standard physical-chemistry text: atomic structure, molecular structure, Hückel theory and spectroscopy in one place.", file: "atkins-pc.pdf", have: true, offset: 32, edition: "8th edition" },
    // 3 · Symmetry, Spectroscopy & Solid State
    banwell: { module: 3, title: "Fundamentals of Molecular Spectroscopy", author: "C. N. Banwell & E. M. McCash", level: "start", why: "Rotational, vibrational, Raman and electronic spectra, with symmetry arguments. A scan (no text layer).", file: "banwell.pdf", have: true, offsets: [[1, 10], [327, -72]], edition: "4th edition", note: "Chapters 1–6 (pp. 1–240) and Answers/Index (pp. 327–332) are in this scan; Chapters 7–8 (pp. 241–326) are omitted." },
    banwell_full: { module: 3, title: "Fundamentals of Molecular Spectroscopy (complete printing)", author: "C. N. Banwell & E. M. McCash", level: "start", why: "All nine chapters, including NMR, ESR and Mössbauer spectroscopy. Its page numbers differ from the other Banwell scan.", file: "banwell-full.pdf", have: true, offset: 14, edition: "4th edition (McGraw-Hill, 1994)" },
    cotton_gt: { module: 3, title: "Chemical Applications of Group Theory", author: "F. Albert Cotton", level: "start", why: "The classic group theory text for chemists: point groups, representations, character tables, vibrations and ligand fields.", file: "cotton-group-theory.djvu", have: true, offset: 14, edition: "3rd edition (DjVu, 1990)" },
    cotton: { module: 3, title: "Chemical Applications of Group Theory: Solutions", author: "F. Albert Cotton", level: "ref", why: "Worked answers to the problems of Cotton's group-theory text. Use after the lesson for extra practice.", file: "cotton-solutions.pdf", have: true, offset: 0, edition: "3rd edition, solutions manual (scan)" },
    // 4 · Chemical Bonding & Main Group
    miessler: { module: 4, title: "Inorganic Chemistry", author: "Miessler & Tarr", level: "start", why: "Symmetry and point groups, molecular orbitals, VSEPR, coordination bonding/spectra, organometallics and cluster compounds.", file: "miessler.pdf", have: true, offsets: [[1, 9], [52, 10], [120, 9], [132, 7], [166, 5], [208, 3], [241, 1], [300, -1], [340, -6], [380, -8], [414, -10], [455, -13], [464, -14], [521, -20], [524, -19], [557, -23], [595, -26]], edition: "3rd edition", note: "The scan omits several pages across chapters (for example 110–119, 130–131, 463); the readings avoid them and the offset table tracks every shift." },
    huheey: { module: 4, title: "Inorganic Chemistry: Principles of Structure and Reactivity", author: "Huheey, Keiter & Keiter", level: "ref", why: "The deeper reference for periodic trends, Bent's rule, coordination spectra/mechanisms, organometallics and cage clusters.", file: "huheey.djvu", have: true, offsets: [[1, 17], [477, 13], [509, 11], [557, 3], [609, 1], [631, -1], [735, -5]], edition: "4th edition (DjVu)", note: "Some pages between Ch. 11 and Ch. 15 are omitted in the scan; the offset table tracks every jump." },
    jd_lee: { module: 4, title: "Concise Inorganic Chemistry", author: "J. D. Lee (adapted by S. Guha)", level: "alt", why: "Descriptive main-group, silicate, borane, coordination and metallurgy reference.", file: "jd-lee.pdf", have: true, offset: 32, edition: "Adapted JEE Main & Advanced (2021)" },
    skoog: { module: 10, title: "Fundamentals of Analytical Chemistry", author: "D. A. Skoog, D. M. West, F. J. Holler & S. R. Crouch", level: "start", why: "Errors and statistics, calibration, titrations, electrochemical and spectroscopic methods, and separations.", file: "skoog.pdf", have: true, offset: 42, edition: "9th edition (Cengage, 2014)" },
    arnikar: { module: 10, title: "Essentials of Nuclear Chemistry (publisher's sample)", author: "H. J. Arnikar", level: "alt", why: "The nucleus, nuclear stability, binding energy and the source of nuclear power.", file: "arnikar.pdf", have: true, offset: 17, edition: "4th revised edition (New Age, sample)", note: "⚠️ This is only a sample: front matter, contents and Chapter 1 (pages 1–18). Decay, reactions and activation analysis are not in it." },
    // 5 · Coordination, Organometallics & Bioinorganic
    gupta_elias: { module: 5, title: "Basic Organometallic Chemistry", author: "B. D. Gupta & A. J. Elias", level: "start", why: "Organometallic reaction types, the 18-electron rule, metal carbonyls, clusters and catalytic cycles at the level CSIR asks.", file: "gupta-elias.pdf", have: true, offset: 22, edition: "2nd edition" },
    // 6 · Organic Mechanisms, Reagents & Stereochemistry
    clayden: { module: 6, title: "Organic Chemistry", author: "Clayden, Greeves & Warren", level: "start", why: "The best explanation of organic mechanisms for a chemist rebuilding from the ground up.", file: "clayden.djvu", have: true, offsets: [[1, 3], [407, 5], [546, 3], [1200, 1]], edition: "1st edition (DjVu)", note: "The full book is a DjVu file: open it with a DjVu viewer." },
    sykes: { module: 6, title: "A Guidebook to Mechanism in Organic Chemistry", author: "Peter Sykes", level: "alt", why: "Short, direct mechanism chapters: carbocations, substitution/NGP, elimination, symmetry-controlled reactions and Hammett LFER.", file: "sykes.pdf", have: true, offset: 6, edition: "6th edition" },
    carruthers: { module: 6, title: "Modern Methods of Organic Synthesis", author: "W. Carruthers & I. Coldham", level: "ref", why: "Reagents, stereoselective reactions, carbenes, pericyclic reactions and synthetic methods at Part C depth.", file: "carruthers.pdf", have: true, offset: 14, edition: "4th edition" },
    nasipuri: { module: 6, title: "Stereochemistry of Organic Compounds", author: "D. Nasipuri", level: "start", why: "The standard stereochemistry text for Indian MSc courses.", file: "nasipuri.pdf", have: true, offset: 21, edition: "4th edition (New Academic Science, 2013)" },
    warren_wyatt: { module: 6, title: "Organic Synthesis: The Disconnection Approach", author: "Stuart Warren & Paul Wyatt", level: "start", why: "Retrosynthesis, synthons and protecting groups, one short chapter at a time.", file: "warren-wyatt.djvu", have: true, offsets: [[1, 7], [17, 6], [61, 5], [83, 4], [93, 3], [115, 2], [129, 1], [151, 0], [161, -1], [178, -3], [200, -5], [217, -6], [229, -7], [246, -9], [261, -10], [279, -11], [289, -12], [301, -13]], edition: "2nd edition (DjVu)", note: "Lesson 5.08 links to its chapters on synthons and protecting groups." },
    // 7 · Organic Spectroscopy, Pericyclic, Photo & Heterocycles
    silverstein: { module: 7, title: "Spectrometric Identification of Organic Compounds", author: "Silverstein, Webster & Kiemle", level: "start", why: "IR and mass-spectral interpretation with data tables and problems.", file: "silverstein.djvu", have: true, offset: 11, edition: "6th edition (DjVu)", note: "⚠️ This scan contains Chapters 1–3 only (Mass Spectrometry and IR, pp. 1–119); use Atkins Physical Chemistry Ch. 15 for NMR." },
    singh_pericyclic: { module: 7, title: "Photochemistry and Pericyclic Reactions", author: "J. Singh & J. Singh", level: "start", why: "Woodward-Hoffmann rules and photochemistry in the form CSIR tests them.", file: "singh-pericyclic.pdf", have: true, offset: 15, edition: "3rd edition" },
    joule_mills: { module: 7, title: "Heterocyclic Chemistry", author: "J. A. Joule & K. Mills", level: "start", why: "Why each heterocycle reacts where it does, and how it is made.", file: "joule-mills.pdf", have: true, offset: 20, edition: "4th edition" },
    finar_2: { module: 7, title: "Organic Chemistry, Volume 2: Stereochemistry and the Chemistry of Natural Products", author: "I. L. Finar", level: "ref", why: "Carbohydrates, amino acids, proteins, nucleic acids, terpenes, steroids and alkaloids.", file: "finar-vol2.pdf", have: true, offset: 16, edition: "4th edition (scan)" },
    // Physical chemistry (module 9 = Physical Chemistry)
    mcquarrie_simon: { module: 9, title: "Physical Chemistry: A Molecular Approach", author: "D. A. McQuarrie & J. D. Simon", level: "start", why: "Thermodynamics, group theory, spectroscopy and kinetics built up from quantum mechanics.", file: "mcquarrie-simon.pdf", have: true, offset: 24, edition: "1st edition (1997)" },
    laidler: { module: 9, title: "Chemical Kinetics", author: "Keith J. Laidler", level: "start", why: "Rate laws, theories of rates, surface, chain, photochemical and enzyme reactions.", file: "laidler.pdf", have: true, offsets: [[1, 13], [54, 11], [244, 9]], edition: "Scan (no text layer)" },
    glasstone: { module: 9, title: "An Introduction to Electrochemistry", author: "Samuel Glasstone", level: "start", why: "Conductance, transport numbers, activity, cells, electrode potentials, overvoltage.", file: "glasstone.pdf", have: true, offset: 14, edition: "1942 text (scan)" },
    mcquarrie_statmech: { module: 9, title: "Statistical Mechanics", author: "Donald A. McQuarrie", level: "ref", why: "Ensembles, partition functions, quantum statistics, crystals and gases.", file: "mcquarrie-statmech.pdf", have: true, offsets: [[1, 17], [593, 16], [631, 15]], edition: "Harper & Row, 1976" },
    gowariker: { module: 9, title: "Polymer Science", author: "V. R. Gowariker, N. V. Viswanathan & J. Sreedhar", level: "start", why: "Polymerisation chemistry and kinetics, molecular weights, glass transition and solutions.", file: "gowariker.pdf", have: true, offsets: [[1, 8], [251, 4], [304, -33], [371, -34]], edition: "1986", note: "⚠️ This scan is a partial preview: a number of pages are missing, mostly in the later chapters." }
  },

  // Free and legal resources.
  free: [
    { module: 0, title: "CSIR-UGC NET (NTA official site)", by: "National Testing Agency", url: "https://csirnet.nta.ac.in/", why: "The official syllabus, past notices and exam information. Check here for the current Chemical Sciences syllabus." },
    { module: 0, title: "Chemistry LibreTexts", by: "LibreTexts", url: "https://chem.libretexts.org/", why: "Free open textbooks for physical, inorganic and organic chemistry. Good for a second explanation of any topic." },
    { module: 0, title: "NPTEL chemistry courses", by: "IITs & IISc", url: "https://nptel.ac.in/", why: "Free video courses by IIT professors, including quantum chemistry, group theory and spectroscopy." },
    { module: 0, title: "National Digital Library of India", by: "IIT Kharagpur / Ministry of Education", url: "https://ndl.iitkgp.ac.in/", why: "Free registration. Gives legal access to many textbooks and lecture materials." }
  ],

  // What to read for each lesson step. `pages` = printed page numbers of the book.
  readings: {
    "org-09": {
      3: [{ book: "nasipuri", where: "§7.5 Optical purity and enantiomeric excess", pages: [148, 150] }],
      4: [{ book: "nasipuri", where: "§7.4 Methods of resolution", pages: [138, 145] },
           { book: "clayden", where: "Ch. 45 The chiral pool", pages: [1221, 1227] }],
      5: [{ book: "clayden", where: "Ch. 45 Chiral auxiliaries", pages: [1228, 1235] },
           { book: "carruthers", where: "§1.1.4 Asymmetric enolates and enamines", pages: [36, 44] }],
      6: [{ book: "nasipuri", where: "§13.2 Asymmetric synthesis and asymmetric induction", pages: [384, 390] }],
      7: [{ book: "nasipuri", where: "§13.5.1–13.5.2 Chiral hydrides and hydroboration", pages: [408, 413] },
           { book: "clayden", where: "Ch. 45 Chiral reagents", pages: [1236, 1237] }],
      8: [{ book: "clayden", where: "Ch. 45 Asymmetric catalysis", pages: [1238, 1246] },
           { book: "carruthers", where: "§5.2.2 Asymmetric epoxidation", pages: [337, 345] }]
    },
    "org-10": {
      3: [{ book: "clayden", where: "Ch. 2 Systematic and trivial names", pages: [37, 43] }]
    },
    "inter-01": {
      3: [{ book: "nasipuri", where: "§16.1–16.2 Molecular recognition and DNA", pages: [485, 488] }],
      4: [{ book: "nasipuri", where: "§16.4.4 Macrocyclic polyethers", pages: [501, 505] }],
      5: [{ book: "nasipuri", where: "§16.4.6–16.4.7 Calixarenes and cyclodextrins", pages: [505, 509] },
           { book: "nasipuri", where: "§16.7 Molecular self-assembly", pages: [515, 518] }]
    },
    "math-01": {
      2:  [{ book: "mcquarrie", where: "MathChapter G Matrices (linear transformations & matrix multiplication)", pages: [367, 372] },
           { book: "atkins_pc", where: "§A2.12 Matrix addition and multiplication", pages: [975, 976] }],
      3:  [{ book: "mcquarrie", where: "MathChapter G Matrices", pages: [367, 375] },
           { book: "atkins_qm", where: "Further Information 23 Matrices", pages: [549, 550] }],
      4:  [{ book: "mcquarrie", where: "MathChapter F Determinants", pages: [309, 312] },
           { book: "mcquarrie_simon", where: "MathChapter E Determinants", pages: [231, 234] }],
      5:  [{ book: "mcquarrie", where: "MathChapter F Cofactor expansion & properties of determinants", pages: [312, 315] },
           { book: "levine", where: "§8.3 Determinants", pages: [164, 169] }],
      7:  [{ book: "mcquarrie", where: "MathChapter H Matrix eigenvalue problems", pages: [427, 430] },
           { book: "atkins_pc", where: "§A2.14 Eigenvalue equations", pages: [977, 978] }],
      9:  [{ book: "atkins_qm", where: "Further Information 23 Simultaneous & eigenvalue equations", pages: [551, 552] },
           { book: "mcquarrie_simon", where: "MathChapter F Matrices", pages: [441, 448] }],
      13: [{ book: "mcquarrie", where: "MathChapter G Identity, inverse & transpose matrices", pages: [373, 375] }]
    },
    "math-02": {
      2:  [{ book: "mcquarrie", where: "MathChapter G Transpose of a matrix", pages: [375, 375] },
           { book: "atkins_qm", where: "Further Information 23 Transpose, adjoint & Hermitian matrices", pages: [549, 550] }],
      3:  [{ book: "atkins_qm", where: "Further Information 23 Complex conjugate, adjoint & Hermitian matrices", pages: [550, 550] }],
      4:  [{ book: "mcquarrie", where: "MathChapter H Hermitian matrices", pages: [430, 431] }],
      6:  [{ book: "mcquarrie", where: "MathChapter G Orthogonal matrices", pages: [374, 375] }],
      7:  [{ book: "atkins_pc", where: "§A2.12 Inverse of a matrix", pages: [976, 976] },
           { book: "mcquarrie", where: "MathChapter G The inverse of a matrix", pages: [373, 374] }],
      8:  [{ book: "mcquarrie", where: "MathChapter H Similarity transformation & diagonalisation", pages: [431, 432] },
           { book: "atkins_pc", where: "§A2.14 Eigenvalue equations & diagonalisation", pages: [977, 978] }],
      9:  [{ book: "mcquarrie", where: "MathChapter H Real eigenvalues & orthogonal eigenvectors", pages: [430, 432] },
           { book: "atkins_qm", where: "Further Information 23 Eigenvalue matrix diagonalisation", pages: [551, 552] }],
      12: [{ book: "atkins_qm", where: "§4.8 Spin", pages: [110, 111] },
           { book: "levine", where: "§10.1–10.2 Electron spin & ladder operators", pages: [215, 219] }],
      13: [{ book: "mcquarrie", where: "MathChapter G Non-commuting matrices", pages: [372, 372] },
           { book: "mcquarrie", where: "§4.4 The commutator of two operators", pages: [153, 156] }]
    },
    "math-03": {
      2:  [{ book: "mcquarrie", where: "MathChapter C Vectors: dot and cross products", pages: [129, 136] },
           { book: "mcquarrie_simon", where: "MathChapter C Vectors", pages: [105, 112] },
           { book: "atkins_pc", where: "§A2.3 Vectors", pages: [964, 965] }],
      4:  [{ book: "mcquarrie", where: "MathChapter C The gradient vector", pages: [137, 139] },
           { book: "atkins_qm", where: "Further Information 22 Vector properties (gradient, div, curl)", pages: [547, 548] }],
      7:  [{ book: "atkins_qm", where: "Further Information 22 Divergence, curl & vector identities", pages: [548, 548] }],
      14: [{ book: "mcquarrie", where: "MathChapter E Spherical coordinates", pages: [255, 262] },
           { book: "mcquarrie_simon", where: "MathChapter D Spherical coordinates", pages: [147, 152] }]
    },
    "math-04": {
      2: [{ book: "atkins_pc", where: "§A2.4 Differentiation and integration", pages: [965, 966] }],
      3: [{ book: "atkins_pc", where: "§A2.1 Logarithms and exponentials", pages: [963, 963] },
          { book: "mcquarrie", where: "MathChapter A Euler's formula & trig exponentials", pages: [48, 48] }],
      4: [{ book: "atkins_pc", where: "§A2.4 Rules of differentiation (product, quotient, chain)", pages: [966, 966] }],
      5: [{ book: "atkins_pc", where: "§A2.4 Integration, by parts & partial fractions", pages: [966, 967] }],
      6: [{ book: "atkins_pc", where: "§A2.4 Definite integrals & area under a curve", pages: [966, 967] }]
    },
    "cal-11b": {
      4: [{ book: "atkins_pc", where: "§A2.4 Rules of differentiation (product, quotient, chain)", pages: [966, 966] }]
    },
    "math-05": {
      2:  [{ book: "atkins_pc", where: "§A2.9(a) Ordinary differential equations (direct integration)", pages: [971, 971] }],
      3:  [{ book: "atkins_pc", where: "§A2.9(a) First-order linear ODEs (integrating factor)", pages: [971, 972] }],
      5:  [{ book: "mcquarrie", where: "§2.2–2.3 Linear ODEs with constant coefficients & oscillatory solutions", pages: [56, 61] },
           { book: "levine", where: "§2.1 Differential equations", pages: [17, 18] }],
      6:  [{ book: "mcquarrie_simon", where: "§2-3 Oscillatory solutions to differential equations", pages: [44, 46] }],
      13: [{ book: "atkins_qm", where: "Further Information 12 Dirac delta-function & Green's functions", pages: [532, 533] }]
    },
    "math-06": {
      2:  [{ book: "levine", where: "§4.1 Power-series solution of differential equations", pages: [48, 51] },
           { book: "atkins_pc", where: "§A2.9(a) Power-series solutions", pages: [972, 972] }],
      3:  [{ book: "mcquarrie", where: "§6.6 Spherical harmonics & associated Legendre functions", pages: [282, 288] },
           { book: "atkins_qm", where: "Further Information 9 The angular wavefunction (Legendre polynomials)", pages: [526, 527] }],
      5:  [{ book: "mcquarrie", where: "§4.6 Eigenfunctions of Hermitian operators are orthogonal", pages: [160, 163] }],
      7:  [{ book: "atkins_qm", where: "§14.5 Free-particle radial wavefunctions (spherical Bessel functions)", pages: [481, 483] }],
      9:  [{ book: "mcquarrie", where: "§5.8–5.9 Hermite polynomials & parity", pages: [225, 230] },
           { book: "atkins_qm", where: "Further Information 7 Harmonic oscillator: standard solution", pages: [523, 524] }],
      10: [{ book: "mcquarrie", where: "§7.1 Hydrogen-atom radial equation & Laguerre polynomials", pages: [321, 326] },
           { book: "atkins_qm", where: "Further Information 8 The radial wave equation", pages: [525, 526] }]
    },
    "math-07": {
      2: [{ book: "mcquarrie", where: "§2.4 Superposition of normal modes (Fourier sine series)", pages: [61, 64] },
          { book: "mcquarrie", where: "§4.8 Expansion in eigenfunctions & Fourier coefficients", pages: [165, 170] },
          { book: "mcquarrie_simon", where: "§2-4 Superposition of normal modes", pages: [46, 49] }],
      6: [{ book: "atkins_qm", where: "Further Information 5 The motion of wavepackets (Fourier integrals)", pages: [519, 521] },
          { book: "atkins_pc", where: "Further Information 13.1 Fourier transform spectroscopy", pages: [471, 473] },
          { book: "skoog", where: "Feature 25-7 How Does a Fourier Transform IR Spectrometer Work?", pages: [715, 716] }]
    },
    "math-08": {
      2: [{ book: "mcquarrie", where: "MathChapter A Complex numbers & Euler's formula", pages: [45, 49] },
          { book: "mcquarrie_simon", where: "MathChapter A Complex numbers", pages: [31, 35] },
          { book: "atkins_pc", where: "§A2.2 Complex numbers and complex functions", pages: [963, 964] },
          { book: "levine", where: "§1.6 Complex numbers", pages: [13, 16] }]
    },
    "math-09": {
      2:  [{ book: "mcquarrie", where: "§2.1–2.2 The classical wave equation & separation of variables", pages: [54, 58] },
           { book: "atkins_pc", where: "§A2.9(c) Partial differential equations (separation of variables)", pages: [973, 973] }],
      3:  [{ book: "mcquarrie", where: "§2.3–2.4 Oscillatory solutions & normal modes of a string", pages: [58, 64] },
           { book: "mcquarrie_simon", where: "§2-1–2-4 The classical wave equation", pages: [39, 49] }],
      7:  [{ book: "mcquarrie", where: "§2.5 Vibrating membrane (2D separation of variables)", pages: [65, 68] },
           { book: "mcquarrie_simon", where: "§2-5 Two-dimensional wave equation (rectangular boundary)", pages: [49, 53] }],
      8:  [{ book: "mcquarrie", where: "MathChapter E Spherical coordinates & Laplacian", pages: [255, 263] }],
      9:  [{ book: "atkins_qm", where: "Further Information 12 Green's functions & Dirac delta-function", pages: [532, 533] }],
      10: [{ book: "atkins_qm", where: "Further Information 12 Green's functions", pages: [532, 533] }]
    },
    "anal-01": {
      3: [{ book: "skoog", where: "§31C Separation by extraction", pages: [852, 857] }],
      4: [{ book: "skoog", where: "§31E Chromatography: elution and retention", pages: [861, 868] }],
      5: [{ book: "skoog", where: "§31E Band broadening, column efficiency and resolution", pages: [868, 880] }],
      6: [{ book: "skoog", where: "§31D Separating ions by ion exchange", pages: [857, 860] },
           { book: "skoog", where: "§33D–33E Ion and size-exclusion chromatography", pages: [925, 930] }]
    },
    "anal-02": {
      3: [{ book: "skoog", where: "§23D–23E Polarography and cyclic voltammetry", pages: [633, 638] },
           { book: "skoog", where: "§23H Stripping methods", pages: [643, 645] }],
      4: [{ book: "skoog", where: "§22D Coulometric methods", pages: [594, 603] },
           { book: "skoog", where: "§26A-4 Photometric titrations", pages: [739, 741] }],
      6: [{ book: "skoog", where: "§24C Absorption of radiation", pages: [658, 665] },
           { book: "skoog", where: "§28D Atomic absorption spectrometry", pages: [790, 798] }]
    },
    "phys-07": {
      3: [{ book: "skoog", where: "§5B Systematic errors", pages: [87, 92] }],
      4: [{ book: "skoog", where: "§6B Statistical treatment of random errors", pages: [98, 106] }],
      5: [{ book: "skoog", where: "§6D Reporting computed data", pages: [115, 119] }],
      6: [{ book: "skoog", where: "§6C Standard deviation of calculated results", pages: [110, 115] }],
      7: [{ book: "skoog", where: "§7A Confidence intervals", pages: [124, 129] }],
      8: [{ book: "skoog", where: "§7B Hypothesis testing", pages: [129, 138] },
           { book: "skoog", where: "§7D Detection of gross errors", pages: [146, 149] }],
      9: [{ book: "skoog", where: "§8D-2 External standard calibration and least squares", pages: [171, 180] }],
      10: [{ book: "skoog", where: "§8D-1 Comparison with standards", pages: [167, 171] },
           { book: "skoog", where: "§8E Figures of merit and detection limit", pages: [186, 188] }]
    },
    "anal-05": {
      3: [{ book: "arnikar", where: "§1.4.2 The neutron to proton ratio and radioactivity", pages: [8, 9] }],
      4: [{ book: "arnikar", where: "§1.4.4 Binding energy", pages: [10, 12] }],
      5: [{ book: "arnikar", where: "§1.4.4 The binding energy curve", pages: [12, 13] },
           { book: "arnikar", where: "§1.5 Atomic energy: fusion and fission", pages: [16, 17] }]
    },
    "inorg-03": {
      3: [{ book: "jd_lee", where: "§2.3 Periodic trends in properties", pages: [35, 42] }],
      4: [{ book: "huheey", where: "Ch. 18 The inert pair effect", pages: [878, 879] }],
      5: [{ book: "jd_lee", where: "§10.16 Allotropy of carbon-group elements", pages: [413, 415] },
           { book: "jd_lee", where: "§10.47 Allotropy of the chalcogens", pages: [484, 486] }],
      6: [{ book: "miessler", where: "§6-3 Hard and soft acids and bases", pages: [179, 188] },
           { book: "huheey", where: "Ch. 9 Hard and soft acids and bases", pages: [344, 351] }],
      7: [{ book: "miessler", where: "§6-2 Solvent system concept", pages: [167, 170] },
           { book: "huheey", where: "Ch. 10 Chemistry in nonaqueous solvents", pages: [359, 366] }]
    },
    "coord-03": {
      3: [{ book: "jd_lee", where: "§12.1 Lanthanoids", pages: [585, 588] }],
      4: [{ book: "huheey", where: "Ch. 14 The f-block: differences between 4f and 5f, spectra", pages: [604, 610] }],
      7: [{ book: "jd_lee", where: "§12.2–12.3 Actinoids and comparison", pages: [588, 592] },
           { book: "huheey", where: "Ch. 15 Uranocene", pages: [685, 686] }]
    },
    "coord-04": {
      3: [{ book: "miessler", where: "§12-2 Substitution reactions", pages: [415, 420] }],
      4: [{ book: "miessler", where: "§12-7 The trans effect", pages: [437, 441] },
           { book: "huheey", where: "Ch. 13 The trans effect", pages: [543, 543] }],
      5: [{ book: "miessler", where: "§12-8 Oxidation–reduction reactions", pages: [445, 448] }],
      6: [{ book: "huheey", where: "Ch. 13 Mechanisms of redox reactions", pages: [557, 565] }]
    },
    "coord-05": {
      3: [{ book: "miessler", where: "§16-1 Porphyrins: haemoglobin and myoglobin", pages: [597, 602] },
           { book: "huheey", where: "Ch. 19 Metalloporphyrins and respiration", pages: [893, 899] }],
      4: [{ book: "huheey", where: "Ch. 19 Dioxygen binding, transport and utilisation", pages: [905, 910] }],
      6: [{ book: "huheey", where: "Ch. 19 Electron transfer and photosynthesis", pages: [911, 918] }]
    },
    "coord-06": {
      3: [{ book: "miessler", where: "§16-3 Zinc and copper enzymes", pages: [607, 610] },
           { book: "huheey", where: "Ch. 19 Enzymes", pages: [925, 929] }],
      6: [{ book: "miessler", where: "§16-4 Nitrogen fixation", pages: [611, 615] },
           { book: "huheey", where: "Ch. 19 In vivo nitrogen fixation", pages: [934, 938] }],
      7: [{ book: "miessler", where: "§16-6 Medicinal compounds: cisplatin", pages: [618, 620] }]
    },
    "anal-03": {
      3: [{ book: "banwell_full", where: "§4.3 Raman activity and mutual exclusion", pages: [108, 113] }],
      6: [{ book: "banwell_full", where: "§6.5 Photoelectron spectroscopy", pages: [195, 199] },
           { book: "banwell_full", where: "§8.2 Surface electron spectroscopies", pages: [268, 272] }]
    },
    "anal-04": {
      3: [{ book: "banwell_full", where: "§7.2 NMR: shift and coupling", pages: [214, 227] }],
      4: [{ book: "banwell_full", where: "§7.5 Electron spin resonance", pages: [245, 251] }],
      5: [{ book: "banwell_full", where: "Ch. 9 Mössbauer spectroscopy", pages: [283, 290] }]
    },
    "org-03": {
      3: [{ book: "sykes", where: "§4.1–4.3 Kinetics, solvent and structure in substitution", pages: [77, 87] }],
      4: [{ book: "sykes", where: "§4.5 Entering and leaving groups", pages: [96, 99] }],
      5: [{ book: "sykes", where: "Ch. 9 E2, E1 and E1cB mechanisms", pages: [246, 251] },
           { book: "clayden", where: "Ch. 19 Elimination reactions (opening)", pages: [475, 480] }],
      6: [{ book: "sykes", where: "§9.9 Pyrolytic syn eliminations", pages: [267, 269] }],
      7: [{ book: "sykes", where: "§7.1–7.4 Electrophilic addition to C=C", pages: [178, 189] },
           { book: "clayden", where: "Ch. 20 Electrophilic addition to alkenes", pages: [503, 507] }],
      8: [{ book: "sykes", where: "§6.7–6.8 Directing effects, kinetic and thermodynamic control", pages: [150, 166] }],
      9: [{ book: "sykes", where: "§6.10 Nucleophilic attack on aromatic species", pages: [167, 171] }]
    },
    "org-04": {
      3: [{ book: "clayden", where: "Ch. 41 Determining reaction mechanisms (opening)", pages: [1079, 1084] }],
      4: [{ book: "sykes", where: "§2 Isotope effects in mechanism", pages: [46, 48] }],
      7: [{ book: "sykes", where: "§13.3 The Hammett equation", pages: [362, 367] }],
      8: [{ book: "sykes", where: "§13.3–13.4 Meaning of ρ and uses of Hammett plots", pages: [367, 382] },
           { book: "badgujar", where: "Topic 15 PYQs: Hammett equation & NGP", pages: [525, 530] }],
      9: [{ book: "sykes", where: "§4.4.6 Neighbouring group participation", pages: [93, 96] }]
    },
    "org-05": {
      3: [{ book: "sykes", where: "§10.1–10.4 Carbanions and enolisation", pages: [271, 283] }],
      4: [{ book: "carruthers", where: "§1.1.1 Alkylation of enolates and enamines", pages: [1, 10] }],
      5: [{ book: "carruthers", where: "§1.1.3 The aldol reaction", pages: [27, 36] },
           { book: "clayden", where: "Ch. 27 The aldol reaction (opening)", pages: [689, 696] }],
      6: [{ book: "sykes", where: "§7.6 Nucleophilic addition and the Michael reaction", pages: [198, 202] }],
      7: [{ book: "carruthers", where: "§2.7 The Wittig and related reactions", pages: [132, 140] }],
      8: [{ book: "sykes", where: "§8.4 Perkin, Knoevenagel, Claisen and benzoin reactions", pages: [227, 233] }]
    },
    "org-06": {
      3: [{ book: "sykes", where: "§11.2–11.4 Radical formation and stability", pages: [303, 313] },
           { book: "clayden", where: "Ch. 39 Radical reactions (opening)", pages: [1019, 1025] }],
      4: [{ book: "carruthers", where: "§4.1.2 Radical addition reactions", pages: [280, 288] }],
      5: [{ book: "sykes", where: "§10.5.4 Rearrangements of carbanions", pages: [292, 294] }]
    },
    "org-07": {
      3: [{ book: "carruthers", where: "§7.3 Reduction by hydride-transfer reagents", pages: [434, 446] }],
      5: [{ book: "carruthers", where: "§7.2 Reduction by dissolving metals", pages: [429, 433] }],
      6: [{ book: "carruthers", where: "§7.4.2 Wolff–Kishner reduction", pages: [457, 459] }],
      7: [{ book: "carruthers", where: "§6.2 Oxidation of alcohols", pages: [378, 390] }],
      8: [{ book: "carruthers", where: "§5.3 Dihydroxylation", pages: [349, 358] }]
    },
    "org-08": {
      3: [{ book: "carruthers", where: "§1.2.1 Organocopper reagents", pages: [75, 81] }],
      4: [{ book: "carruthers", where: "§1.2.4 Organopalladium chemistry", pages: [89, 100] }],
      5: [{ book: "carruthers", where: "§2.10 Alkene metathesis", pages: [151, 158] }],
      6: [{ book: "warren_wyatt", where: "Ch. 9 Protecting groups", pages: [61, 68] }],
      8: [{ book: "warren_wyatt", where: "Ch. 2 Synthons illustrated by Friedel–Crafts", pages: [9, 14] }]
    },
    "phys-06": {
      3: [{ book: "laidler", where: "§7.1 Adsorption", pages: [230, 231] }],
      4: [{ book: "laidler", where: "§7.2 Adsorption isotherms", pages: [231, 235] },
           { book: "atkins_pc", where: "§25.4 The Langmuir isotherm", pages: [917, 919] },
           { book: "mcquarrie_simon", where: "§29-6 and 29-7 Physisorption, chemisorption and isotherms", pages: [1205, 1213] }],
      5: [{ book: "atkins_pc", where: "§25.4 The BET isotherm", pages: [919, 921] }],
      6: [{ book: "atkins_pc", where: "§25.4 Isosteric enthalpy of adsorption", pages: [919, 920] }],
      7: [{ book: "laidler", where: "§7.5 and 7.6 Unimolecular and bimolecular surface reactions", pages: [244, 250] },
           { book: "mcquarrie_simon", where: "§29-8 Langmuir isotherm in surface-catalysed rate laws", pages: [1213, 1216] },
           { book: "atkins_pc", where: "§25.6 Mechanisms of heterogeneous catalysis", pages: [927, 928] }],
      8: [{ book: "atkins_pc", where: "§19.15 Surface films and the Gibbs isotherm", pages: [687, 689] }],
      9: [{ book: "atkins_pc", where: "§19.14 Micelles and biological membranes", pages: [685, 686] }],
      10: [{ book: "atkins_pc", where: "§19.13 Colloids and the electrical double layer", pages: [682, 685] },
           { book: "glasstone", where: "Ch. XVI Electrokinetic phenomena and the double layer", pages: [521, 523] }]
    },
    "phys-01": {
      3: [{ book: "mcquarrie_simon", where: "§19-1 to 19-3 Work, heat and the First Law", pages: [766, 774] }],
      4: [{ book: "mcquarrie_simon", where: "§19-4 and 19-5 Adiabatic processes", pages: [774, 779] }],
      5: [{ book: "mcquarrie_simon", where: "§20-3 and 20-4 Entropy as a state function and the Second Law", pages: [821, 829] }],
      6: [{ book: "mcquarrie_simon", where: "§22-1 and 22-2 Helmholtz and Gibbs energies", pages: [881, 888] }],
      7: [{ book: "mcquarrie_simon", where: "§22-3 Maxwell relations", pages: [888, 893] }],
      8: [{ book: "mcquarrie_simon", where: "§23-3 and 23-4 Equal chemical potentials and Clausius–Clapeyron", pages: [935, 945] }],
      9: [{ book: "mcquarrie_simon", where: "§22-8 Fugacity", pages: [905, 910] }],
      10: [{ book: "mcquarrie_simon", where: "§24-1 to 24-3 Equilibrium constants and Gibbs energy", pages: [963, 971] },
           { book: "mcquarrie_simon", where: "§24-7 The van 't Hoff equation", pages: [977, 981] }]
    },
    "phys-02": {
      3: [{ book: "mcquarrie_simon", where: "§20-5 Entropy and microstates, S = k ln W", pages: [829, 833] }],
      4: [{ book: "mcquarrie_statmech", where: "§4-1 and 4-2 Boltzmann, Fermi–Dirac and Bose–Einstein statistics", pages: [68, 80] }],
      5: [{ book: "mcquarrie_statmech", where: "§2-1 to 2-3 The canonical ensemble and the most probable distribution", pages: [35, 44] }],
      6: [{ book: "mcquarrie_statmech", where: "§2-4 Thermodynamic connection", pages: [44, 50] },
           { book: "mcquarrie_simon", where: "§17-3 and 17-4 Average energy and heat capacity", pages: [698, 704] }],
      7: [{ book: "mcquarrie_simon", where: "§18-1 The translational partition function", pages: [731, 733] },
           { book: "mcquarrie_statmech", where: "§5-1 Translational partition function of a monatomic gas", pages: [81, 83] }],
      8: [{ book: "mcquarrie_statmech", where: "§6-2 to 6-5 Vibrational and rotational partition functions", pages: [96, 108] },
           { book: "mcquarrie_simon", where: "§18-5 and 18-6 Rotational states and the symmetry number", pages: [743, 749] }],
      9: [{ book: "mcquarrie_statmech", where: "§7-3 Equipartition of energy", pages: [121, 124] }],
      10: [{ book: "mcquarrie_simon", where: "§25-3 The Maxwell–Boltzmann distribution of speeds", pages: [1022, 1026] }]
    },
    "phys-03": {
      3: [{ book: "laidler", where: "§2.2 Method of integration", pages: [21, 26] }],
      4: [{ book: "laidler", where: "§2.3 and 2.4 Isolation method and half-life", pages: [26, 28] }],
      5: [{ book: "laidler", where: "§2.9 Influence of temperature on reaction rates", pages: [39, 47] }],
      6: [{ book: "laidler", where: "§8.1 and 8.2 Composite mechanisms and the steady state", pages: [278, 285] }],
      7: [{ book: "laidler", where: "§5.3 Unimolecular reactions (Lindemann)", pages: [150, 155] },
           { book: "laidler", where: "§8.3 Chain reactions", pages: [288, 291] }],
      8: [{ book: "laidler", where: "§10.3 Catalysis by enzymes", pages: [399, 406] }],
      9: [{ book: "laidler", where: "§4.1 Kinetic theory of collisions", pages: [81, 87] },
           { book: "laidler", where: "§4.5 Conventional transition-state theory", pages: [89, 98] }],
      10: [{ book: "laidler", where: "§6.3 Reactions between ions and the salt effect", pages: [191, 200] }],
      11: [{ book: "laidler", where: "§7.1 and 7.2 Adsorption isotherms", pages: [230, 234] }]
    },
    "phys-04": {
      3: [{ book: "glasstone", where: "Ch. II Specific and equivalent conductance", pages: [29, 33] }],
      4: [{ book: "glasstone", where: "Ch. II Conductance at infinite dilution and independent migration", pages: [54, 58] }],
      5: [{ book: "glasstone", where: "Ch. II Ionic velocities and mobilities", pages: [58, 65] },
           { book: "glasstone", where: "Ch. IV Transference numbers and the Hittorf method", pages: [107, 113] }],
      6: [{ book: "glasstone", where: "Ch. V The Debye–Hückel theory and limiting law", pages: [140, 146] }],
      7: [{ book: "glasstone", where: "Ch. VI Free energy and heat changes in reversible cells", pages: [194, 199] }],
      8: [{ book: "glasstone", where: "Ch. VII Electrode potentials, equilibrium constants and solubility product", pages: [251, 256] }],
      9: [{ book: "glasstone", where: "Ch. XIII Overvoltage", pages: [442, 444] },
           { book: "glasstone", where: "Ch. XIII Current density and theories of overvoltage", pages: [464, 473] }],
      10: [{ book: "glasstone", where: "Ch. II Conductometric titrations", pages: [71, 78] },
           { book: "glasstone", where: "Ch. XIII The dropping mercury cathode", pages: [452, 457] }]
    },
    "phys-05": {
      3: [{ book: "gowariker", where: "§2.2 Chain polymerisation", pages: [21, 26] },
           { book: "gowariker", where: "§2.3 Step polymerisation", pages: [52, 56] }],
      4: [{ book: "gowariker", where: "§2.3 Polycondensation, functionality and gelation", pages: [52, 58] }],
      5: [{ book: "gowariker", where: "§4.5 Kinetics of polycondensation", pages: [121, 127] }],
      6: [{ book: "gowariker", where: "§4.2 Free-radical chain polymerisation kinetics", pages: [105, 112] }],
      7: [{ book: "gowariker", where: "§3.1 and 3.2 Number-average and weight-average molecular weight", pages: [86, 91] }],
      8: [{ book: "gowariker", where: "§3.3 to 3.5 Viscosity average and polydispersity", pages: [91, 96] }],
      9: [{ book: "gowariker", where: "§3.7 Size of polymer molecules", pages: [98, 104] }],
      10: [{ book: "gowariker", where: "§6.1 to 6.3 The glass transition", pages: [150, 159] }]
    },
    "qchem-01": {
      3:  [{ book: "mcquarrie", where: "§4.2 Quantum-mechanical operators and classical variables", pages: [147, 149] },
           { book: "levine", where: "§3.1 Operators", pages: [26, 29] }],
      4:  [{ book: "mcquarrie", where: "§4.5 Hermitian operators", pages: [156, 160] },
           { book: "levine", where: "§7.2 Hermitian operators", pages: [125, 130] }],
      6:  [{ book: "mcquarrie", where: "§4.3 Observable quantities and eigenvalues", pages: [149, 153] },
           { book: "levine", where: "§3.2 Eigenfunctions and eigenvalues", pages: [29, 30] }],
      7:  [{ book: "mcquarrie", where: "§4.4 The commutator of two operators", pages: [153, 156] },
           { book: "atkins_qm", where: "§4.1 Commutation relations of angular momentum", pages: [99, 100] }],
      9:  [{ book: "mcquarrie", where: "§3.7 Average values in quantum mechanics", pages: [110, 112] },
           { book: "levine", where: "§3.7 Average values", pages: [41, 44] }],
      10: [{ book: "mcquarrie", where: "§4.8 Probability of a measurement and Fourier coefficients", pages: [165, 170] },
           { book: "levine", where: "§7.6 Measurement and the superposition of states", pages: [141, 145] }],
      11: [{ book: "mcquarrie", where: "§4.7 Commuting operators; §3.8 Uncertainty principle", pages: [164, 165] },
           { book: "levine", where: "§7.4 Eigenfunctions of commuting operators", pages: [134, 137] }],
      12: [{ book: "atkins_qm", where: "§1.8 Hermitian operators", pages: [17, 19] },
           { book: "badgujar", where: "Topic 1 PYQs: Hermitian operators & observables", pages: [18, 20] }],
      13: [{ book: "atkins_qm", where: "§1.4 Commutation and non-commutation", pages: [13, 15] },
           { book: "badgujar", where: "Topic 1 PYQs: commutators & operator algebra", pages: [23, 24] },
           { book: "badgujar", where: "Topic 1 PYQs: commutator evaluation", pages: [29, 30] }]
    },
    "qchem-02": {
      3:  [{ book: "mcquarrie", where: "§3.5 Quantized energies and §3.6 Normalised wave functions of the box", pages: [105, 110] },
           { book: "levine", where: "§2.2 Particle in a one-dimensional box", pages: [18, 24] }],
      5:  [{ book: "mcquarrie", where: "§3.7 Average quantities (⟨x⟩, ⟨p⟩, ⟨p²⟩ in the box)", pages: [110, 112] }],
      8:  [{ book: "mcquarrie", where: "§3.9 Particle in a three-dimensional box (two-dimensional case first)", pages: [114, 118] },
           { book: "levine", where: "§3.5 Particle in a three-dimensional box", pages: [37, 40] }],
      9:  [{ book: "levine", where: "§3.6 Degeneracy", pages: [40, 41] }],
      11: [{ book: "badgujar", where: "Topic 1 PYQs: 1D particle in a box & free-electron polyenes", pages: [2, 3] },
           { book: "badgujar", where: "Topic 1 PYQs: 1D box probability & wavefunctions", pages: [11, 12] }],
      12: [{ book: "badgujar", where: "Topic 1 PYQs: 3D cubic box ground state & degeneracy", pages: [21, 22] }]
    },
    "qchem-03": {
      3:  [{ book: "mcquarrie", where: "§5.1-5.4 Classical oscillator and the diatomic model", pages: [207, 218] }],
      4:  [{ book: "mcquarrie", where: "§5.5-5.6 Energy levels and infrared spectra of diatomics", pages: [218, 225] },
           { book: "levine", where: "§4.2 The one-dimensional harmonic oscillator", pages: [51, 58] }],
      5:  [{ book: "mcquarrie", where: "§5.8-5.9 Oscillator wave functions and parity", pages: [225, 230] }],
      6:  [{ book: "mcquarrie", where: "§5.12 Harmonic-oscillator selection rule", pages: [237, 240] }],
      7:  [{ book: "mcquarrie", where: "§6.1 The energy levels of a rigid rotator", pages: [267, 272] },
           { book: "levine", where: "§6.3 The two-particle rigid rotor", pages: [95, 98] }],
      8:  [{ book: "mcquarrie", where: "§6.2 The rigid-rotator model of a diatomic molecule", pages: [272, 278] }],
      9:  [{ book: "mcquarrie", where: "§6.8 Angular momentum and measurements", pages: [290, 296] },
           { book: "atkins_qm", where: "§4.8 Spin", pages: [110, 111] }],
      10: [{ book: "badgujar", where: "Topic 1 PYQs: harmonic oscillator levels & virial theorem", pages: [30, 31] }],
      11: [{ book: "badgujar", where: "Topic 1 PYQs: spherical harmonics & angular momentum", pages: [13, 14] },
           { book: "badgujar", where: "Topic 1 PYQs: orbital angular momentum observables", pages: [45, 46] }]
    },
    "qchem-04": {
      3:  [{ book: "mcquarrie", where: "§7.1 The Schrödinger equation for a hydrogen atom", pages: [321, 327] },
           { book: "levine", where: "§6.4 The hydrogen atom", pages: [98, 106] }],
      4:  [{ book: "mcquarrie", where: "§1.5-1.6 The hydrogen spectrum and the Rydberg formula", pages: [12, 16] }],
      5:  [{ book: "mcquarrie", where: "§7.2-7.3 s and p orbitals", pages: [327, 339] },
           { book: "levine", where: "§6.5-6.6 Bound-state wave functions and hydrogenlike orbitals", pages: [106, 118] }],
      7:  [{ book: "atkins_qm", where: "§3.12 Probabilities and the radial distribution function", pages: [90, 91] }],
      8:  [{ book: "miessler", where: "§2-2-4 Shielding and Slater's rules", pages: [38, 42] },
           { book: "atkins_pc", where: "Penetration and shielding (the idea behind Slater's rules)", pages: [339, 341] }],
      9:  [{ book: "badgujar", where: "Topic 1 PYQs: hydrogenic energies & radial wavefunctions", pages: [5, 6] }],
      10: [{ book: "badgujar", where: "Topic 1 PYQs: radial nodes & hydrogenic expectation values", pages: [48, 49] }]
    },
    "qchem-05": {
      3:  [{ book: "mcquarrie", where: "§8.1 The variational method", pages: [381, 387] },
           { book: "levine", where: "§8.1 The variation principle", pages: [158, 164] }],
      4:  [{ book: "mcquarrie", where: "§9.2 Classic calculations on a helium atom", pages: [439, 444] },
           { book: "levine", where: "§9.4 Variation treatments of the ground state of helium", pages: [190, 194] }],
      5:  [{ book: "mcquarrie", where: "§8.2 Trial functions that depend linearly on parameters", pages: [387, 395] },
           { book: "levine", where: "§8.5 Linear variation functions", pages: [171, 177] },
           { book: "atkins_qm", where: "§6.10 The Rayleigh-Ritz method", pages: [185, 188] }],
      7:  [{ book: "mcquarrie", where: "§8.4-8.5 Perturbation theory, first order", pages: [397, 404] },
           { book: "levine", where: "§9.2 Nondegenerate perturbation theory", pages: [179, 185] },
           { book: "atkins_qm", where: "§6.1-6.3 Perturbation of a two-level system; first-order energy", pages: [169, 174] }],
      8:  [{ book: "atkins_qm", where: "§6.5 The second-order correction to the energy", pages: [175, 176] }],
      9:  [{ book: "atkins_qm", where: "§6.8 Perturbation theory for degenerate states", pages: [181, 183] },
           { book: "levine", where: "§9.5 Perturbation theory for a degenerate level", pages: [194, 200] }],
      10: [{ book: "badgujar", where: "Topic 1 PYQs: linear variation & secular determinants", pages: [7, 9] }],
      11: [{ book: "badgujar", where: "Topic 1 PYQs: first-order perturbation theory", pages: [35, 36] }]
    },
    "qchem-06": {
      3:  [{ book: "mcquarrie", where: "§10.2-10.4 The hydrogen molecular ion and LCAO molecular orbitals", pages: [501, 515] },
           { book: "levine", where: "§13.3 The hydrogen molecule ion", pages: [294, 300] }],
      4:  [{ book: "mcquarrie", where: "§11.1-11.2 Molecular orbitals and electron configurations of diatomics", pages: [560, 570] },
           { book: "miessler", where: "§5-1 and 5-2 Molecular orbitals of homonuclear diatomics", pages: [121, 129] }],
      5:  [{ book: "atkins_pc", where: "Hybridisation of orbitals (polyatomic molecules)", pages: [367, 369] }],
      6:  [{ book: "levine", where: "§13.9 The valence-bond treatment of H₂", pages: [330, 333] }],
      7:  [{ book: "mcquarrie", where: "§11.6-11.7 The π-electron approximation and Hückel theory", pages: [581, 595] },
           { book: "atkins_pc", where: "Hückel theory of conjugated molecules", pages: [387, 392] }],
      9:  [{ book: "mcquarrie", where: "§11.7 Bond orders (charge density, bond order)", pages: [588, 595] }],
      10: [{ book: "badgujar", where: "Topic 1 PYQs: hybridisation & MO/VB wavefunctions", pages: [3, 4] }],
      11: [{ book: "badgujar", where: "Topic 1 PYQs: Hückel theory (cyclobutadiene & allyl/butadiene)", pages: [1, 2] },
           { book: "badgujar", where: "Topic 1 PYQs: cyclopropenyl & delocalisation energy", pages: [26, 28] }]
    },
    "spec-01": {
      3:  [{ book: "cotton_gt", where: "§3.2–3.6 Symmetry elements and operations", pages: [18, 29] },
           { book: "miessler", where: "§4-1 Symmetry elements and operations", pages: [76, 82] },
           { book: "mcquarrie_simon", where: "§12-2 Symmetry operations and elements", pages: [455, 460] },
{ book: "levine", where: "§12.1 Symmetry elements and operations", pages: [269, 275] }],
      4:  [{ book: "cotton_gt", where: "§3.7 Products of symmetry operations", pages: [29, 32] },
           { book: "levine", where: "§12.2 Products of symmetry operations", pages: [275, 277] },
           { book: "mcquarrie_simon", where: "§12-3 Symmetry operations form a group", pages: [460, 464] }],
      5:  [{ book: "cotton_gt", where: "§3.14–3.15 Classifying molecules into point groups", pages: [54, 61] },
           { book: "miessler", where: "§4-2 Point groups, with the flow chart for assigning them", pages: [82, 92] },
           { book: "levine", where: "§12.5 Symmetry point groups", pages: [279, 289] },
           { book: "cotton", where: "Ch. 3 Point group assignment solutions", pages: [10, 12] }],
      6:  [{ book: "cotton_gt", where: "§4.2–4.3 Representations and the Great Orthogonality Theorem", pages: [78, 90] },
           { book: "atkins_qm", where: "§5.8-5.10 Characters, classes and irreducible representations", pages: [138, 146] },
           { book: "mcquarrie_simon", where: "§12-4 and 12-5 Matrix representations and the C₃ᵥ group", pages: [464, 471] }],
      7:  [{ book: "cotton_gt", where: "§4.4 Character tables", pages: [90, 95] },
           { book: "miessler", where: "§4-3 Properties and representations of groups; character tables", pages: [92, 102] },
           { book: "mcquarrie_simon", where: "§12-6 Character tables", pages: [471, 474] }],
      8:  [{ book: "cotton_gt", where: "§10.3 Symmetry types of the normal modes", pages: [309, 315] },
           { book: "atkins_qm", where: "§5.11 The reduction of representations", pages: [146, 147] },
           { book: "miessler", where: "§4-4 Reducible representations in examples and applications", pages: [103, 109] },
           { book: "cotton", where: "Ch. 6 Reducible representation worked solutions", pages: [21, 25] },
           { book: "mcquarrie_simon", where: "§12-7 Character relations and reducing a representation", pages: [474, 480] }],
      9:  [{ book: "cotton_gt", where: "§5.2–5.3 Direct products and nonzero matrix elements", pages: [105, 113] },
           { book: "atkins_qm", where: "§5.14-5.16 Direct products and vanishing integrals", pages: [152, 158] },
           { book: "mcquarrie_simon", where: "§12-8 Which integrals vanish by symmetry", pages: [480, 484] }],
      10: [{ book: "cotton_gt", where: "§10.6 Selection rules for vibrational transitions", pages: [324, 328] },
           { book: "miessler", where: "§4-4-2 Molecular vibrations: counting IR and Raman active modes", pages: [103, 109] }],
      12: [{ book: "levine", where: "§12.3-12.4 Symmetry, dipole moments and optical activity", pages: [277, 279] },
           { book: "miessler", where: "§4-4-1 Chirality", pages: [102, 103] }],
      13: [{ book: "badgujar", where: "Topic 11 PYQs: point groups & symmetry elements", pages: [251, 255] }],
      14: [{ book: "badgujar", where: "Topic 11 PYQs: character tables, IR & Raman activity", pages: [260, 264] }]
    },
    "spec-03": {
      3: [{ book: "banwell", where: "§1.3 & §1.7 Spectral regions, intensities & line broadening", pages: [6, 11] },
           { book: "banwell", where: "§1.7 Linewidths (natural, Doppler, collision broadening)", pages: [22, 25] },
           { book: "atkins_pc", where: "§13.2–13.3 Intensities & spectral linewidths", pages: [432, 439] },
           { book: "mcquarrie_simon", where: "§13-1 Regions of the electromagnetic spectrum", pages: [495, 497] }],
      5: [{ book: "mcquarrie_simon", where: "§13-4 Spacing of pure rotational lines (distortion)", pages: [503, 504] }],
      7: [{ book: "mcquarrie_simon", where: "§13-2 and 13-3 Vibration–rotation bands", pages: [497, 503] }],
      9: [{ book: "mcquarrie_simon", where: "§13-9 Normal modes of polyatomic molecules", pages: [518, 521] }],
      4: [{ book: "banwell", where: "§2.2–2.3 Rotational spectra of rigid & non-rigid diatomics", pages: [42, 58] },
           { book: "atkins_pc", where: "§13.4–13.6 Pure rotation spectra & selection rules", pages: [441, 448] },
           { book: "badgujar", where: "Topic 13 PYQs: rotational spectroscopy", pages: [286, 290] }],
      6: [{ book: "banwell", where: "§3.1–3.2 Vibrating diatomic, anharmonicity & P/R branches", pages: [72, 85] },
           { book: "atkins_pc", where: "§13.9–13.12 Molecular vibrations, Morse anharmonicity & P/R branches", pages: [452, 458] },
           { book: "mcquarrie_simon", where: "§13-5 Overtones and anharmonicity", pages: [504, 507] },
           { book: "badgujar", where: "Topic 13 PYQs: vibrational & rovibrational spectroscopy", pages: [291, 296] }],
      8: [{ book: "banwell", where: "§4.1–4.3 Pure rotational & vibrational Raman spectra", pages: [124, 141] },
           { book: "banwell", where: "§4.5 Structure determination & mutual exclusion rule", pages: [148, 151] },
           { book: "atkins_pc", where: "§13.7 Rotational Raman & §13.16–13.17 mutual exclusion", pages: [449, 450] },
           { book: "badgujar", where: "Topic 13 PYQs: Raman spectroscopy", pages: [297, 302] }]
    },
    "inorg-01": {
      3: [{ book: "miessler", where: "§3-2 VSEPR theory, lone pairs & electronegativity effects", pages: [57, 64] },
           { book: "huheey", where: "Ch. 6 VSEPR, Berry pseudorotation & Bent's rule", pages: [203, 219] },
           { book: "jd_lee", where: "§3.6 VSEPR theory & back bonding", pages: [69, 79] },
           { book: "badgujar", where: "Topic 2 PYQs: VSEPR & Bent's rule", pages: [50, 55] }],
      8: [{ book: "miessler", where: "§8-5–8-6 Group 13–14 (boranes, silanes, inert pair)", pages: [256, 267] },
           { book: "huheey", where: "Ch. 18 First/second-row anomalies, pπ–dπ & d-orbital use", pages: [857, 874] },
           { book: "jd_lee", where: "§10.12–10.14 Boron hydrides & diborane", pages: [404, 408] },
           { book: "badgujar", where: "Topic 4 PYQs: s- and p-block elements", pages: [71, 76] }]
    },
    "inorg-02": {
      4: [{ book: "miessler", where: "§15-4 Cluster compounds: boranes, carboranes & carbonyl clusters", pages: [572, 587] },
           { book: "huheey", where: "Ch. 16 Boron cage compounds & metal clusters (Wade's rules)", pages: [789, 807] },
           { book: "gupta_elias", where: "§10.3–10.4 Multinuclear clusters, Mingos rules & isolobal analogy", pages: [182, 196] },
           { book: "badgujar", where: "Topic 9 PYQs: boranes, Wade's rules & metal clusters", pages: [221, 227] }],
      7: [{ book: "miessler", where: "§7-7 Silicates & aluminosilicates", pages: [232, 236] },
           { book: "huheey", where: "Ch. 16 Silicates, chains & phosphazene rings", pages: [755, 770] },
           { book: "jd_lee", where: "§10.26–10.27 Classification of silicates", pages: [428, 434] },
           { book: "badgujar", where: "Topic 9 PYQs: silicates & isolobal fragments", pages: [228, 233] }]
    },
    "coord-01": {
      3: [{ book: "miessler", where: "§10-3 & 10-5 LFT, CFSE & Jahn–Teller distortion", pages: [346, 352] },
           { book: "huheey", where: "Ch. 11 CFSE & tetrahedral/octahedral splitting", pages: [394, 405] },
           { book: "badgujar", where: "Topic 5 & Topic 10 PYQs: magnetism & inorganic mechanisms", pages: [99, 104] }],
      6: [{ book: "miessler", where: "§10-5 Jahn–Teller effect", pages: [370, 373] }],
      7: [{ book: "miessler", where: "§11-2–11-3 Term symbols, Orgel & Tanabe–Sugano diagrams", pages: [382, 398] },
           { book: "huheey", where: "Ch. 11 Electronic spectra of complexes", pages: [433, 448] },
           { book: "badgujar", where: "Topic 7 PYQs: term symbols & electronic spectroscopy", pages: [159, 165] }],
      10: [{ book: "miessler", where: "§12-7–12-8 trans-effect & inner/outer-sphere electron transfer", pages: [437, 445] },
           { book: "huheey", where: "Ch. 13 Mechanisms of redox reactions", pages: [557, 565] },
           { book: "badgujar", where: "Topic 10 PYQs: substitution & redox mechanisms", pages: [238, 243] }]
    },
    "coord-02": {
      3: [{ book: "gupta_elias", where: "§2.2–2.3 The 18-electron rule & M–M bond counting", pages: [18, 26] },
           { book: "miessler", where: "§13-3–13-4 18-Electron rule & carbonyl ligands", pages: [464, 474] },
           { book: "badgujar", where: "Topic 8 PYQs: 18e rule & carbonyl IR", pages: [176, 182] }],
      5: [{ book: "gupta_elias", where: "§3.1 Metal carbonyls: π-backbonding & IR ν(CO)", pages: [32, 37] },
           { book: "huheey", where: "Ch. 15 Metal carbonyls & bonding", pages: [631, 642] }],
      7: [{ book: "gupta_elias", where: "§8.1–8.3 Oxidative addition, reductive elimination & migratory insertion", pages: [127, 146] },
           { book: "miessler", where: "§14-1–14-2 Organometallic reaction mechanisms", pages: [524, 534] }],
      8: [{ book: "gupta_elias", where: "§12.1.2 Wilkinson's hydrogenation catalyst", pages: [222, 227] },
           { book: "gupta_elias", where: "§14.2–14.6 Monsanto, Cativa & Wacker catalytic cycles", pages: [258, 265] },
           { book: "miessler", where: "§14-3 Organometallic catalysts", pages: [535, 545] },
           { book: "badgujar", where: "Topic 8 PYQs: homogeneous catalysis cycles", pages: [187, 193] }]
    },
    "org-01": {
      3: [{ book: "badgujar", where: "Topic 14 PYQs: Hückel, Möbius & homoaromaticity", pages: [316, 321] }],
      5: [{ book: "joule_mills", where: "§2.1–2.3 Electrophilic and nucleophilic substitution on heteroaromatics", pages: [16, 22] }],
      6: [{ book: "sykes", where: "Ch. 5 Carbocations, non-classical ions & rearrangements", pages: [101, 114] },
           { book: "sykes", where: "Ch. 13 Linear free energy relationships (Hammett ρσ)", pages: [358, 365] },
           { book: "badgujar", where: "Topic 15 PYQs: Hammett equation & NGP", pages: [525, 530] }],
      7: [{ book: "carruthers", where: "§4.2 Carbenes (singlet vs triplet reactivity)", pages: [299, 307] },
           { book: "badgujar", where: "Topic 15 PYQs: reactive intermediates & carbenes", pages: [325, 330] }]
    },
    "org-02": {
      3: [{ book: "nasipuri", where: "§4.3–4.4 CIP configurational nomenclature, E and Z", pages: [46, 56] },
          { book: "badgujar", where: "Topic 16 PYQs: stereochemistry, topicity & conformational analysis", pages: [586, 593] }],
      4: [{ book: "nasipuri", where: "§5.2–5.5 Axial chirality: allenes, spiranes and biphenyls", pages: [70, 80] }],
      5: [{ book: "nasipuri", where: "§6.1–6.3 Topicity and prochirality", pages: [102, 115] }],
      6: [{ book: "nasipuri", where: "§9.5 Conformations of acyclic molecules", pages: [212, 219] }],
      7: [{ book: "nasipuri", where: "§10.2–10.4 Conformations of cyclohexanes", pages: [230, 251] }],
      8: [{ book: "nasipuri", where: "§12.4 Conformation, reactivity and mechanism in rings", pages: [333, 340] },
          { book: "sykes", where: "§4.4.6 Stereochemistry of neighbouring group participation", pages: [93, 98] }],
      9: [{ book: "nasipuri", where: "§13.3 Acyclic stereoselection (Cram and Felkin–Anh)", pages: [389, 400] },
          { book: "clayden", where: "Ch. 34 Diastereoselectivity: Felkin–Anh & Cram chelation", pages: [887, 894] },
           { book: "carruthers", where: "§1.1.3.1 Stereoselective carbonyl & aldol induction", pages: [31, 40] }]
    },
    "ospec-01": {
      3: [{ book: "silverstein", where: "§2.6 Index of hydrogen deficiency (DBE) & Ch. 3 IR carbonyl shifts", pages: [92, 100] }],
      4: [{ book: "badgujar", where: "Topic 17 PYQs: combined UV, IR, NMR & MS spectroscopy", pages: [630, 637] }],
      6: [{ book: "banwell_full", where: "§7.2.1 The chemical shift", pages: [215, 220] },
          { book: "atkins_pc", where: "§15.2–15.6 NMR chemical shifts & spin–spin splitting", pages: [515, 531] }],
      7: [{ book: "banwell_full", where: "§7.2.2–7.2.3 Spin–spin coupling", pages: [220, 227] }],
      8: [{ book: "banwell_full", where: "§7.3 NMR of nuclei other than hydrogen: ¹³C", pages: [234, 241] }],
      9: [{ book: "silverstein", where: "§2.4–2.8 Mass spectrometry: isotope clusters & McLafferty rearrangement", pages: [7, 15] }]
    },
    "ospec-02": {
      3: [{ book: "sykes", where: "Ch. 12 Symmetry-controlled reactions", pages: [340, 349] }],
      4: [{ book: "singh_pericyclic", where: "§2.4–2.6 Electrocyclic FMO & Woodward–Hoffmann rules", pages: [46, 50] },
          { book: "nasipuri", where: "§14.2 Electrocyclic reactions", pages: [426, 431] }],
      5: [{ book: "singh_pericyclic", where: "§3.2–3.4 Cycloadditions & Woodward–Hoffmann rules", pages: [80, 86] },
          { book: "nasipuri", where: "§14.3 Cycloaddition reactions", pages: [432, 441] }],
      6: [{ book: "nasipuri", where: "§14.4 Sigmatropic rearrangements", pages: [442, 450] },
{ book: "singh_pericyclic", where: "Ch. 4 Sigmatropic rearrangements (Cope, Claisen, [1,j]-shifts)", pages: [111, 118] },
           { book: "carruthers", where: "§3.6 [3,3]-Sigmatropic Cope & Claisen rearrangements", pages: [238, 245] },
           { book: "badgujar", where: "Topic 18 PYQs: pericyclic reactions", pages: [674, 679] }],
      8: [{ book: "singh_pericyclic", where: "§7.1 & §7.3 Norrish Type I & Type II cleavage", pages: [184, 190] },
           { book: "singh_pericyclic", where: "§7.3 γ-Hydrogen abstraction (Norrish II)", pages: [207, 211] },
           { book: "singh_pericyclic", where: "§8.6 Di-π-methane rearrangement", pages: [251, 257] },
           { book: "badgujar", where: "Topic 19 PYQs: organic photochemistry", pages: [717, 722] }]
    },
    "spec-02": {
      3: [{ book: "atkins_pc", where: "§20.1 Lattices and unit cells", pages: [697, 699] }],
      6: [{ book: "atkins_pc", where: "§20.2 The identification of lattice planes (Miller indices)", pages: [700, 701] }],
      8: [{ book: "atkins_pc", where: "§20.3 The investigation of structure: Bragg's law", pages: [702, 707] }],
      10: [{ book: "atkins_pc", where: "§20.5 Metallic solids: close packing", pages: [715, 716] }],
      11: [{ book: "atkins_pc", where: "§20.6 Ionic solids", pages: [717, 719] }],
      12: [{ book: "badgujar", where: "Topic 12 PYQs: solid state", pages: [270, 273] }]
    },
    "hsc-03": {
      3: [{ book: "jd_lee", where: "§5.1–5.2 Double salts, coordination compounds and Werner's work", pages: [171, 173] }],
      5: [{ book: "jd_lee", where: "Nomenclature of coordination compounds", pages: [196, 198] }],
      6: [{ book: "jd_lee", where: "§5.17 Isomerism", pages: [199, 206] }],
      8: [{ book: "jd_lee", where: "Chapter 6: concentration and reduction of ores", pages: [220, 225] }],
      9: [{ book: "jd_lee", where: "§6.7 Thermodynamics of reduction and the Ellingham diagram", pages: [229, 231] }]
    },
    "hsc-04": {
      3: [{ book: "sykes", where: "§1.2–1.3 Hybridisation and bonding in carbon compounds", pages: [4, 10] }],
      4: [{ book: "sykes", where: "§1.5 Inductive, mesomeric and hyperconjugation effects", pages: [20, 26] }],
      5: [{ book: "sykes", where: "Ch. 5 Carbocations, electron-deficient N and O atoms", pages: [101, 110] }],
      7: [{ book: "sykes", where: "§7.3–7.4 Orientation of addition to C=C", pages: [184, 188] }],
      8: [{ book: "sykes", where: "§1.3.6 Benzene and aromaticity", pages: [14, 18] }]
    },
    "hsc-01": {
      1: [{ book: "skoog", where: "§4A Important units of measurement & the mole", pages: [62, 66] },
          { book: "atkins_pc", where: "Appendix 1 Quantities, units, and molarity", pages: [960, 962] }],
      2: [{ book: "skoog", where: "§4C Chemical stoichiometry", pages: [75, 78] }],
      3: [{ book: "skoog", where: "§4B Solutions and their concentrations", pages: [67, 74] }]
    },
    "hsc-02": {
      1:  [{ book: "mcquarrie_simon", where: "§19-7 Enthalpy and the heat at constant pressure", pages: [780, 783] },
           { book: "atkins_pc", where: "§2.7 Thermochemistry (ΔH and ΔU)", pages: [49, 55] }],
      2:  [{ book: "mcquarrie_simon", where: "§22-1 and 22-2 Helmholtz and Gibbs energies", pages: [881, 888] },
           { book: "atkins_pc", where: "§3.5–3.6 Gibbs energy & spontaneity", pages: [94, 100] }],
      3:  [{ book: "mcquarrie_simon", where: "§24-1 to 24-3 Equilibrium constants and Gibbs energy", pages: [963, 971] },
           { book: "atkins_pc", where: "§7.1–7.4 Chemical equilibrium & Le Chatelier", pages: [200, 208] }]
    },
    "hsc-05": {
      3:  [{ book: "finar_2", where: "Ch. VII Ring structure of monosaccharides and mutarotation", pages: [235, 241] },
           { book: "finar_2", where: "Ch. VII Disaccharides and polysaccharides", pages: [272, 284] }],
      4:  [{ book: "finar_2", where: "Ch. XIII Amino acids: zwitterions and isoelectric point", pages: [566, 568] },
           { book: "finar_2", where: "Ch. XIII Structure of proteins", pages: [575, 580] }],
      5:  [{ book: "finar_2", where: "Ch. XVI Nucleic acids, nucleosides and nucleotides", pages: [722, 735] }],
      6:  [{ book: "gowariker", where: "§1.2–1.4 What polymers are and how they are classified", pages: [6, 14] }],
      7:  [{ book: "finar_2", where: "Ch. XVIII Chemotherapy: sulphonamides and antimalarials", pages: [773, 777] }]
    },
    "hsc-jee": {
      1:  [{ book: "jd_lee", where: "§5.9–5.14 Crystal field theory & magnetism", pages: [182, 195] }],
      2:  [{ book: "jd_lee", where: "Ch. 6 Metallurgy & Ellingham diagrams", pages: [218, 226] }],
      3:  [{ book: "sykes", where: "Ch. 5 Carbocations & reactivity", pages: [101, 110] },
           { book: "carruthers", where: "§1.1.3 The aldol reaction", pages: [27, 36] }],
      4:  [{ book: "finar_2", where: "Ch. XVIII Chemotherapy: sulphonamides and antimalarials", pages: [773, 777] }]
    }
  }
};
