# CSM 251 Tutor: source

`../index.html` is the finished course. It is one self-contained file (all diagrams and page scans are inside it), so it works offline and can be shared as a single file. Open it in Chrome or Edge. Lessons studied, stage tests, drills, recall marks, diagram solves, bookmarks and mock results are saved in that browser.

## What is in the course

- **19 lessons in 4 units** (semiconductor physics, diodes, DC power supplies, BJTs), built from the lecture notes in the Electronics folder, including `ELECTRO3-Rectifier_circuits.pdf`. Each lesson has worked examples, a formula table, common mistakes, a quick check, recall prompts, its past-paper questions and drills.
- **Diagram questions step by step**: all 37 past-paper circuit questions. Each step highlights the part of the circuit in use, says why the step comes next and which law the equation comes from. You type the value before it is shown, and found values are written onto the diagram. It ends with exam-ready working.
- **Stage tests** (75% to pass; passing unlocks the next stage in the unit), **drills** that generate new numbers, **recall cards**, a **glossary**, the **end-of-semester guide** with a study plan built from your exam date, and a **mock exam** (past paper, new practice twins, or mixed).
- The original 80 past-paper questions, each linked to its lesson, with a hint and a "similar question" twin.

## Files

| File | What it is |
|---|---|
| `questions.js` | The 80 past-paper questions: text, options, verified answer, explanation, working, figure links, answer-key notes; also the quick formula sheet and key facts |
| `lessons.js` | `UNITS` and the 19 `LESSONS` (body, formulas, mistakes, recall, check questions, linked past questions and drills) |
| `qlessons.js` | `QL`: for each past question, its lesson, the idea it tests and a practice twin |
| `walk.js` | `HOT` (part boxes on each figure, in % of the image) and `WALK` (the step-by-step solves) |
| `extras.js` | Drawn SVG figures, drills, number parser, glossary and the end-of-semester guide |
| `app.html` | The page template (layout, styles, all behaviour) |
| `diagrams/` | Diagram crops from the paper and the rectifier notes |
| `pages/` | Pages 2–20 of the paper (for "Original page") |
| `prepare_images.py`, `prepare_rectifier_images.py` | Re-create the image crops from 300 dpi renders of the PDFs |
| `build.py` | Inlines the five data scripts and every image into `app.html` and writes `../index.html` |

## Rebuild after editing

```
python -I build.py
```

## Answer key

Answers were re-solved from the diagrams and checked against the supplied answer sheet (`CSM_251_Answers_and_Explanations.docx`) and the lecture notes in the Electronics folder.

- The verified answer differs from the sheet for Q13 (d, sheet c), Q43 (d, sheet a) and Q46 (d, sheet "no valid option"). Each has a `key` field and a note explaining why.
- Q8, Q23, Q24, Q59 and Q71 keep the sheet's letter but carry a note on the working (strict value not among the options, wrong figure in the sheet's explanation, NPN not PNP).
