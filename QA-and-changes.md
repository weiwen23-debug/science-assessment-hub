# Final content and integration review — 31 Dec 2026

## Curriculum and scientific scope

Official reference: Singapore MOE, *Science Teaching & Learning Syllabus, Primary*, 2023 syllabus (May 2024 version), printed p. 39 (PDF page 40), https://www.moe.gov.sg/-/media/files/primary/syllabus/primary-science-syllabus-2023_may24.pdf#page=40.

P3 Diversity of Materials focuses on connecting material use to physical properties and comparing properties. This bank aligns its tagging with the five named properties: strength, flexibility, ability to float/sink in water, waterproof, transparency. It uses absorbency as evidence for waterproofing, not an additional syllabus outcome. Reasoning from results, selecting suitable materials and checking fair-test conditions support the syllabus practices and objective use of evidence. The original exam-pattern references are not a claim of MOE approval.

Local terminology: strength is resistance to breaking under load; flexibility is bending without breaking; use observed position for floating/sinking, without requiring density; for waterproof in the P3 context test whether water is absorbed; transparency concerns light passing through and seeing through a material. Use only the findings supplied for each scenario. The bank retains the original contexts, data values (including both graphs), IDs, titles, all 79 subparts, every source link and 104 total marks. It does not introduce advanced explanations of why materials behave as they do.

### Review decisions

- Water absorption: clarify the P3 definition of waterproof in prompts/answers and distinguish the explicitly supplied water-passage evidence where relevant.
- Bending: specify tests without sample failure where bending distances are compared.
- Transparency: keep test claims within light-readings evidence, and make graph values accessible via alt text and structured data.
- Floating: use the syllabus wording; do not require density or technical buoyancy terminology.
- Multi-property choice: base decisions on supplied material properties and clarify particular tested samples. Use simple language such as “breaks easily” rather than requiring technical vocabulary.
- Teacher cautions are based on local task demands, not imported global misconception lists or claims about actual student responses.
- Suggested difficulty and suggested marking schemes remain provisional. Exact mark splits and original sources remain unchanged. For specific substantive text revisions see revision-log.csv.

## Pilot coverage and verification

33 groups; 79 parts; 104 suggested marks; 19 data tables; 2 graphs. Six subtopic groupings: Strength 5, Flexibility 3, Transparency 3, Absorbency / waterproofness 5, Float / sink 5, Multiple properties 12. The source-reference bank spans 16 school/year papers from 2024–2025; no P3 2026 paper was verified. Links are carried over, not independently re-opened during this finalisation. The two provided graph images were inspected and their values transcribed from the images.

The JSON Schema was validated; the JavaScript and JSON data were checked for equivalence. Regression tests cover query filtering, data totals, selection, reordering, answer/source isolation in student print output, key output, storage and removal. The previous layout is preserved, except for the official syllabus link and terminology in teacher cautions. Actual browser rendering and print pagination still require a live browser test; the execution environment did not contain a working Chromium binary. The resource has not been classroom-piloted or reviewed by a second Science teacher. No deployment or modification of the existing public GitHub repository was performed in this release.

## Post-upload checklist

1. Check teacher homepage loads and displays 33 groups, 79 subquestions and 104 marks.
2. Filter Strength (5); check graph Q10 and its answers/source link; inspect revised water absorption questions Q12, Q21 and Q31.
3. Add and reorder a few questions; print student and teacher versions separately; inspect A4 page breaks and visible writing lines.
4. Open a direct question link and a filtered topic link from the future Master Portal.
5. Check the site on a school-managed device and mobile display. Confirm school-approved access requirements before wider teacher use.
