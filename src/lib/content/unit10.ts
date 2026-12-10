import type { ChemUnit } from "./types";
import { fill, match, mcq, tap, tf } from "./helpers";

export const unit10: ChemUnit = {
  id: "biomolecules",
  number: 10,
  title: "Biomolecules",
  blurb: "Sugars, proteins, vitamins, DNA and RNA",
  color: "unit-10",
  examFlags: [
    "Reducing vs non-reducing sugars; invert sugar; glycogen / starch / cellulose",
    "Amino acids, peptide bond, and protein structure (1° 2° 3° 4°) plus denaturation",
    "DNA vs RNA (sugar, bases, strands, function) and vitamin deficiency diseases",
  ],
  skills: [
    {
      id: "u10-carbs",
      title: "Carbohydrates",
      subtitle: "Sugars that do chemistry",
      notes: [
        {
          kind: "qa",
          q: "What is a carbohydrate?",
          a: "An optically active polyhydroxy aldehyde or ketone, or a substance that gives these on hydrolysis. (Not just 'hydrates of carbon' — acetic acid fits Cx(H2O)y and is not a sugar; rhamnose does not fit and is.)",
        },
        {
          kind: "table",
          headers: ["Class", "Meaning", "Examples"],
          rows: [
            ["Monosaccharide", "cannot be hydrolysed further", "glucose, fructose, ribose"],
            ["Oligosaccharide", "2–10 mono units (we care about di)", "sucrose, maltose, lactose"],
            ["Polysaccharide", "many units, not sweet", "starch, cellulose, glycogen"],
          ],
        },
        {
          kind: "bullets",
          items: [
            "Glucose is an aldohexose (C6H12O6). Fructose is a ketohexose (same formula).",
            "D/L is about configuration at the highest-numbered chiral carbon relative to glyceraldehyde, NOT about the direction of rotation. d/l or (+)/(−) is the rotation.",
            "Glucose in solution is a six-membered pyranose (Haworth). Fructose in sucrose is a five-membered furanose.",
            "Anomers: α and β differ at C1 (the anomeric carbon) of glucose.",
          ],
        },
        {
          kind: "h",
          text: "Reducing vs non-reducing",
        },
        {
          kind: "bullets",
          items: [
            "Reducing sugar: free anomeric carbon that can open to an aldehyde (or tautomerise to one). Tollens / Fehling positive.",
            "Glucose, fructose, maltose, lactose = reducing. Sucrose = non-reducing (both anomeric carbons locked in the glycoside).",
            "Invert sugar: hydrolysis of sucrose → glucose + fructose, mixture is laevorotatory because fructose rotates more left than glucose right. Invertase / dilute acid.",
            "Maltose = two α-D-glucose, C1–C4. Lactose = galactose + glucose. Sucrose = glucose-α1,β2-fructose.",
          ],
        },
        {
          kind: "h",
          text: "Polysaccharides",
        },
        {
          kind: "bullets",
          items: [
            "Starch: amylose (unbranched α-1,4, water soluble, blue with I2) + amylopectin (branched α-1,4 and α-1,6).",
            "Glycogen: animal starch, more branched than amylopectin.",
            "Cellulose: β-1,4 glucose. We cannot digest it (no cellulase). Cotton, paper, wood.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u10-c-q1",
          "Which is a non-reducing sugar?",
          ["glucose", "maltose", "sucrose", "lactose"],
          2,
          "Both anomeric carbons are tied up in the glycosidic bond.",
        ),
        tf(
          "u10-c-q2",
          "D-glucose is called D because it rotates light to the right.",
          false,
          "D/L is configuration (like D-glyceraldehyde), not the sign of rotation. Glucose happens to be (+) as well, which is coincidence.",
        ),
        tap(
          "u10-c-q3",
          "Cellulose is a polymer of",
          ["α-D-glucose", "β-D-glucose", "fructose", "ribose"],
          1,
          "β-1,4 links. That geometry is why it makes fibres, not granules.",
        ),
        match(
          "u10-c-q4",
          [
            { left: "Amylose", right: "α-1,4, unbranched" },
            { left: "Amylopectin", right: "α-1,4 and α-1,6" },
            { left: "Glycogen", right: "animal storage" },
            { left: "Invert sugar", right: "glucose + fructose" },
          ],
          "Starch composition is a very common short question.",
        ),
        fill(
          "u10-c-q5",
          "Glucose is an _____hexose; fructose is a ketohexose.",
          "aldo",
          "Aldo = aldehyde at C1. Keto = ketone at C2 for fructose.",
          ["aldo", "aldohexose"],
        ),
      ],
    },
    {
      id: "u10-prot",
      title: "Proteins & enzymes",
      subtitle: "Amino acids to folded chains",
      notes: [
        {
          kind: "qa",
          q: "Amino acid?",
          a: "A molecule with both –NH2 and –COOH. In proteins they are α-amino acids (both groups on the same carbon). All except glycine are chiral; protein ones are L.",
        },
        {
          kind: "bullets",
          items: [
            "Essential amino acids cannot be made in the body — must come from food (e.g. valine, leucine, isoleucine, lysine, methionine, phenylalanine, tryptophan, threonine; arginine and histidine for children).",
            "Zwitterion: +H3N–CH(R)–COO−. Isoelectric point = pH where net charge is zero, so it does not migrate in electrophoresis.",
            "Peptide bond: –CO–NH–. Planar, partial double-bond character. Two amino acids → dipeptide + water.",
          ],
        },
        {
          kind: "table",
          headers: ["Level", "What it is", "Held by"],
          rows: [
            ["Primary", "sequence of amino acids", "covalent peptide bonds"],
            ["Secondary", "α-helix, β-sheet", "H-bonds along the backbone"],
            ["Tertiary", "overall 3D fold of one chain", "H-bonds, ionic, van der Waals, disulphide"],
            ["Quaternary", "how several chains pack (haemoglobin)", "same as tertiary, between subunits"],
          ],
        },
        {
          kind: "qa",
          q: "Denaturation?",
          a: "Heat, pH, urea, heavy metals unfold 2°/3°/4° structure. 1° sequence stays. Egg white going solid is denaturation. Biological activity is lost. Sometimes reversible, often not.",
        },
        {
          kind: "bullets",
          items: [
            "Fibrous (insoluble, structural: keratin, collagen) vs globular (soluble, mobile: enzymes, haemoglobin, insulin).",
            "Enzymes are biological catalysts, mostly globular proteins. Extremely specific. Work by lowering Ea (induced fit / lock and key).",
            "Cofactors: metal ions or coenzymes (often vitamins). Apoenzyme + cofactor = holoenzyme.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u10-p-q1",
          "The peptide bond is",
          ["an ionic bond between side chains", "–CO–NH– between amino acids", "a disulphide only", "a glycoside"],
          1,
          "Amide link. Planar because of resonance.",
        ),
        tf(
          "u10-p-q2",
          "Denaturation breaks the primary structure of a protein.",
          false,
          "Sequence (1°) survives. Folding (2°, 3°, 4°) collapses, so the protein stops working.",
        ),
        tap(
          "u10-p-q3",
          "α-helix and β-pleated sheet are",
          ["primary structure", "secondary structure", "quaternary only", "nucleic acids"],
          1,
          "Hydrogen bonds in the backbone.",
        ),
        match(
          "u10-p-q4",
          [
            { left: "Zwitterion", right: "net zero, both + and −" },
            { left: "Essential amino acid", right: "must eat it" },
            { left: "Globular protein", right: "enzymes, Hb" },
            { left: "Fibrous protein", right: "keratin, collagen" },
          ],
          "Four definitions that get asked as one-liners.",
        ),
        fill(
          "u10-p-q5",
          "The pH at which an amino acid has no net charge is the _____ point.",
          "isoelectric",
          "Written pI. The amino acid is least soluble here.",
          ["isoelectric point", "pI", "isoelectric"],
        ),
      ],
    },
    {
      id: "u10-dna",
      title: "Vitamins & nucleic acids",
      subtitle: "Deficiencies, DNA vs RNA",
      notes: [
        {
          kind: "table",
          caption: "Vitamins — fat vs water, and the disease",
          headers: ["Vitamin", "Soluble in", "Deficiency"],
          rows: [
            ["A (retinol)", "fat", "night blindness, xerophthalmia"],
            ["D", "fat", "rickets (children), osteomalacia"],
            ["E", "fat", "antioxidant; fertility issues in animals"],
            ["K", "fat", "blood clotting fails"],
            ["B1 (thiamine)", "water", "beriberi"],
            ["B2 (riboflavin)", "water", "cheilosis, digestive disorders"],
            ["B6", "water", "convulsions"],
            ["B12", "water", "pernicious anaemia"],
            ["C (ascorbic)", "water", "scurvy"],
            ["Niacin (B3)", "water", "pellagra"],
          ],
        },
        {
          kind: "bullets",
          items: [
            "Fat-soluble vitamins (A, D, E, K) can be stored — overdose is possible. Water-soluble (B complex, C) are excreted, so you need them often.",
            "Vitamin D can be made in skin in sunlight. B12 needs intrinsic factor to absorb.",
          ],
        },
        {
          kind: "h",
          text: "Nucleic acids",
        },
        {
          kind: "qa",
          q: "Nucleoside vs nucleotide?",
          a: "Nucleoside = sugar + base (N at 1′ of sugar). Nucleotide = nucleoside + phosphate on 5′. Nucleic acid = polymer of nucleotides (phosphodiester 5′ to 3′).",
        },
        {
          kind: "compare",
          title: "DNA vs RNA",
          left: {
            title: "DNA",
            items: [
              "Deoxyribose (no OH at 2′)",
              "Bases A, G, C, T (no U)",
              "Double helix, complementary strands",
              "A=T (2 H-bonds), G≡C (3 H-bonds)",
              "Stores genetic information",
            ],
          },
          right: {
            title: "RNA",
            items: [
              "Ribose (OH at 2′)",
              "Bases A, G, C, U (no T)",
              "Usually single strand",
              "mRNA, tRNA, rRNA",
              "Helps express the information (protein synthesis)",
            ],
          },
        },
        {
          kind: "bullets",
          items: [
            "Chargaff: in DNA, A = T and G = C.",
            "Hormones: chemical messengers. Steroid (from cholesterol: testosterone, estrogen, cortisol) vs peptide (insulin, glucagon).",
            "Insulin is a protein hormone from the pancreas; lack of it is diabetes mellitus.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u10-d-q1",
          "The sugar in RNA is",
          ["deoxyribose", "ribose", "glucose", "fructose"],
          1,
          "Ribose has an OH at 2′. DNA's sugar is missing that oxygen.",
        ),
        tap(
          "u10-d-q2",
          "Night blindness is a deficiency of vitamin",
          ["C", "D", "A", "K"],
          2,
          "Vitamin A. Xerophthalmia in severe cases.",
        ),
        tf(
          "u10-d-q3",
          "In DNA, adenine pairs with uracil.",
          false,
          "A pairs with T in DNA (two H-bonds). U replaces T in RNA.",
        ),
        match(
          "u10-d-q4",
          [
            { left: "Scurvy", right: "vitamin C" },
            { left: "Beriberi", right: "vitamin B1" },
            { left: "Rickets", right: "vitamin D" },
            { left: "Pernicious anaemia", right: "vitamin B12" },
          ],
          "Four deficiency diseases. Write them as a table in revision.",
        ),
        fill(
          "u10-d-q5",
          "A nucleotide is a nucleoside plus a _____ group.",
          "phosphate",
          "Nucleoside = base + sugar. Nucleotide = that + phosphate.",
          ["phosphate", "phosphoric acid", "PO4"],
        ),
        mcq(
          "u10-d-q6",
          "Fat-soluble vitamins are",
          ["B and C", "A, D, E, K", "only C", "B12 only"],
          1,
          "A, D, E, K. The rest are water-soluble.",
        ),
      ],
    },
  ],
};
