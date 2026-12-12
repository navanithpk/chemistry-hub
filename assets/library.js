// The Library: recommended books + free resources, and which pages go with which lesson step.
// Books: put the PDF in chemistry-hub/library/ under the `file` name below, then set have: true.
// offset = (PDF page number) - (printed page number). If a scan has repeated or missing pages, use
// offsets: [[fromPrintedPage, offset], ...] instead; the last entry whose page is <= the page wins.
// module = 1-based index into MODULES (lessons.js); 0 = general / exam practice.
window.LIBRARY = {
  books: {
    // 0 · Exam practice
    badgujar: { module: 0, title: "Chemical Sciences CSIR-NET & GATE: Topicwise Complete Solution", author: "Vivek C. Badgujar et al.", level: "start", why: "The topic-wise question bank used for every 'Exam lens' step. Use it for previous-year questions after each lesson.", file: "badgujar-2024.pdf", have: true, edition: "4th edition (2024)" },
    // 2 · Quantum Chemistry & Atomic Structure
    mcquarrie: { module: 2, title: "Quantum Chemistry", author: "Donald A. McQuarrie", level: "start", why: "The clearest chemistry-first quantum course: box, oscillator, rotor, hydrogen, variation and perturbation theory, bonding and Hückel theory, all with worked examples.", file: "mcquarrie.pdf", have: true, offset: 14, edition: "2nd edition (University Science Books, 2008)" },
    levine: { module: 2, title: "Quantum Chemistry", author: "Ira N. Levine", level: "alt", why: "A second voice with more rigour: operators, perturbation theory, symmetry and molecular orbitals. Use it when McQuarrie's argument does not click.", file: "levine.pdf", have: true, offset: 18, edition: "Allyn and Bacon (scan)" },
    atkins_qm: { module: 2, title: "Molecular Quantum Mechanics", author: "Atkins & Friedman", level: "ref", why: "Angular momentum, group theory in quantum mechanics, perturbation theory and the Rayleigh-Ritz method at MSc depth.", file: "atkins-qm.pdf", have: true, offset: 15, edition: "4th edition (Oxford)" },
    atkins_pc: { module: 2, title: "Atkins' Physical Chemistry", author: "Atkins, de Paula & Keeler", level: "alt", why: "The standard physical-chemistry text: atomic structure, molecular structure, Hückel theory and spectroscopy in one place.", file: "atkins-pc.pdf", have: true, offset: 32, edition: "8th edition" },
    // 3 · Symmetry, Spectroscopy & Solid State
    banwell: { module: 3, title: "Fundamentals of Molecular Spectroscopy", author: "C. N. Banwell & E. M. McCash", level: "start", why: "Rotational, vibrational, Raman and electronic spectra, with symmetry arguments. A scan (no text layer).", file: "banwell.pdf", have: true, edition: "4th edition" },
    cotton: { module: 3, title: "Chemical Applications of Group Theory: Solutions", author: "F. Albert Cotton", level: "ref", why: "Worked answers to the problems of Cotton's group-theory text. Use after the lesson for extra practice.", file: "cotton-solutions.pdf", have: true, edition: "3rd edition, solutions manual (scan)" },
    // 4 · Chemical Bonding & Main Group
    miessler: { module: 4, title: "Inorganic Chemistry", author: "Miessler, Fischer & Tarr", level: "start", why: "Symmetry and point groups, molecular orbitals of diatomics and polyatomics, with many drawings. Your main inorganic book.", file: "miessler.pdf", have: true, offsets: [[1, 9], [52, 10], [120, 9]], edition: "5th edition", note: "The scan is missing a few printed pages (for example 119, 130 and 131); the readings avoid them." },
    huheey: { module: 4, title: "Inorganic Chemistry: Principles of Structure and Reactivity", author: "Huheey, Keiter & Keiter", level: "ref", why: "The deeper reference for periodic trends, bonding and main-group chemistry.", file: "huheey.pdf", have: true, edition: "4th edition (converted from DjVu)" },
    jd_lee: { module: 4, title: "Concise Inorganic Chemistry", author: "J. D. Lee", level: "alt", why: "Descriptive inorganic chemistry for quick revision before the exam.", file: "jd-lee.pdf", have: true, edition: "5th edition" },
    // 5 · Coordination, Organometallics & Bioinorganic
    gupta_elias: { module: 5, title: "Basic Organometallic Chemistry", author: "B. D. Gupta & A. J. Elias", level: "start", why: "Organometallic reaction types, the 18-electron rule and catalytic cycles at the level CSIR asks.", file: "gupta-elias.pdf", have: true, edition: "2nd edition" },
    // 6 · Organic Mechanisms, Reagents & Stereochemistry
    clayden: { module: 6, title: "Organic Chemistry", author: "Clayden, Greeves & Warren", level: "start", why: "The best explanation of organic mechanisms for a chemist rebuilding from the ground up.", file: "clayden.pdf", have: false, edition: "1st edition", note: "⚠️ Only a .djvu file is present, which a browser cannot show. Convert it to clayden.pdf to switch the links on." },
    sykes: { module: 6, title: "A Guidebook to Mechanism in Organic Chemistry", author: "Peter Sykes", level: "alt", why: "Short, direct mechanism chapters: substitution, elimination, addition and carbonyl chemistry.", file: "sykes.pdf", have: true, edition: "6th edition" },
    carruthers: { module: 6, title: "Modern Methods of Organic Synthesis", author: "W. Carruthers & I. Coldham", level: "ref", why: "Reagents and synthetic methods at the level of the Part C reagent questions.", file: "carruthers.pdf", have: true, edition: "4th edition" },
    nasipuri: { module: 6, title: "Stereochemistry of Organic Compounds", author: "D. Nasipuri", level: "start", why: "The standard stereochemistry text for Indian MSc courses.", file: "nasipuri.pdf", have: false, edition: "2nd edition", note: "⚠️ The file nasipuri.pdf in the library folder is empty (0 bytes). Please copy the book in again." },
    // 7 · Organic Spectroscopy, Pericyclic, Photo & Heterocycles
    silverstein: { module: 7, title: "Spectrometric Identification of Organic Compounds", author: "Silverstein, Webster & Kiemle", level: "start", why: "IR, NMR and mass-spectral interpretation with data tables and problems.", file: "silverstein.pdf", have: true, edition: "6th edition (converted from DjVu)" },
    singh_pericyclic: { module: 7, title: "Photochemistry and Pericyclic Reactions", author: "J. Singh & J. Singh", level: "start", why: "Woodward-Hoffmann rules and photochemistry in the form CSIR tests them.", file: "singh-pericyclic.pdf", have: true, edition: "3rd edition" }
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
    "qchem-01": {
      3:  [{ book: "mcquarrie", where: "§4.2 Quantum-mechanical operators and classical variables", pages: [147, 149] },
           { book: "levine", where: "§3.1 Operators", pages: [26, 29] }],
      4:  [{ book: "mcquarrie", where: "§4.5 Hermitian operators", pages: [156, 160] },
           { book: "levine", where: "§7.2 Hermitian operators", pages: [125, 130] }],
      6:  [{ book: "mcquarrie", where: "§4.3 Observable quantities and eigenvalues", pages: [149, 153] },
           { book: "levine", where: "§3.2 Eigenfunctions and eigenvalues", pages: [29, 30] }],
      7:  [{ book: "mcquarrie", where: "§4.4 The commutator of two operators", pages: [153, 156] },
           { book: "atkins_qm", where: "§4.1 Commutation relations of angular momentum, as worked examples of commutators", pages: [99, 100] }],
      9:  [{ book: "mcquarrie", where: "§3.7 Average values in quantum mechanics", pages: [110, 112] },
           { book: "levine", where: "§3.7 Average values", pages: [41, 44] }],
      10: [{ book: "mcquarrie", where: "§4.8 Probability of a measurement and Fourier coefficients", pages: [165, 170] },
           { book: "levine", where: "§7.6 Measurement and the superposition of states", pages: [141, 145] }],
      11: [{ book: "mcquarrie", where: "§4.7 Commuting operators; §3.8 Uncertainty principle", pages: [164, 165] },
           { book: "levine", where: "§7.4 Eigenfunctions of commuting operators", pages: [134, 137] }]
    },
    "qchem-02": {
      3:  [{ book: "mcquarrie", where: "§3.5 Quantized energies and §3.6 Normalised wave functions of the box", pages: [105, 110] },
           { book: "levine", where: "§2.2 Particle in a one-dimensional box", pages: [18, 24] }],
      5:  [{ book: "mcquarrie", where: "§3.7 Average quantities (⟨x⟩, ⟨p⟩, ⟨p²⟩ in the box)", pages: [110, 112] }],
      8:  [{ book: "mcquarrie", where: "§3.9 Particle in a three-dimensional box (two-dimensional case first)", pages: [114, 118] },
           { book: "levine", where: "§3.5 Particle in a three-dimensional box", pages: [37, 40] }],
      9:  [{ book: "levine", where: "§3.6 Degeneracy", pages: [40, 41] }]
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
           { book: "atkins_qm", where: "§4.8 Spin", pages: [110, 111] }]
    },
    "qchem-04": {
      3:  [{ book: "mcquarrie", where: "§7.1 The Schrödinger equation for a hydrogen atom", pages: [321, 327] },
           { book: "levine", where: "§6.4 The hydrogen atom", pages: [98, 106] }],
      4:  [{ book: "mcquarrie", where: "§1.5-1.6 The hydrogen spectrum and the Rydberg formula", pages: [12, 16] }],
      5:  [{ book: "mcquarrie", where: "§7.2-7.3 s and p orbitals", pages: [327, 339] },
           { book: "levine", where: "§6.5-6.6 Bound-state wave functions and hydrogenlike orbitals", pages: [106, 118] }],
      7:  [{ book: "atkins_qm", where: "§3.12 Probabilities and the radial distribution function", pages: [90, 91] }],
      8:  [{ book: "miessler", where: "§2-2 Many-electron atoms: Slater's rules and effective nuclear charge", pages: [37, 39] },
           { book: "atkins_pc", where: "Penetration and shielding (the idea behind Slater's rules)", pages: [339, 341] }]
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
           { book: "levine", where: "§9.5 Perturbation theory for a degenerate level", pages: [194, 200] }]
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
      9:  [{ book: "mcquarrie", where: "§11.7 Bond orders (charge density, bond order)", pages: [588, 595] }]
    },
    "spec-01": {
      3:  [{ book: "miessler", where: "§4-1 Symmetry elements and operations", pages: [76, 82] },
           { book: "levine", where: "§12.1 Symmetry elements and operations", pages: [269, 275] }],
      4:  [{ book: "levine", where: "§12.2 Products of symmetry operations", pages: [275, 277] }],
      5:  [{ book: "miessler", where: "§4-2 Point groups, with the flow chart for assigning them", pages: [82, 92] },
           { book: "levine", where: "§12.5 Symmetry point groups", pages: [279, 289] }],
      6:  [{ book: "atkins_qm", where: "§5.8-5.10 Characters, classes and irreducible representations", pages: [138, 146] }],
      7:  [{ book: "miessler", where: "§4-3 Properties and representations of groups; character tables", pages: [92, 102] }],
      8:  [{ book: "atkins_qm", where: "§5.11 The reduction of representations", pages: [146, 147] },
           { book: "miessler", where: "§4-4 Reducible representations in examples and applications", pages: [103, 109] }],
      9:  [{ book: "atkins_qm", where: "§5.14-5.16 Direct products and vanishing integrals", pages: [152, 158] }],
      10: [{ book: "miessler", where: "§4-4-2 Molecular vibrations: counting IR and Raman active modes", pages: [103, 109] }],
      12: [{ book: "levine", where: "§12.3-12.4 Symmetry, dipole moments and optical activity", pages: [277, 279] },
           { book: "miessler", where: "§4-4-1 Chirality", pages: [102, 103] }]
    }
  }
};
