// Written-test evaluations (holiday tests marked from photos of her answer sheets).
// One entry per marked test. Images live in evaluations/<id>/; PDFs in holiday-tests/.
// marks/max are numbers (0.5 steps). Text is plain text (no KaTeX); shown through esc().
window.PYQ_EVALS = {
  version: "2027-01-01",
  presentation: {
    "dharshiniworld@gmail.com": {
      updated: "2027-01-01",
      basedOn: ["M1", "C3", "M4", "P6"],
      strengths: [
        "Neat, consistent handwriting; pages look organised.",
        "Clear structure: section headings underlined, questions numbered, answers boxed.",
        "Derivations set out step by step with numbered equations (P6 Q13, Q17).",
        "Diagrams and graphs done well: mechanisms, LPP graphs, and labelled ray diagrams for the slab and mirror.",
        "Rough work kept in a separate column (since M4).",
        "Cancelled work crossed out cleanly with a single line."
      ],
      fix: [
        "Re-read the question before the final step, and use its own symbols (M4 Q7/Q9; P6 Q13).",
        "Answer every part: P6 had a blank 1-marker and unattempted case-study parts. Plan time so no marks are left unclaimed.",
        "Draw lens diagrams with a ruler and label f, u, v and images (P6 Q11, Q14).",
        "Write each answer under its own question; keep the rough column tidy.",
        "Chemical formulas with correct capitals (CH₃, NaOH) and regular benzene rings (from C3; check in the next Chemistry test).",
        "Leave one blank line between questions; define events in words in probability."
      ],
      progress: "Four tests (M1, C3, M4, P6). Rough-work column is now a habit. New in P6: incomplete questions (Q11, Q14, Q16) point to time pressure on a 35-mark paper. Practise doing the 1-mark and case-study parts first."
    }
  },
  tests: [
    {
      id: "M1",
      student: "dharshiniworld@gmail.com",
      subject: "maths",
      title: "Day 1 · Test M1",
      chapters: "1. Relations and Functions, 2. Inverse Trigonometric Functions, 3. Matrices, 4. Determinants",
      date: "2026-12-25",
      score: 25.5,
      total: 30,
      testPdf: "holiday-tests/Day1_M1_test.pdf",
      keyPdf: "holiday-tests/Day1_M1_key.pdf",
      pages: ["evaluations/M1/page1.jpg", "evaluations/M1/page2.jpg", "evaluations/M1/page3.jpg",
              "evaluations/M1/page4.jpg", "evaluations/M1/page5.jpg", "evaluations/M1/page6.jpg"],
      presentation: {
        good: ["Neat, even handwriting; pages look organised.", "Section headings underlined and questions numbered.", "Final answers boxed.", "Cancelled work crossed out with a single line."],
        fix: ["Q11: rough work (row transformations, side sums) sits in the middle of the answer. Use a rough-work column on the right.", "Some digits are hard to tell apart (0/6). Write them clearly.", "Leave one blank line between questions."]
      },
      questions: [
        { q: "1–6", section: "A", marks: 6, max: 6, note: "All correct. Q1 working: the second term is −1·(2−1) = −1, not −1(2); the answer −7 is still right." },
        { q: "7", section: "B", marks: 1.5, max: 2, note: "Found a = −1, b = −5 but never checked the third equation: 2(−1) − 3(−5) = 13 ≠ −17. So matrix A does not exist; that is the answer." },
        { q: "8", section: "B", marks: 2, max: 2, note: "Correct: k ≠ 25/7." },
        { q: "9", section: "C", marks: 2.5, max: 3, note: "A² bottom-right entry is −2, not 2, so the last entry of A² − 5A + 4I is 2, not 6." },
        { q: "10 (b)", section: "C", marks: 2.5, max: 3, note: "(i) and (iii) correct. (ii) 'Not a function' is right but the reason is wrong: R is not a function because 3 ∈ A has no image. An element of B without a pre-image does not matter." },
        { q: "11", section: "D", marks: 3.5, max: 5, note: "Equations, matrix, |A| = −60 and the final answer ₹2000, ₹3000, ₹5000 are right. −½: did not write '|A| ≠ 0, so A⁻¹ exists'. −1: A⁻¹ has wrong signs (dividing by −60 flips every sign; row 1 should be 6, −27/60, −3/60 and row 2 −5, 25/60, 5/60), so the answer does not follow from the A⁻¹ written." },
        { q: "12", section: "D", marks: 4.5, max: 5, note: "One-one complete. Onto: write 'for every y ∈ ℝ, x = (4y+3)/5 ∈ ℝ and f(x) = y'. 'Since x ∈ R, y ∈ R' is too weak." },
        { q: "13", section: "E", marks: 3, max: 4, note: "(i) 2¹² and (ii) not one-one, so not bijective: correct. (iii)(b) Reflexive needs all four pairs (S₁,S₁), (S₂,S₂), (S₃,S₃), (S₄,S₄); missed (S₄,S₄) and the final list drops (S₁,S₁). Lenient 1/2; a strict examiner may give 0." }
      ],
      revise: [
        "Always check the last equation: a system can have no solution (Q7).",
        "Dividing the adjoint by a negative determinant flips every sign. Check A·A⁻¹ = I (Q11).",
        "Write '|A| ≠ 0, so A⁻¹ exists'. It carries ½ mark (Q11).",
        "A function needs every element of the domain to have exactly one image. Unused codomain elements don't matter (Q10).",
        "Reflexive means every (a, a) pair, with none missing (Q13).",
        "Onto proofs: write the full sentence 'for every y … there exists x … with f(x) = y' (Q12).",
        "Multiply matrices carefully: recheck each entry of A² (Q9)."
      ]
    },
    {
      "id": "C3",
      "student": "dharshiniworld@gmail.com",
      "subject": "chemistry",
      "title": "Day 5 · Test C3",
      "chapters": "6. Haloalkanes and Haloarenes, 7. Alcohols, Phenols and Ethers",
      "date": "2026-12-26",
      "score": 23.5,
      "total": 25,
      "testPdf": "holiday-tests/Day5_C3_test.pdf",
      "keyPdf": "holiday-tests/Day5_C3_key.pdf",
      "pages": [
        "evaluations/C3/page1.jpg",
        "evaluations/C3/page2.jpg",
        "evaluations/C3/page3.jpg",
        "evaluations/C3/page4.jpg",
        "evaluations/C3/page5.jpg"
      ],
      "presentation": {
      "good": ["Key terms underlined (electron withdrawing group, Reimer–Tiemann, Lucas reagent).", "Mechanism (Q8) laid out step by step with curved arrows.", "Cancelled 12(a) crossed out with a single line."],
      "fix": ["Formula capitals: write CH₃, NaOH, OH, not Ch₃, Naoh.", "Draw benzene as a regular hexagon with alternating double bonds or a circle; hers come out as squashed diamonds.", "Spelling of named reactions: Reimer, not Riemer.", "OR choices: write '12 (b) OR' once, then the parts; '(12) (b) (a) (i)' is confusing.", "Box or underline the final product in Chemistry answers too."]
    },
    "questions": [
        {
          "q": "1–6",
          "section": "A",
          "marks": 6,
          "max": 6,
          "note": "All correct."
        },
        {
          "q": "7",
          "section": "B",
          "marks": 2,
          "max": 2,
          "note": "Both reasons correct. Wording in (a): −NO₂ withdraws electrons, which activates the ring towards nucleophilic substitution. Say 'activates', not 'deactivates' (it deactivates only for electrophilic substitution)."
        },
        {
          "q": "8",
          "section": "B",
          "marks": 2,
          "max": 2,
          "note": "All three steps correct: protonation to carbocation, nucleophilic attack of water, deprotonation."
        },
        {
          "q": "9",
          "section": "C",
          "marks": 2.5,
          "max": 3,
          "note": "Definition ½/1: racemisation is the process of converting an enantiomer into a racemic mixture. You defined a racemic mixture (equal d and l, zero rotation). SN1 and the planar (sp²) carbocation reason are correct."
        },
        {
          "q": "10",
          "section": "C",
          "marks": 2,
          "max": 3,
          "note": "(a) Reimer–Tiemann and (b) Kolbe correct. (c) 0/1: Friedel–Crafts acylation puts −COCH₃ on the ring, giving 2-methoxyacetophenone and 4-methoxyacetophenone (para major), with anhydrous AlCl₃ as catalyst. You wrote an −OCOCH₃ group and no catalyst."
        },
        {
          "q": "11",
          "section": "D",
          "marks": 4,
          "max": 4,
          "note": "(a) PCC/CrO₃ and KMnO₄, (b) Kolbe's reaction, (c)(ii) (CH₃)₃C−I + C₂H₅OH: all correct."
        },
        {
          "q": "12 (b)",
          "section": "E",
          "marks": 5,
          "max": 5,
          "note": "All correct: picric acid, propan-1-ol by hydroboration–oxidation, Williamson ether, Lucas test, and ethanol < water < phenol. The crossed-out 12(a) was not marked; note that C₂H₆O is ethanol, not propan-2-ol."
        }
      ],
      "revise": [
        "Friedel–Crafts acylation of anisole: the acyl group (−COCH₃) goes on the ring at ortho/para, with anhydrous AlCl₃ (Q10c).",
        "Racemisation is a process (enantiomer → racemic mixture); a racemic mixture is the result. Learn both definitions (Q9).",
        "Electron-withdrawing groups at o/p ACTIVATE haloarenes for nucleophilic substitution (Q7a).",
        "In identify-the-compound questions, start from the molecular formula: C₂H₆O is ethanol or dimethyl ether (Q12a).",
        "In hydroboration–oxidation, write the trialkylborane step: 3CH₃CH=CH₂ + BH₃ → (CH₃CH₂CH₂)₃B, then H₂O₂/OH⁻ (Q12b)."
      ]
    },
    {
      "id": "M4",
      "student": "dharshiniworld@gmail.com",
      "subject": "maths",
      "title": "Day 6 · Test M4",
      "chapters": "10. Vector Algebra, 11. Three-Dimensional Geometry, 12. Linear Programming, 13. Probability",
      "date": "2026-12-27",
      "score": 25.5,
      "total": 30,
      "testPdf": "holiday-tests/Day6_M4_test.pdf",
      "keyPdf": "holiday-tests/Day6_M4_key.pdf",
      "pages": [
        "evaluations/M4/page1.jpg",
        "evaluations/M4/page2.jpg",
        "evaluations/M4/page3.jpg",
        "evaluations/M4/page4.jpg",
        "evaluations/M4/page5.jpg",
        "evaluations/M4/page6.jpg"
      ],
      "presentation": {
        "good": [
          "Rough work kept in a separate column on the right of page 1: last time's advice followed.",
          "Answers boxed; vector and Cartesian forms both written and boxed.",
          "Graphs on graph paper with the scale stated, lines labelled with their equations, corner points circled and the feasible region labelled."
        ],
        "fix": [
          "Re-read the question before the last step: the objective functions of Q7 and Q9 got swapped.",
          "Write each answer under its own question: Q11's '21/23' box sits next to Q12(b).",
          "Define events in words at the start of probability questions (Q11).",
          "Q11 working has many over-writes; cross out once and rewrite neatly."
        ]
      },
      "questions": [
        {
          "q": "1–6",
          "section": "A",
          "marks": 6,
          "max": 6,
          "note": "All correct."
        },
        {
          "q": "7",
          "section": "B",
          "marks": 2,
          "max": 2,
          "note": "Lines, shading and corner points (0, 20), (15, 0), (3, 8) are correct. Note: Q7's Z is 18x + 10y; you wrote and evaluated 6x + 3y (Q9's). Only the corner points were asked, so no marks lost."
        },
        {
          "q": "8",
          "section": "B",
          "marks": 2,
          "max": 2,
          "note": "Correct: direction ratios a, 1, c and point (b, 0, d)."
        },
        {
          "q": "9",
          "section": "C",
          "marks": 1.5,
          "max": 3,
          "note": "Lines and feasible region are right, but Q7 and Q9 got mixed up: Q7's numbers (x = 5, the point (15, …)) and Q7's Z = 18x + 10y were used here. Q9's corner points are (2, 72), (15, 20) and (40, 15), from solving each pair of lines; Z = 6x + 3y gives max Z = 285 at (40, 15)."
        },
        {
          "q": "10 (b)",
          "section": "C",
          "marks": 3,
          "max": 3,
          "note": "Correct: BC = 3ĵ + 4k̂, vector and Cartesian equations."
        },
        {
          "q": "11 (a)",
          "section": "D",
          "marks": 2,
          "max": 5,
          "note": "Bayes' formula is written correctly, but P(correct | knows) must be 1: if he knows the answer, he is right for sure. You worked out 7/9 instead, so the answer 21/23 is wrong. Correct: P(knows | correct) = (3/5 · 1) / (3/5 · 1 + 2/5 · 1/3) = 9/11. Events were not defined in words."
        },
        {
          "q": "12 (b)",
          "section": "D",
          "marks": 5,
          "max": 5,
          "note": "Correct: b₁ × b₂ = 24î + 36ĵ + 72k̂ ∥ 2î + 3ĵ + 6k̂; vector and Cartesian equations right."
        },
        {
          "q": "13",
          "section": "E",
          "marks": 4,
          "max": 4,
          "note": "(i) figure, (ii) AC = 4a − 2b, BC = 5a − 3b, (iii)(a) θ = π/3 and |a × b| = √3: all correct."
        }
      ],
      "revise": [
        "Bayes' theorem: if the student knows the answer, P(correct | knows) = 1. Define events A, B, E in words first (Q11).",
        "LPP: find every corner point by solving the two equations algebraically, then check it on the graph (Q9).",
        "When two questions are alike (Q7 and Q9 are both LPP), re-read each question's own constraints and objective before solving; values and Z from Q7 were carried into Q9."
      ]
    },
    {
      "id": "P6",
      "student": "dharshiniworld@gmail.com",
      "subject": "physics",
      "title": "Test P6 (Ray Optics)",
      "chapters": "9. Ray Optics and Optical Instruments",
      "date": "2027-01-01",
      "score": 23,
      "total": 35,
      "testPdf": "holiday-tests/Extra_P6_test.pdf",
      "keyPdf": "holiday-tests/Extra_P6_key.pdf",
      "pages": [
        "evaluations/P6/page1.jpg",
        "evaluations/P6/page2.jpg",
        "evaluations/P6/page3.jpg",
        "evaluations/P6/page4.jpg",
        "evaluations/P6/page5.jpg",
        "evaluations/P6/page6.jpg",
        "evaluations/P6/page7.jpg"
      ],
      "presentation": {
        "good": [
          "Labelled ray diagrams for the glass slab (Q13) and the concave mirror (Q17), with angles and distances marked.",
          "Derivations set out step by step with numbered equations and the final result boxed.",
          "Rough work kept in a separate column on page 1."
        ],
        "fix": [
          "Use the question's own symbols: in Q13 the question calls the thickness d; she used d for the shift.",
          "Lens diagrams (Q11, Q14) drawn freehand and unlabelled: use a ruler and mark f, u, v and the images.",
          "Q2 left blank and Q16 (i)–(iii) not attempted: answer every 1-mark part (no negative marking) and keep time for the case study.",
          "Rough column on page 1 is crowded with over-writing; cross out once and keep it tidy."
        ]
      },
      "questions": [
        {
          "q": "1–8",
          "section": "A",
          "marks": 6,
          "max": 8,
          "note": "Q1, 3, 4, 5, 6, 8 correct. Q2 not answered: (B) R/2 (the reflected wave converges to the focus, R/2). Q7 wrong: (D), because a lens's power decreases in water and f also depends on the refractive indices."
        },
        {
          "q": "9",
          "section": "B",
          "marks": 1.5,
          "max": 2,
          "note": "Formula, R₁ = 17, R₂ = −17 and the substitution are right, but 1.5/1.33 − 1 = 0.128, not 0.75. So f = 66.5 cm, not 11.33 cm."
        },
        {
          "q": "10 (a)",
          "section": "B",
          "marks": 1.5,
          "max": 2,
          "note": "m = f/(f + |u|) < 1, so the image is diminished: correct. Not shown: v = |u|f/(|u| + f) < f, which proves the image lies between pole and focus."
        },
        {
          "q": "11",
          "section": "B",
          "marks": 0,
          "max": 2,
          "note": "Only a diagram. Solution: 1/v − 1/u = 1/f with u = +10 cm (virtual object), f = −15 cm gives v = +30 cm. Shift OO′ = 30 − 10 = 20 cm, away from the lens."
        },
        {
          "q": "12",
          "section": "C",
          "marks": 2,
          "max": 3,
          "note": "(a) Wrong: the width of the beam increases in water. (b) Straw appears bent, refraction away from the normal: correct. (c) Optical fibre with total internal reflection: correct."
        },
        {
          "q": "13",
          "section": "C",
          "marks": 3,
          "max": 3,
          "note": "Diagram, lateral shift = t sin(i − r)/cos r, minimum at normal incidence: all correct. Use the question's symbols (d is the thickness in the question)."
        },
        {
          "q": "14",
          "section": "C",
          "marks": 0.5,
          "max": 3,
          "note": "Diagram partly right (½). The first image forms 147 − 144 = 3 cm from L₂, so u₂ = −3 cm, not 144 cm. v₂ = −6 cm: final image 6 cm from L₂ (virtual). m = 144(−1/6 − 1/6) = −48. Magnification was not calculated."
        },
        {
          "q": "15",
          "section": "C",
          "marks": 2.5,
          "max": 3,
          "note": "(a) u = −15 cm, v = −30 cm: correct. (b) 'Yes' is right, but the reason is wrong: the rest of the surface is still a mirror and forms the same image, only less bright. It does not become a lens."
        },
        {
          "q": "16",
          "section": "D",
          "marks": 1,
          "max": 4,
          "note": "(iv)(b) f = −15 cm correct. (i), (ii), (iii) not attempted: (A) √(D(D − 4f)); (D) enlarged, reduced; (B) 18.75 cm using f = (D² − d²)/4D."
        },
        {
          "q": "17 (b)",
          "section": "E",
          "marks": 5,
          "max": 5,
          "note": "Ray diagram, mirror formula from similar triangles, and f = −20 cm: all correct."
        }
      ],
      "revise": [
        "Lens in a liquid: use n_glass/n_liquid − 1 and calculate it carefully (1.5/1.33 − 1 = 0.128) (Q9, Q7).",
        "Virtual object for a lens: u is positive (Q11). Practise converging-beam problems.",
        "Telescope not in normal adjustment: u₂ = L − f₁, then the lens formula for the eyepiece (Q14).",
        "Displacement method: d = √(D(D − 4f)), f = (D² − d²)/4D; two positions only if D > 4f (Q16).",
        "A beam entering water bends towards the normal, so its width increases (Q12a).",
        "Time: Q11, Q14 and Q16 were left incomplete. Do the 1-mark parts and the case study first if time is short."
      ]
    }
  ]
};
