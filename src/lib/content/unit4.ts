import type { ChemUnit } from "./types";
import { balance, fill, match, mcq, tap, tf } from "./helpers";

export const unit4: ChemUnit = {
  id: "dfblock",
  number: 4,
  title: "The d- and f-Block",
  blurb: "Transition metals, KMnO4, lanthanoids",
  color: "unit-4",
  examFlags: [
    "General properties of transition metals (variable OS, colour, catalytic, magnetic)",
    "Lanthanoid contraction and its consequences",
    "Preparation/oxidising action of KMnO4 and K2Cr2O7 in acid",
  ],
  skills: [
    {
      id: "u4-tm",
      title: "Transition metals",
      subtitle: "Why they are special",
      notes: [
        {
          kind: "qa",
          q: "IUPAC definition of a transition metal?",
          a: "A metal with an incomplete d subshell in the atom or in any of its common ions. Zn, Cd, Hg are d10 in atom and ion, so they are not transition metals, but we still study them with the series.",
        },
        {
          kind: "bullets",
          items: [
            "d-block = groups 3–12. 3d series Sc → Zn.",
            "Partly filled d orbitals are the source of the 'transition' personality.",
            "Typical properties: high m.p./b.p., hard, good conductors, variable oxidation states, coloured ions, paramagnetism, catalytic activity, interstitial compounds, alloys.",
          ],
        },
        {
          kind: "table",
          caption: "3d configurations you must know",
          headers: ["Atom", "Z", "Config", "Common ions"],
          rows: [
            ["Cr", "24", "3d5 4s1 (not 3d4 4s2)", "Cr3+, Cr6+"],
            ["Cu", "29", "3d10 4s1 (not 3d9 4s2)", "Cu+, Cu2+"],
            ["Fe", "26", "3d6 4s2", "Fe2+, Fe3+"],
            ["Mn", "25", "3d5 4s2", "Mn2+ (stable d5), Mn7+"],
            ["Zn", "30", "3d10 4s2", "Zn2+ only"],
          ],
        },
        {
          kind: "p",
          text: "Cr and Cu are the two famous exceptions: a half-filled or full d shell is extra stable, so one s electron is 'promoted'.",
        },
      ],
      exercises: [
        mcq(
          "u4-t-q1",
          "Which is NOT a transition metal by IUPAC?",
          ["Fe", "Mn", "Zn", "Cu"],
          2,
          "Zn2+ is 3d10. No incomplete d subshell in atom or ion.",
        ),
        tf(
          "u4-t-q2",
          "Chromium atom is 3d5 4s1, not 3d4 4s2.",
          true,
          "Half-filled d5 is extra stable.",
        ),
        fill(
          "u4-t-q3",
          "The d-block occupies groups _____ to 12.",
          "3",
          "Groups 3 through 12.",
          ["3-12", "3 to 12", "III to XII"],
        ),
        match(
          "u4-t-q4",
          [
            { left: "Cr atom", right: "3d5 4s1" },
            { left: "Cu atom", right: "3d10 4s1" },
            { left: "Fe atom", right: "3d6 4s2" },
            { left: "Zn atom", right: "3d10 4s2" },
          ],
          "Two exceptions + two regulars. That is a 1-mark gift.",
        ),
        tap(
          "u4-t-q5",
          "Variable oxidation states in transition metals come mainly from",
          ["using only 4s electrons", "using 4s and 3d electrons", "noble-gas cores", "f electrons only"],
          1,
          "ns and (n−1)d are close in energy, so both can be used.",
        ),
      ],
    },
    {
      id: "u4-props",
      title: "Colour, magnets, catalysts",
      subtitle: "The exam list of properties",
      notes: [
        {
          kind: "qa",
          q: "Why are many transition-metal compounds coloured?",
          a: "Unpaired d electrons can jump between split d orbitals (d–d transition) after absorbing visible light. The complementary colour is seen. Zn2+ (d10) and Sc3+ (d0) are colourless — no d–d jump possible.",
        },
        {
          kind: "qa",
          q: "Why paramagnetic?",
          a: "Unpaired electrons. Magnetic moment μ = √[n(n+2)] BM, where n = number of unpaired electrons. Mn2+ (d5) has n = 5, μ ≈ 5.92 BM.",
        },
        {
          kind: "bullets",
          items: [
            "Catalysis: variable OS + vacant d orbitals let them adsorb reactants and provide a new path (Fe in Haber, V2O5 in contact process, Ni in hydrogenation).",
            "Interstitial compounds: small atoms H, C, N sit in voids — steel, very hard, higher m.p.",
            "Alloys: similar radii, so they mix (brass, bronze, stainless steel).",
            "Ionisation enthalpies rise slowly across the series. E°(M2+/M) is generally negative; Cu2+/Cu is a famous positive exception.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u4-p-q1",
          "Sc3+ is colourless because it has",
          ["d10 configuration", "d0 configuration", "unpaired electrons", "f electrons"],
          1,
          "No d electrons, so no d–d transition.",
        ),
        fill(
          "u4-p-q2",
          "Spin-only magnetic moment μ = √[n(n+2)] is measured in Bohr _____.",
          "magneton",
          "BM or μB. n is unpaired electrons.",
          ["magnetons", "magneton"],
        ),
        tf(
          "u4-p-q3",
          "Zn2+ is paramagnetic.",
          false,
          "d10, all paired, diamagnetic and colourless.",
        ),
        match(
          "u4-p-q4",
          [
            { left: "Haber process", right: "Fe catalyst" },
            { left: "Contact process", right: "V2O5" },
            { left: "Hydrogenation", right: "Ni" },
            { left: "Mn2+ μ", right: "5.92 BM" },
          ],
          "Catalyst examples are almost always asked.",
        ),
        mcq(
          "u4-p-q5",
          "Interstitial compounds are typically",
          ["very soft", "hard, high melting", "gases", "colourless solutions"],
          1,
          "Small atoms in voids make the metal harder.",
        ),
      ],
    },
    {
      id: "u4-kmno4",
      title: "K2Cr2O7 & KMnO4",
      subtitle: "Two orange/purple workhorses",
      notes: [
        {
          kind: "h",
          text: "Potassium dichromate",
        },
        {
          kind: "bullets",
          items: [
            "From chromite FeCr2O4 → fused with Na2CO3/air → Na2CrO4 → acidify → Na2Cr2O7 → KCl → K2Cr2O7.",
            "Orange crystals. In water: Cr2O72− (orange, acid) ⇌ 2 CrO42− (yellow, alkali).",
            "Acidified dichromate oxidises Fe2+, I−, H2S, SO2, alcohols, aldehydes. Cr6+ → Cr3+ (green).",
            "Used as a primary standard in volumetric analysis (unlike KMnO4, it is not a self-indicator in the same way, and is more stable).",
          ],
        },
        {
          kind: "h",
          text: "Potassium permanganate",
        },
        {
          kind: "bullets",
          items: [
            "From pyrolusite MnO2 fused with KOH/air → K2MnO4 (green) → electrolytic oxidation → KMnO4 (purple).",
            "Acid medium (most common): $\\ce{MnO4^- + 8H+ + 5e- -> Mn^2+ + 4H2O}$. Equivalent mass = $M/5$.",
            "Neutral/weakly alkaline: MnO4− → MnO2 (Mn4+), n = 3.",
            "Strong alkali: MnO4− → MnO42− (Mn6+), n = 1.",
            "Oxidises oxalate, Fe2+, I−, H2S, SO2. Self-indicator (pink to colourless).",
            "Heat: 2 KMnO4 → K2MnO4 + MnO2 + O2.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u4-k-q1",
          "In strongly acidic medium, MnO4− is reduced to",
          ["MnO2", "MnO42−", "Mn2+", "Mn"],
          2,
          "n = 5. Equivalent mass of KMnO4 is M/5 in acid.",
        ),
        tap(
          "u4-k-q2",
          "Acidified dichromate is",
          ["yellow", "orange", "green", "purple"],
          1,
          "Cr2O72− orange. Chromate CrO42− is yellow. Cr3+ is green.",
        ),
        tf(
          "u4-k-q3",
          "KMnO4 can act as a self-indicator.",
          true,
          "The last drop of pink MnO4− colours the solution once the reductant is gone.",
        ),
        match(
          "u4-k-q4",
          [
            { left: "Acidic KMnO4", right: "Mn2+ (n=5)" },
            { left: "Neutral KMnO4", right: "MnO2 (n=3)" },
            { left: "Alkaline KMnO4", right: "MnO42− (n=1)" },
            { left: "Cr2O72− in acid", right: "Cr3+" },
          ],
          "n-factor questions are numericals in disguise.",
        ),
        fill(
          "u4-k-q5",
          "On heating, KMnO4 gives K2MnO4, MnO2 and _____.",
          "O2",
          "2 KMnO4 → K2MnO4 + MnO2 + O2. A lab method for oxygen.",
          ["oxygen", "O2"],
        ),
        balance(
          "u4-k-q6",
          "Balance the oxidation of $\\ce{Fe^2+}$ by acidic $\\ce{MnO4^-}$:",
          [
            { formula: "MnO4^-", side: "L" },
            { formula: "Fe^2+", side: "L" },
            { formula: "H+", side: "L" },
            { formula: "Mn^2+", side: "R" },
            { formula: "Fe^3+", side: "R" },
            { formula: "H2O", side: "R" },
          ],
          [1, 5, 8, 1, 5, 4],
          "$\\ce{MnO4^- + 5Fe^2+ + 8H+ -> Mn^2+ + 5Fe^3+ + 4H2O}$. One Mn(+7→+2) takes 5e⁻ from five Fe²⁺.",
        ),
        balance(
          "u4-k-q7",
          "Balance the oxidation of $\\ce{Fe^2+}$ by acidic $\\ce{Cr2O7^2-}$:",
          [
            { formula: "Cr2O7^2-", side: "L" },
            { formula: "Fe^2+", side: "L" },
            { formula: "H+", side: "L" },
            { formula: "Cr^3+", side: "R" },
            { formula: "Fe^3+", side: "R" },
            { formula: "H2O", side: "R" },
          ],
          [1, 6, 14, 2, 6, 7],
          "$\\ce{Cr2O7^2- + 6Fe^2+ + 14H+ -> 2Cr^3+ + 6Fe^3+ + 7H2O}$. Dichromate accepts 6e⁻ per ion.",
        ),
      ],
    },
    {
      id: "u4-lanth",
      title: "Lanthanoids & actinoids",
      subtitle: "The inner transition story",
      notes: [
        {
          kind: "qa",
          q: "Lanthanoids?",
          a: "14 elements Ce (Z=58) to Lu (Z=71). 4f is being filled. Common OS = +3. Config [Xe] 4f1–14 5d0–1 6s2.",
        },
        {
          kind: "qa",
          q: "Lanthanoid contraction?",
          a: "Steady fall in atomic/ionic radii from Ce to Lu because 4f electrons shield each other poorly, so the rising nuclear charge pulls the shell in.",
        },
        {
          kind: "bullets",
          items: [
            "Consequences: Zr and Hf (and Nb/Ta, Mo/W) have almost the same size, so they are hard to separate. Density jumps from 3d to 5d metals. Basicity of hydroxides falls across the series.",
            "Eu2+ and Yb2+ are fairly stable (f7 and f14). Ce4+ is a good oxidant (back to f0 / f1).",
            "Actinoids: Th (90) to Lr (103), 5f filling. More variable OS than lanthanoids. All radioactive. U, Th used as nuclear fuels. Greater complexing ability.",
            "Actinoid contraction is similar but 5f shields even worse.",
          ],
        },
        {
          kind: "compare",
          title: "Lanthanoids vs actinoids",
          left: {
            title: "Lanthanoids",
            items: ["4f", "mainly +3", "few complexes", "most not radioactive (except Pm)"],
          },
          right: {
            title: "Actinoids",
            items: ["5f", "many OS (+3 to +6 common for U, Np, Pu)", "more complexes", "all radioactive"],
          },
        },
      ],
      exercises: [
        mcq(
          "u4-l-q1",
          "Lanthanoid contraction is due to",
          [
            "poor shielding by 4f electrons",
            "excellent shielding by 4f",
            "adding extra shells",
            "radioactivity",
          ],
          0,
          "Poor 4f shielding + rising Z = smaller radii.",
        ),
        tf(
          "u4-l-q2",
          "Zr and Hf have nearly identical radii because of lanthanoid contraction.",
          true,
          "The 14-element squeeze cancels the expected size increase down the group.",
        ),
        fill(
          "u4-l-q3",
          "The most common oxidation state of lanthanoids is +_____.",
          "3",
          "+3. Ce also shows +4, Eu and Yb show +2.",
        ),
        match(
          "u4-l-q4",
          [
            { left: "Lanthanoids", right: "4f series" },
            { left: "Actinoids", right: "5f series" },
            { left: "Ce4+", right: "oxidising" },
            { left: "Eu2+", right: "f7 stable" },
          ],
          "Half-filled and empty f shells explain the extra OS.",
        ),
        tap(
          "u4-l-q5",
          "All actinoids are",
          ["diamagnetic", "gases", "radioactive", "colourless"],
          2,
          "Every actinoid nucleus is unstable.",
        ),
      ],
    },
  ],
};
