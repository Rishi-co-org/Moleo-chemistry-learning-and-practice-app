import type { ChemUnit } from "./types";
import { fill, match, mcq, numeric, order, tap, tf } from "./helpers";

export const unit3: ChemUnit = {
  id: "kinetics",
  number: 3,
  title: "Chemical Kinetics",
  blurb: "How fast, what order, and why collisions matter",
  color: "unit-3",
  examFlags: [
    "Order vs molecularity, and integrated laws for zero and first order (t1/2)",
    "First-order: k = 2.303/t log([A]0/[A]) and t1/2 = 0.693/k",
    "Arrhenius equation and the effect of temperature / catalyst on Ea",
  ],
  skills: [
    {
      id: "u3-rate",
      title: "Rate of reaction",
      subtitle: "Average vs instantaneous",
      notes: [
        {
          kind: "p",
          text: "Thermodynamics tells you if a reaction can happen (ΔG). Kinetics tells you how fast. Diamond → graphite is spontaneous — and so slow nobody notices.",
        },
        {
          kind: "qa",
          q: "Average rate?",
          a: "Change in concentration of a reactant or product divided by the time interval. Rate = −Δ[R]/Δt = +Δ[P]/Δt.",
        },
        {
          kind: "qa",
          q: "Instantaneous rate?",
          a: "The slope of the concentration–time curve at one instant: −d[R]/dt. That is what 'rate' usually means in a rate law.",
        },
        {
          kind: "formula",
          text: "For aA + bB → cC + dD,  rate = −(1/a) d[A]/dt = (1/c) d[C]/dt",
          note: "The stoichiometric factors make one unique rate for the reaction.",
        },
        {
          kind: "bullets",
          items: [
            "Units of rate: mol L⁻¹ s⁻¹ (or bar s⁻¹ for gases).",
            "Factors: concentration, temperature, catalyst, surface area of solids, radiation (for photochemical reactions).",
          ],
        },
      ],
      exercises: [
        mcq(
          "u3-r-q1",
          "Instantaneous rate is",
          ["Δ[R]/Δt over 10 minutes", "the tangent slope −d[R]/dt", "always zero", "equal to Keq"],
          1,
          "Average uses Δ; instantaneous uses the derivative (slope of the tangent).",
        ),
        tf(
          "u3-r-q2",
          "A negative ΔG guarantees a fast reaction.",
          false,
          "Diamond to graphite is the classic counter-example. Kinetics and thermodynamics are different questions.",
        ),
        fill(
          "u3-r-q3",
          "The SI-style unit of reaction rate in solution is mol L⁻¹ _____ ⁻¹.",
          "s",
          "Per second. Sometimes min⁻¹ or hours⁻¹ for slow reactions.",
          ["sec", "second", "s"],
        ),
        match(
          "u3-r-q4",
          [
            { left: "Average rate", right: "Δc / Δt" },
            { left: "Instantaneous rate", right: "dc / dt" },
            { left: "Thermodynamics", right: "feasibility" },
            { left: "Kinetics", right: "speed" },
          ],
          "Feasibility vs speed is a favourite distinction question.",
        ),
      ],
    },
    {
      id: "u3-order",
      title: "Rate law & order",
      subtitle: "k, order, molecularity",
      notes: [
        {
          kind: "formula",
          text: "rate = k [A]x [B]y",
          note: "This is the rate law. x and y are orders — experimental, not copied from the balanced equation (unless the step is elementary).",
        },
        {
          kind: "qa",
          q: "Order vs molecularity?",
          a: "Order: sum of the powers in the rate law (x + y); can be 0, 1, 2, 3 or even fraction; defined for the overall reaction. Molecularity: number of molecules colliding in an elementary step; always a positive integer; only for a single step.",
        },
        {
          kind: "table",
          headers: ["Order", "Rate law", "Unit of k"],
          rows: [
            ["Zero", "k", "mol L⁻¹ s⁻¹"],
            ["First", "k [A]", "s⁻¹"],
            ["Second", "k [A]² or k [A][B]", "L mol⁻¹ s⁻¹"],
          ],
        },
        {
          kind: "bullets",
          items: [
            "k is the rate constant. It depends on T and catalyst, not on concentration.",
            "You find order by experiment: initial-rate method, integrated plots, half-life method.",
            "A unimolecular elementary step is first order; bimolecular is second order — but the reverse is not always true.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u3-o-q1",
          "Molecularity of a reaction is",
          [
            "always equal to order",
            "the number of molecules in an elementary step",
            "can be 1.5",
            "the unit of k",
          ],
          1,
          "Molecularity is a counting number for one step. Order is experimental.",
        ),
        tap(
          "u3-o-q2",
          "Unit of a first-order rate constant is",
          ["mol L⁻¹ s⁻¹", "s⁻¹", "L mol⁻¹ s⁻¹", "L² mol⁻² s⁻¹"],
          1,
          "k has units that make rate come out as concentration/time. For first order, k is just 1/time.",
        ),
        tf(
          "u3-o-q3",
          "Order can be found from the stoichiometric equation alone.",
          false,
          "Only for an elementary reaction. Otherwise you must experiment.",
        ),
        match(
          "u3-o-q4",
          [
            { left: "Zero order k", right: "mol L⁻¹ s⁻¹" },
            { left: "First order k", right: "s⁻¹" },
            { left: "Second order k", right: "L mol⁻¹ s⁻¹" },
            { left: "Order", right: "sum of powers in rate law" },
          ],
          "A very common question: 'from the unit of k, find the order'.",
        ),
        fill(
          "u3-o-q5",
          "In rate = k [A]x [B]y the overall order is _____.",
          "x+y",
          "Add the exponents. They need not be the stoichiometric coefficients.",
          ["x + y", "x+y"],
        ),
      ],
    },
    {
      id: "u3-integrated",
      title: "Integrated rate laws",
      subtitle: "Zero and first order, half-life",
      notes: [
        {
          kind: "table",
          caption: "What you actually use in numericals",
          headers: ["", "Zero order", "First order"],
          rows: [
            ["Integrated law", "[A] = [A]0 − k t", "k = (2.303/t) log([A]0/[A])"],
            ["Linear plot", "[A] vs t, slope −k", "log[A] vs t, slope −k/2.303"],
            ["Half-life t1/2", "[A]0 / (2k)", "0.693 / k"],
            ["t1/2 depends on [A]0?", "Yes, proportional", "No — constant"],
          ],
        },
        {
          kind: "p",
          text: "First-order half-life is independent of concentration. Radioactive decay, many isomerisations, and N2O5 decomposition are first order. That constant t1/2 is a giveaway.",
        },
        {
          kind: "example",
          title: "Half-life check",
          body: "If t1/2 is 20 min, after 20 min half remains, after 40 min a quarter, after 60 min an eighth — only if first order.",
        },
        {
          kind: "bullets",
          items: [
            "Zero order shows up in enzyme saturation and some catalytic decompositions (HI on gold).",
            "Pseudo first order: a second-order reaction where one reactant is in huge excess (inversion of cane sugar in water) looks first order.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u3-i-q1",
          "Half-life of a first-order reaction is",
          ["[A]0 / 2k", "0.693 / k", "k / 0.693", "2.303 / k"],
          1,
          "t1/2 = 0.693/k. Independent of starting concentration.",
        ),
        numeric(
          "u3-i-q2",
          "t1/2 in seconds if k = 6.93 × 10⁻³ s⁻¹ (first order). 0.693 / 0.00693.",
          100,
          "t1/2 = 0.693 / 6.93e-3 = 100 s.",
          { tolerance: 1, unit: "s" },
        ),
        tf(
          "u3-i-q3",
          "For a zero-order reaction, t1/2 is independent of initial concentration.",
          false,
          "t1/2 = [A]0 / 2k — doubles if you start with twice as much.",
        ),
        fill(
          "u3-i-q4",
          "A first-order integrated rate law is k = (2.303 / t) log([A]0 / _____).",
          "[A]",
          "[A] is the concentration left at time t. Sometimes written as a/(a−x).",
          ["A", "[A]t", "a-x", "(a-x)"],
        ),
        match(
          "u3-i-q5",
          [
            { left: "First order plot", right: "log[A] vs t" },
            { left: "Zero order plot", right: "[A] vs t" },
            { left: "Constant t1/2", right: "first order" },
            { left: "Pseudo first order", right: "one reactant in excess" },
          ],
          "If they give a linear log[A] vs t, the reaction is first order.",
        ),
        mcq(
          "u3-i-q6",
          "Inversion of cane sugar in dilute acid appears first order because",
          [
            "it is unimolecular",
            "water is in large excess",
            "k is zero",
            "it is photochemical",
          ],
          1,
          "Pseudo first order. Water's concentration does not change.",
        ),
      ],
    },
    {
      id: "u3-arrhenius",
      title: "Arrhenius & collisions",
      subtitle: "Why heat (and catalysts) work",
      notes: [
        {
          kind: "formula",
          text: "$k = A e^{-E_a / RT}$",
          note: "A = frequency factor (collisions with the right orientation). Ea = activation energy. R = 8.314 J mol⁻¹ K⁻¹.",
        },
        {
          kind: "formula",
          text: "$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$",
        },
        {
          kind: "bullets",
          items: [
            "A rough rule: around room temperature, a 10° rise often roughly doubles the rate (not a law, just a feel).",
            "A catalyst provides a new path with lower Ea. It is not used up. It does not change ΔG or Keq — only the rate of both forward and reverse.",
            "Threshold energy = minimum energy a colliding pair must have.",
            "Collision frequency Z = collisions per second per unit volume.",
            "Not every collision works: energy AND orientation (steric factor P).",
            "Effective collisions = those that actually make products.",
          ],
        },
        {
          kind: "qa",
          q: "What is the activated complex?",
          a: "A short-lived, high-energy arrangement at the top of the energy barrier. Also called the transition state.",
        },
      ],
      exercises: [
        mcq(
          "u3-a-q1",
          "A catalyst increases rate by",
          [
            "increasing ΔG",
            "providing a path of lower Ea",
            "increasing the equilibrium constant",
            "heating the vessel",
          ],
          1,
          "New mechanism, lower barrier. Keq stays put.",
        ),
        tf(
          "u3-a-q2",
          "The Arrhenius factor A includes the orientation (steric) requirement.",
          true,
          "A = P Z, where P is the steric factor and Z the collision frequency.",
        ),
        fill(
          "u3-a-q3",
          "In k = A e^{−Ea/RT}, Ea is the _____ energy.",
          "activation",
          "The hump on the reaction-coordinate diagram.",
        ),
        match(
          "u3-a-q4",
          [
            { left: "Ea", right: "energy barrier" },
            { left: "A", right: "frequency factor" },
            { left: "Catalyst", right: "lowers Ea" },
            { left: "Activated complex", right: "transition state" },
          ],
          "Label the energy profile in every mechanism question.",
        ),
        mcq(
          "u3-a-q5",
          "If T increases, k",
          ["always falls", "rises because more molecules clear Ea", "is unchanged", "becomes the order"],
          1,
          "The exponential e^{−Ea/RT} grows as T grows.",
        ),
        numeric(
          "u3-a-q6",
          "If a first-order k doubles when T goes from 300 K to 310 K, that is a factor of how many times?",
          2,
          "The 10-degree rule of thumb. The exact factor comes from Arrhenius with a known Ea.",
          { tolerance: 0 },
        ),
      ],
    },
  ],
};
