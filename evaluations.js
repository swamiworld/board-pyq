// Written-test evaluations (holiday tests marked from photos of her answer sheets).
// One entry per marked test. Images live in evaluations/<id>/; PDFs in holiday-tests/.
// marks/max are numbers (0.5 steps). Text is plain text (no KaTeX); shown through esc().
window.PYQ_EVALS = {
  version: "2026-12-25",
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
    }
  ]
};
