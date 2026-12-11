import type { ChemUnit } from "./types";
import { cft, fill, match, mcq, tap, tf } from "./helpers";

export const unit5: ChemUnit = {
  id: "coordination",
  number: 5,
  title: "Coordination Compounds",
  blurb: "Werner, names, isomers, VBT and CFT",
  color: "unit-5",
  examFlags: [
    "IUPAC naming of mononuclear complexes (and writing formulas from names)",
    "Ionisation, hydrate, linkage, coordination and optical isomerism",
    "CFT: d-orbital splitting in octahedral fields, Δo vs P, high/low spin, colour",
  ],
  skills: [
    {
      id: "u5-werner",
      title: "Werner & vocabulary",
      subtitle: "Primary vs secondary valence",
      notes: [
        {
          kind: "p",
          text: "Alfred Werner (1893) said a metal ion has two valences. Primary valence = oxidation number (ionisable). Secondary valence = coordination number (not ionisable, directed in space).",
        },
        {
          kind: "example",
          title: "CoCl3 · n NH3",
          body: "CoCl3·6NH3: 3 Cl− precipitate with AgNO3, formula [Co(NH3)6]Cl3. CoCl3·5NH3: only 2 Cl− precipitate, [Co(NH3)5Cl]Cl2. One Cl has entered the coordination sphere.",
        },
        {
          kind: "table",
          headers: ["Term", "Meaning"],
          rows: [
            ["Coordination entity", "The metal + ligands inside the square brackets"],
            ["Central atom/ion", "The Lewis acid (electron-pair acceptor)"],
            ["Ligand", "The Lewis base (electron-pair donor) bound to the metal"],
            ["Coordination number", "Number of ligand donor atoms attached"],
            ["Coordination sphere", "Everything inside [ ]"],
            ["Coordination polyhedron", "Shape: octahedral, tetrahedral, square planar"],
            ["Homoleptic", "All ligands the same, e.g. [Co(NH3)6]3+"],
            ["Heteroleptic", "More than one kind of ligand"],
          ],
        },
        {
          kind: "bullets",
          items: [
            "Unidentate: one donor atom (Cl−, NH3, H2O, CN−).",
            "Didendate: en, ox2−, C2O42−.",
            "Polydentate / chelate: EDTA4− is hexadentate. Chelates are extra stable (chelate effect).",
            "Ambidentate: two possible donor atoms — NO2− (N) vs ONO− (O); SCN− vs NCS−.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u5-w-q1",
          "Secondary valence of Werner is today's",
          ["oxidation number", "coordination number", "atomic number", "mass number"],
          1,
          "Secondary valence = CN, directed in space. Primary = OS.",
        ),
        tap(
          "u5-w-q2",
          "EDTA4− is",
          ["unidentate", "bidentate", "hexadentate", "ambidentate"],
          2,
          "Six donor atoms. Classic hexadentate chelating ligand.",
        ),
        tf(
          "u5-w-q3",
          "A homoleptic complex has only one kind of ligand.",
          true,
          "[Ni(CO)4] and [Co(NH3)6]3+ are homoleptic.",
        ),
        match(
          "u5-w-q4",
          [
            { left: "en", right: "bidentate" },
            { left: "CN−", right: "unidentate" },
            { left: "NO2− / ONO−", right: "ambidentate" },
            { left: "EDTA", right: "hexadentate" },
          ],
          "Ligand classification is a 2-mark banker.",
        ),
        fill(
          "u5-w-q5",
          "The species written inside square brackets is the coordination _____.",
          "sphere",
          "Also called the coordination entity.",
          ["entity", "sphere"],
        ),
      ],
    },
    {
      id: "u5-names",
      title: "Nomenclature",
      subtitle: "How to name a complex",
      notes: [
        {
          kind: "bullets",
          items: [
            "Name ligands first (alphabetical), then the metal.",
            "Anionic ligands end in -o: chloro, cyano, oxalato, hydroxo. Neutral keep their name (ammine, aqua, carbonyl, nitrosyl).",
            "Prefixes: di, tri, tetra. For complicated ligands (en, EDTA) use bis, tris, tetrakis.",
            "If the complex is an anion, the metal ends in -ate (ferrate, cuprate, argentate, aurate).",
            "Oxidation number of the metal in Roman numerals in brackets: iron(III), cobalt(II).",
            "Cation is named before anion, as in simple salts.",
          ],
        },
        {
          kind: "example",
          title: "Read these until they feel automatic",
          body: "[Co(NH3)6]Cl3 = hexaamminecobalt(III) chloride. K3[Fe(CN)6] = potassium hexacyanoferrate(III). [Pt(NH3)2Cl2] = diamminedichloridoplatinum(II). [Ni(CO)4] = tetracarbonylnickel(0).",
        },
      ],
      exercises: [
        mcq(
          "u5-n-q1",
          "[Co(NH3)6]Cl3 is",
          [
            "hexachlorocobalt(III) ammine",
            "hexaamminecobalt(III) chloride",
            "cobalt hexammine trichloride",
            "hexaamminecobalt(0) chloride",
          ],
          1,
          "Six ammine ligands, Co is +3, three chlorides outside.",
        ),
        fill(
          "u5-n-q2",
          "K3[Fe(CN)6] is potassium hexacyanoferrate(_____).",
          "III",
          "Fe is +3: 3 K+ and 6 CN− mean Fe must be +3. Anionic complex → ferrate.",
          ["3", "iii", "III"],
        ),
        tf(
          "u5-n-q3",
          "The ligand NH3 is named 'ammine' (two m's) in complexes.",
          true,
          "Ammine, not amine. Aqua not water. Carbonyl not carbon monoxide.",
        ),
        match(
          "u5-n-q4",
          [
            { left: "Cl−", right: "chlorido / chloro" },
            { left: "H2O", right: "aqua" },
            { left: "CO", right: "carbonyl" },
            { left: "NH3", right: "ammine" },
          ],
          "These four names appear in almost every naming question.",
        ),
        tap(
          "u5-n-q5",
          "When the complex ion is negative, the metal name ends in",
          ["-ium", "-ate", "-ic", "-ide"],
          1,
          "Ferrate, cuprate, nickelate, chromate (for Cr in anions), etc.",
        ),
      ],
    },
    {
      id: "u5-isomers",
      title: "Isomerism",
      subtitle: "Same formula, different arrangement",
      notes: [
        {
          kind: "table",
          caption: "Structural isomerism",
          headers: ["Type", "What differs", "Example"],
          rows: [
            ["Ionisation", "which ion is inside vs outside [ ]", "[Co(NH3)5Br]SO4 vs [Co(NH3)5SO4]Br"],
            ["Hydrate", "water inside vs outside", "[Cr(H2O)6]Cl3 vs [Cr(H2O)5Cl]Cl2·H2O"],
            ["Linkage", "ambidentate ligand binds through a different atom", "[Co(NH3)5(NO2)]2+ vs [Co(NH3)5(ONO)]2+"],
            ["Coordination", "ligands swap between two metals", "[Cu(NH3)4][PtCl4] vs [Pt(NH3)4][CuCl4]"],
          ],
        },
        {
          kind: "table",
          caption: "Stereoisomerism",
          headers: ["Type", "Where you see it"],
          rows: [
            ["Geometrical (cis–trans)", "Ma4b2 octahedral; Ma2b2 square planar. trans-Pt(NH3)2Cl2 is anticancer cisplatin's isomer."],
            ["Facial / meridional", "Ma3b3 octahedral"],
            ["Optical", "Non-superimposable mirror images. [Co(en)3]3+; cis-[Co(en)2Cl2]+. trans is usually not optical."],
          ],
        },
        {
          kind: "p",
          text: "Cisplatin (cis-[Pt(NH3)2Cl2]) is a chemotherapy drug. The trans isomer is inactive. Geometry is not decoration — it is the medicine.",
        },
      ],
      exercises: [
        mcq(
          "u5-i-q1",
          "[Co(NH3)5Br]SO4 and [Co(NH3)5SO4]Br are",
          ["linkage isomers", "optical isomers", "ionisation isomers", "the same compound"],
          2,
          "Different ions are ionisable. AgNO3 / BaCl2 tests tell them apart.",
        ),
        tap(
          "u5-i-q2",
          "NO2 bound through N vs O is",
          ["hydrate isomerism", "linkage isomerism", "coordination isomerism", "optical isomerism"],
          1,
          "Ambidentate ligand. Nitro vs nitrito.",
        ),
        tf(
          "u5-i-q3",
          "trans-[Co(en)2Cl2]+ is optically active.",
          false,
          "The trans isomer has a plane of symmetry. The cis isomer is optically active.",
        ),
        match(
          "u5-i-q4",
          [
            { left: "Cisplatin", right: "cis-[Pt(NH3)2Cl2]" },
            { left: "[Co(en)3]3+", right: "optical isomers" },
            { left: "Hydrate isomers", right: "water in/out of [ ]" },
            { left: "Ma4b2", right: "cis–trans" },
          ],
          "Cisplatin is the real-life hook they love.",
        ),
        fill(
          "u5-i-q5",
          "Isomers that are non-superimposable mirror images are _____ isomers.",
          "optical",
          "They rotate plane-polarised light. Also called enantiomers.",
          ["enantiomers", "optical"],
        ),
      ],
    },
    {
      id: "u5-cft",
      title: "VBT & CFT",
      subtitle: "How the bonds work",
      notes: [
        {
          kind: "h",
          text: "Valence Bond Theory (quick)",
        },
        {
          kind: "bullets",
          items: [
            "Metal ion hybridises to accept ligand pairs: d2sp3 or sp3d2 (octahedral), sp3 (tetrahedral), dsp2 (square planar).",
            "Inner orbital (d2sp3) vs outer orbital (sp3d2). Inner + pairing → often low spin.",
            "VBT does not explain colour or why [CoF6]3− is high spin while [Co(NH3)6]3+ is low spin as cleanly as CFT does.",
          ],
        },
        {
          kind: "h",
          text: "Crystal Field Theory — the exam theory",
        },
        {
          kind: "p",
          text: "Ligands are treated as point negative charges. They split the five d orbitals.",
        },
        {
          kind: "bullets",
          items: [
            "Octahedral: dxy, dxz, dyz (t2g) go DOWN; dx2−y2 and dz2 (eg) go UP. Gap = Δo (or 10 Dq).",
            "Tetrahedral: the split is inverted and smaller, Δt = (4/9) Δo.",
            "If Δo > P (pairing energy) → electrons pair in t2g first → low spin.",
            "If Δo < P → electrons spread out → high spin.",
            "Spectrochemical series (strong field → large Δ): I− < Br− < Cl− < F− < OH− < H2O < NH3 < en < CN− ≈ CO.",
            "Colour: absorb light of energy Δ, see the complementary colour. Strength of ligand changes the colour (same metal).",
            "CFSE: t2g electrons each −0.4 Δo, eg each +0.6 Δo. Subtract pairing energy if asked.",
          ],
        },
        {
          kind: "example",
          title: "[Ti(H2O)6]3+ is purple",
          body: "Ti3+ is d1. One electron in t2g. It absorbs yellow-green and the solution looks purple. Simple d–d picture.",
        },
        {
          kind: "h",
          text: "Why complexes matter",
        },
        {
          kind: "bullets",
          items: [
            "Haemoglobin (Fe), chlorophyll (Mg), vitamin B12 (Co).",
            "EDTA in chelation therapy (lead poisoning), analytical chemistry.",
            "Extraction of metals, electroplating, dyes, catalysts (Wilkinson's catalyst).",
          ],
        },
      ],
      exercises: [
        mcq(
          "u5-c-q1",
          "In an octahedral field the higher-energy set is",
          ["t2g", "eg", "s orbitals", "p orbitals"],
          1,
          "eg (dx2−y2, dz2) point at the ligands, so they are raised.",
        ),
        tf(
          "u5-c-q2",
          "Δt is larger than Δo for the same ligands and metal.",
          false,
          "Δt = 4/9 Δo. Tetrahedral complexes are almost always high spin.",
        ),
        tap(
          "u5-c-q3",
          "The strongest-field ligand in this list is",
          ["I−", "H2O", "NH3", "CN−"],
          3,
          "CO and CN− sit at the top of the spectrochemical series.",
        ),
        match(
          "u5-c-q4",
          [
            { left: "Δo > P", right: "low spin" },
            { left: "Δo < P", right: "high spin" },
            { left: "t2g", right: "dxy, dxz, dyz" },
            { left: "eg", right: "dx2−y2, dz2" },
          ],
          "If you can label the split, you can finish most CFT numericals.",
        ),
        fill(
          "u5-c-q5",
          "The energy gap in an octahedral complex is written Δo or 10 _____.",
          "Dq",
          "10 Dq = Δo. CFSE of t2g is −4 Dq each.",
          ["dq", "Dq"],
        ),
        mcq(
          "u5-c-q6",
          "Haemoglobin is a coordination compound of",
          ["Mg", "Co", "Fe", "Zn"],
          2,
          "Chlorophyll is Mg, vitamin B12 is Co, haemoglobin is Fe.",
        ),
        cft(
          "u5-c-q7",
          "Fill the octahedral d-orbitals for high-spin $\\ce{[FeF6]^3-}$ ($d^5$, weak field):",
          5,
          false,
          3,
          2,
          5,
          "Weak field ($\\Delta_o < P$): Hund's rule puts 1 electron in each of the three $t_{2g}$ and two $e_g$ orbitals ($t_{2g}^3 e_g^2$, 5 unpaired).",
        ),
        cft(
          "u5-c-q8",
          "Fill the octahedral d-orbitals for low-spin $\\ce{[Co(NH3)6]^3+}$ ($d^6$, strong field):",
          6,
          true,
          6,
          0,
          0,
          "Strong field ($\\Delta_o > P$): all 6 electrons pair up in $t_{2g}$ ($t_{2g}^6 e_g^0$, diamagnetic, 0 unpaired).",
        ),
      ],
    },
  ],
};
