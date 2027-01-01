# Final content and integration review — 31 Dec 2026

The next section preserves the V1.1 Materials review. V1.2 additions and current counts follow at the end.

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

## V1.2 additions — Living and non-living things

All 33 previously approved Materials records compare equal to V1.1. The combined bank contains 55 groups, 131 parts and 169 marks. The new topic adds 22 groups, 52 parts and 65 suggested marks, including 20 source-informed groups and two MOE syllabus supplements. The new teacher reference contains 19 authentic question/subquestion references across 11 WA1 papers (2024–2025), including one transferable classification context. Review is limited to the specified question and accompanying website key; no 2026 paper verified. See source audit for exclusions. Materials paper links are unchanged.

Original data and a new accessible line graph were created. The source marks are distinct from the original newly written practice marks. New questions avoid animal deprivation; simulation examples are not experiments or independent evidence. All new records were checked for age-appropriate terminology, mark totals and MOE scope; broader animal/plant/fungi classification is reserved for later banks. The JSON schema validates both topics. Automated JavaScript tests cover both topics, direct links, print content separation, and selection; actual browser rendering and A4 pagination remain to be checked after uploading. No independent teacher moderation or classroom pilot has been performed. No changes were made to the live GitHub repo.

Post-upload: expect 55 groups / 131 parts / 169 marks. Filter the new topic (22 groups), reproduction (2 groups), or Materials (33 groups). Check graph P3-LNT-09, source/key links, and print both worksheet types. Confirm on mobile and school devices. The published JSON/JS contain answers and are not suitable for confidential assessment items.

## V1.3 navigation release

Only the runtime presentation, navigation logic, manifest, documentation and validation script have changed. Verified by byte-for-byte comparison: questions.json, bank.js, question-schema.json, both original source reference collections and every audit/inventory resource are identical to V1.2. Totals remain 55 question groups, 131 parts and 169 marks.

Regression checks use a dependency-free Node DOM test harness. They cover initial topic landing (no question list), empty levels, available and planned cards, topic and subtopic selection, 12-item pagination, all-result selection across pages, advanced filters, global cross-topic search, persistent selection after navigation/reload, reordering, separation of student and teacher print markup, and deep links. The HTML and script syntax/static resources were checked. Live-browser rendering and physical A4 pagination remain unverified: the installed Chromium launcher has no executable browser binary in this environment. Test responsive layout and actual print outputs on the published site. No live deployment was performed.

Post-upload checklist:
1. Confirm the homepage displays P3 topic cards (33 Materials, 22 Living and Non-living Things).
2. Choose P4/P5/P6 — these should show an empty-state message.
3. Choose a P3 topic, then a subtopic; check the displayed counts and page navigation.
4. Add a Materials group, then a Living and Non-living group; verify both remain in the worksheet builder.
5. Global search: filter by Fair test and confirm results across topics. Check the filters panel on mobile.
6. Print the separate student worksheet and teacher marking guide with a graph question; check page breaks and that the student copy excludes answers.

## V1.4 Animals release
The first 55 records compare equal to the V1.3 canonical records. Added 26 original groups, 66 parts and 91 suggested marks. Combined: 81 groups, 197 parts, 260 marks. Four original key diagrams have accessible text alternatives. The source registry records 15 references from 12 WA1 papers (2024–2025) with source and accompanying key pages; no 2026 paper verified. See animals-source-audit.csv. Source question/answer text and diagrams are not copied. Group-level classification, observable evidence and supplied details align with MOE syllabus p.38. Provisional marking and difficulty require teacher moderation. No independent classroom pilot.
Automated schema and functional regression tests include the Animals topic, subtopics, original key images, across-topic selections, and direct links. Live browser rendering and A4 pagination not verified. No live repo changes. Post-upload: check all three available topic cards, Animals (26 groups), filter Classification keys, preview P3-ANI-18 and print both versions. Confirm student print excludes answers and sources.

## V1.5 (1 Jan 2027)
22 original Plants groups, 59 parts, 72 marks. Total 103/256/332. All previous 81 records and their source files compare equal. 11 verified references from 10 school-year papers, with 2024–25 source/key links; no verified 2026 P3 paper. Three accessible original key diagrams. Scope and scientific cautions documented in teacher reference; suggested marks and difficulty not teacher-moderated. Catalog order uses published MPAH 3rd Edition chapter order (ZPS exact edition unconfirmed). Planned card interleaved; global filters and result order follow the same sequence. Selected worksheet order preserved.
Versioned assets and entrypoint, footer version, non-destructive network-optional release check; no service worker. Root HTML may remain cached until refresh; use version-specific entrypoint initially. Tests validate schema, original records, source data, sorted cards/dropdown, all filters, cross-topic selection, separate print content, release assets, and update logic. No live deployment or real-browser cache/A4 verification was performed. Post-upload verify normal-browser version and count and print Plants key question P3-PLT-16. 

## V1.6 (1 Jan 2027)
22 original groups, 59 parts, 65 marks; total 125/315/397. All earlier 103 records unchanged. 8 verified references from 7 papers (7 direct references, 1 transferable), 6 syllabus supplements; no 2026 P3 paper verified. Screened papers recorded separately. One original graph, with text alternative, and source audit. All data scenarios fictional; no culturing instructions. Scientific cautions described in teacher reference. Versioned entry and assets, retained prior assets, update check and existing selection key. Automated data/schema, filter, navigation, selection, teacher/student print markup and update tests. No actual GitHub deployment, native-browser caching or A4 print verification performed; post-deployment teacher preview advised.

## V1.7 (1 Jan 2027)
29 original groups, 81 parts, 91 marks; total 154/396/488. All previous 125 records and previous versioned assets identical. 15 source references from 9 selected papers; 11 screened in total; 1 syllabus supplement. No 2026 P3 paper verified. 5 original graphs/diagrams with text alternatives. P5 germination/reproduction processes excluded; all seven syllabus animals covered. Automated data/schema, prior data equality, topic order, search/filter, tab navigation, selections, markup for student/teacher print, updates and deep-link tests. No live GitHub deployment or physical A4 print/cache verification performed.

## V1.8 (1 Jan 2027)
31 original groups, 89 parts, 94 marks; total 185/485/582. All previous 154 records and previous versioned assets identical. 13 source references from 9 selected papers; 11 screened in total. 1 syllabus supplements. No 2026 P3 paper verified. 4 original diagrams with text equivalents. Automated data/schema, prior data equality, topic order, search/filter, tab navigation, selections, student/teacher print markup, updates and deep links tested. No live GitHub deployment or physical print/cache verification performed.

## V1.9 (1 Jan 2027)
28 original groups, 79 parts, 91 marks; total 213/564/673. Prior 185 records and prior versioned assets unchanged. 12 references from 8 selected papers; four further answer keys screened, one inaccessible paper, no 2026 P4 paper verified. 4 syllabus supplements, 4 original diagrams/graphs. Automated data/schema validation and regression tests, P4 navigation/deep links, cross-level selections, student/teacher print markup, release updates. No live GitHub deployment or physical print/cache verification performed.

## V1.10 (1 Jan 2027)
32 original groups, 74 parts, 89 marks; total 245/638/762. Prior 213 records and all prior versioned assets unchanged. 13 references from 9 selected papers; three further papers screened, one inaccessible, no 2026 P4 paper verified. 5 syllabus supplements, 3 original diagrams/graphs. Automated data/schema and regression tests. No live GitHub deployment or physical print/cache verification performed.

## V1.11 (1 Jan 2027)
35 original groups, 76 parts, 91 marks; total 280/714/853. Prior 245 records and all prior versioned assets unchanged. 17 references from 10 selected papers; two further keys screened, one paper not retrieved, no 2026 paper verified. 4 syllabus supplements, 4 original diagrams. Automated schema, regression tests; no live deployment or physical print/cache verification.

## V1.12 (1 Jan 2027)
36 original groups, 81 parts, 97 marks; total 316/795/950. Prior 280 records and all prior versioned assets unchanged. 10 selected references from 6 papers; four further papers screened at key level. 9 syllabus supplements, 6 original diagrams/graphs; 2026 index inaccessible. Automated schema/regression tests; no live deployment, physical print or browser-cache verification.
