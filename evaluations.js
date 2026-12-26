// Written-test evaluations (holiday tests marked from photos of her answer sheets).
// One entry per marked test. Images live in evaluations/<id>/; PDFs in holiday-tests/.
// marks/max are numbers (0.5 steps). Text is plain text (no KaTeX); shown through esc().
window.PYQ_EVALS = {
  version: "2026-12-26",
  presentation: {
    "dharshiniworld@gmail.com": {
      updated: "2026-12-26",
      basedOn: ["M1", "C3"],
      strengths: [
        "Neat, consistent handwriting; pages look organised.",
        "Clear structure: section headings underlined, questions numbered, Maths answers boxed.",
        "Key terms underlined, which is what examiners scan for.",
        "Mechanisms and diagrams laid out step by step.",
        "Cancelled work crossed out cleanly with a single line."
      ],
      fix: [
        "Chemical formulas with correct capitals: CH₃, NaOH, OH (not Ch₃, Naoh).",
        "Benzene rings: regular hexagon with alternating double bonds or a circle.",
        "Letters and digits that look alike (n/h, r/v, 0/6): write them distinctly.",
        "Keep rough work in a narrow column on the right, not inside the answer.",
        "Leave one blank line between questions; box the final answer in every subject.",
        "Label OR choices clearly, e.g. '12 (b) OR', and spell named reactions exactly."
      ],
      progress: "Two tests so far (M1, C3). Strengths are the same in both. Focus this week: formula capitals and benzene rings (Chemistry), rough-work column (Maths)."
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
    }
  ]
};
