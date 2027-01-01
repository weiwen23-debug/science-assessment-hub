# ZPS Science Assessment Hub — Integration release 1.6.0

## Start here

This release combines the approved P3 Diversity of Materials pilot (unchanged) with the P3 Diversity of Living and Non-living Things general-characteristics bank. The standalone teacher workspace retains its original design, filters, previews, selection, worksheet builder and separate print modes. No student accounts, analytics, API or backend are required.

- Existing standalone destination: https://weiwen23-debug.github.io/science-assessment-hub/
- For a standalone update, extract this ZIP and upload its files to the existing repository root, replacing matching files and uploading the new release-specific HTML/CSS/JS files and release.json. Preserve unrelated repository files. Upload the JSON, inventory, manifest and docs alongside them. Do not upload the ZIP itself.
- For the future Master Portal, keep these files together in a dedicated folder (e.g. science-assessment/) and link from the parent navigation to science-assessment/index.html. Relative paths make the module work at a root or in a subfolder. No global parent CSS or JavaScript is required.
- Double-click index.html for a local preview. All release-specific runtime files must remain together. Source links need internet access.

## Integration contract

| Resource | Purpose |
|---|---|
| index.html | Standalone module entry point |
| styles.css | Existing responsive and print styling |
| app.js | Filter, preview, worksheet builder and print logic |
| bank.js | Offline-compatible generated data bundle |
| questions.json | Canonical machine-readable question data; answers included |
| question-schema.json | JSON Schema Draft 2020-12 for validation |
| module-manifest.json | Master Portal module metadata, entry point, counts, integration paths |
| resource-inventory.csv | One record per question group; searchable in a spreadsheet |
| revision-log.csv | Item-level substantive text changes from V1 |
| QA-and-changes.md | Syllabus mapping, QA results and known limitations |
| validate-module.js | Dependency-free validation and functional regression test |

The Master Portal can read the manifest and JSON independently of the existing interface. Each question ID is stable and unique (P3-MAT-01 through P3-MAT-33; P3-LNT-01 through P3-LNT-22; P3-ANI-01 through P3-ANI-26). Preserve IDs when updating wording; create new IDs for new question groups. Use new ID prefixes for future topics. Each question includes level, topic, subtopic, concept, process skills, suggested difficulty, marks, stimulus blocks, parts, answers, local assessment caution, source metadata and curriculum tags. A single stimulus is shared by its question parts; parts must not be separated from their necessary evidence.

Use the existing teacher workspace as a self-contained module to avoid style conflicts. Future master navigation may use query parameters:
- index.html?level=P3&topic=Diversity%20of%20Materials&subtopic=Strength
- index.html?question=P3-MAT-10
- index.html?skill=Fair%20test
- index.html?difficulty=Challenging&marks=3-4

The teacher filter and selected-question data are kept entirely in the browser. The module uses the namespaced key zps-science-assessment-v1, with read-only fallback to the prior V1 key. Selections are not synced across devices.

## Maintain the bank

Edit questions.json as the canonical source, then regenerate bank.js with Node:

    node -e "const fs=require('fs'); const a=JSON.parse(fs.readFileSync('questions.json','utf8')); fs.writeFileSync('bank.js','/* Generated from questions.json. Do not edit separately. */\nwindow.SCIENCE_BANK = '+JSON.stringify(a,null,2)+';\n')"

Run node validate-module.js from the extracted module directory. Update the inventory and manifest counts on expansion. The schema supports P3–P6 and topic-specific property tags; future topic syllabus links and scope must be verified separately. The current inventory spans five P3 topics, not a complete P3–P6 bank.

## Teacher workflow and data safety

Choose questions based on learning needs. Use the builder to set order/title, print the student worksheet, and print the separate teacher guide. In the browser's print dialog use Save as PDF if required. No student personal data are collected, and the app does not upload worksheet selections. The teacher guide contains links to source papers and suggested marking points.

**Important:** GitHub Pages is public if its site is publicly accessible. The JSON and JavaScript contain the teacher answers; hiding answers in the interface and excluding them from student printouts is not access control. Do not use this repository for confidential assessment items. Distribute only student printouts to students for practice or use a school-approved restricted system if confidentiality is needed.

The original exam references are preserved from the teacher source-reference bank; no copied school paper or official answer key is included. The original Word documents remain archived as the earlier approved version; the reviewed JSON in this package is authoritative for the final web module.


## Release 1.2 topic resources

- living-nonliving-questions.json — topic-only practice records (same entries as canonical combined questions.json).
- living-nonliving-source-references.csv / .json — source-level metadata and direct PDF question and website answer-key links; distinct from original practice.
- living-nonliving-source-audit.csv — verified, incomplete, unavailable and excluded sources.
- living-nonliving-teacher-reference.md — teacher bank, pattern synthesis, suggested questions and marking points.
- Direct topic route: index.html?level=P3&topic=Diversity%20of%20Living%20and%20Non-living%20Things
- Direct question route: index.html?question=P3-LNT-01

Do not add the topic-only JSON to the runtime bank again: the entries already exist in questions.json and bank.js. The new source answer-key links require internet. The previous Materials revision log remains intact. All existing local selections remain compatible. The default worksheet title is now topic-neutral; teachers can customise it for each worksheet.

## Release 1.3 — scalable navigation

The existing question records, source links, assessments, marking points, IDs, data format, source audit, and local-storage key remain unchanged. The new landing page opens at Primary 3 topics with no questions displayed until a topic or global search is chosen.

- Level tabs: Primary 3–6. Levels with no records show an honest empty state.
- Topic cards: derived directly from the master bank, with counts and marks; the three planned P3 Diversity modules are labelled Planned and are not clickable.
- Subtopic tabs: derived from the current topic's records.
- Global search: click Search all questions for keyword, level, topic, subtopic, process skill, difficulty, marks and instruction filters. Reset clears global filters; in topic view it retains the topic and resets its filters.
- Results paginate in groups of 12. Add all results selects every matching question (including other pages), not only the current page.
- Worksheet selection remains independent of browse filters, level, topic and page. Existing local selections carry forward on the same browser and origin. Worksheet breakdown now uses topics.
- Direct integration: index.html?mode=global; index.html?level=P3; index.html?level=P3&topic=Diversity%20of%20Materials; existing query links and direct question IDs remain compatible.
- Mobile: the filter panel can be opened with the Filters button. The global search opens it automatically.
- Adding future topics: extend questions.json and regenerate bank.js using the existing schema. Available levels/topics/subtopics and counts are calculated from the actual bank. If adding a planned topic, it automatically replaces its planned card with a live one. Update manifest and inventory as normal.

Deployment: unzip the flat package, upload its contents to the existing repository root, replacing matching files. Do not upload the ZIP itself. Use the offline HTML separately for a single-file preview.

## Release 1.4 — P3 Diversity of Animals
Adds 26 original question groups (66 parts, 91 suggested marks) with all six animal groups, comparison, classification keys and evaluation. The bank now totals 81 groups, 197 parts and 260 marks. All prior records and IDs, resource files, the visual interface, storage key, and navigation are preserved.
- animals-questions.json — standalone topic data, already included in questions.json and bank.js (do not import twice).
- animals-source-references.csv/.json — 15 authentic item references from 12 local papers; marks, patterns and direct source/key pages.
- animals-source-audit.csv — selected and excluded sources.
- animals-teacher-reference.md — syllabus scope, recurring patterns, teacher cautions, and practice with answers.
- Route: index.html?level=P3&topic=Diversity%20of%20Animals
- Direct question: index.html?question=P3-ANI-01
The topic is automatically live on the catalog. Deploy as before: unzip and upload the contents to the existing repository root, replacing matching files. No live update has been made.

## Release 1.5 — Plants, textbook sequence and refresh
Adds 22 groups (59 parts, 72 suggested marks), with 11 source references from 10 local papers. Combined: 103 groups, 256 parts, 332 marks. All previous 81 question records remain identical.
- plants-questions.json (already included in canonical bank); plants-source-references.csv/.json; plants-source-audit.csv; plants-teacher-reference.md.
- Topic link: index.html?level=P3&topic=Diversity%20of%20Plants; question link: index.html?question=P3-PLT-01.
- Topic sequence (catalog, including planned cards, dropdown and global result ordering): Diversity of Living and Non-living Things → Diversity of Plants → Diversity of Animals → Fungi and Bacteria → Diversity of Materials. Based on [published MPAH 3rd Edition lower-block chapter order](https://www.fengshanpri.moe.edu.sg/department/science/information-and-resources/); exact ZPS edition not confirmed. Existing general classification sits in Living and Non-living Things, and animal classification in Animals. The planned Fungi and Bacteria card appears in order before Materials.
- Existing IDs, selected-question order and localStorage key are unchanged; alphabetical or build-date order is not imposed on worksheets.

### Deploy and resolve stale browser files
1. Extract the ZIP. Upload its contents to the repository root, including new filenames **index.v1.5.0.html, styles.v1.5.0.css, bank.v1.5.0.js, app.v1.5.0.js, release.json**, and index.html. Preserve unrelated files.
2. Commit changes and wait for GitHub Pages deployment to complete. Open the newly named entrypoint: https://weiwen23-debug.github.io/science-assessment-hub/index.v1.5.0.html — this URL cannot have cached an earlier release under that name. The normal home URL also points to the latest version once its HTML refreshes.
3. Verify the footer reads Version 1.5.0 and homepage shows 103 question groups. Existing normal-browser worksheet selections should remain available; do not clear all site data.
4. If the old homepage still shows a prior version, use https://weiwen23-debug.github.io/science-assessment-hub/?v=1.5.0 or reload the page with cache bypass (Ctrl+Shift+R / Cmd+Shift+R on desktop). Incognito showing newer content strongly suggests a cached document or assets; CDN/deployment delay is another possibility. No live network-cache diagnosis is claimed.
5. From V1.5 onward, the app checks release.json with a unique query and cache:no-store on hosted pages, initially and on focus (throttled). Newer versions display an open-latest link to the new uniquely named HTML entrypoint. If unavailable or offline, the current bank continues working. A user already running an older cached pre-V1.5 app must load this release once before the new check can help. Do not auto-reload or delete localStorage.

The base app.js, bank.js, and styles.css are canonical maintainable files and are also shipped for regression tests. For every new release increment the version, regenerate bank.js from JSON, update the runtime version constant, duplicate all three assets with new version filenames, update both HTML entrypoints to those filenames, and update release.json and manifest. Retain older versioned assets on the deployed repository so old links still work. GitHub Pages does not let this package control HTTP cache headers. The offline HTML is standalone, does not check online for updates, and cannot replace the GitHub site.

## Release 1.6 — Fungi and Bacteria (previous)
Adds 22 original groups / 59 parts / 65 suggested marks. Combined bank: 125 groups, 315 parts, 397 marks. All previous 103 questions are unchanged. Five P3 Diversity modules in existing textbook order; the Fungi and Bacteria planned card is now active. Next theme: Cycles (Life Cycles), following the P3 sequence. Fungi and Bacteria has 8 references from 7 school-year-assessment papers (one transferable classification item); 6 syllabus supplements. Source audit distinguishes selected, screened and unverified items.
- Files: fungi-bacteria-questions.json, fungi-bacteria-source-references.csv/.json, fungi-bacteria-source-audit.csv, fungi-bacteria-teacher-reference.md.
- Topic link: index.html?level=P3&topic=Fungi%20and%20Bacteria; example: index.html?question=P3-FB-12.
- Extract and upload all files in the ZIP to the existing repository root. Commit; wait for GitHub Pages deployment. Keep existing versioned assets.
- New direct entry: https://weiwen23-debug.github.io/science-assessment-hub/index.v1.6.0.html ; fallback root link https://weiwen23-debug.github.io/science-assessment-hub/?v=1.6.0. Verify footer Version 1.6.0 and 125 groups. Existing 1.5.0 pages should show the update notification on opening/focus as release.json refreshes. Older cached pre-1.5 pages need one initial visit to the new entrypoint. No localStorage clearing is needed.
- Previous release section is retained for history; use the new filenames above.

## Release 1.7 — Life Cycles (previous)
Adds 29 original groups / 81 subquestions / 91 suggested marks. Combined: 154 groups, 396 parts, 488 marks. All previous 125 questions remain identical. Life Cycles follows the five Diversity topics, combining plant and animal cycles into six subtopic tabs. All seven named animals included. 15 verified references from 9 school-year-assessment papers; 1 original syllabus supplements. Germination processes/conditions are excluded in line with P3 syllabus.
- Files: life-cycles-questions.json, life-cycles-source-references.csv/.json, life-cycles-source-audit.csv, life-cycles-teacher-reference.md.
- Topic link: index.html?level=P3&topic=Life%20Cycles; sample question index.html?question=P3-LC-02.
- Extract and upload the ZIP contents to existing repository root, commit and wait for GitHub Pages deployment. Keep older versioned files.
- Open https://weiwen23-debug.github.io/science-assessment-hub/index.v1.7.0.html or root query https://weiwen23-debug.github.io/science-assessment-hub/?v=1.7.0; verify footer Version 1.7.0 and 154 groups. Existing releases from 1.5 onward should show an update notification when release metadata refreshes. Do not remove local storage.
- Previous release sections are retained for history; use the new versioned filenames above.

## Release 1.8 — Magnets (previous)
Adds 31 original groups / 89 subquestions / 94 suggested marks. Combined: 185 groups, 485 parts, 582 marks. All previous 154 records remain identical. Magnets follows Life Cycles, completing the P3 sequence in seven subtopic tabs. 13 verified references across 9 school-year-assessment papers. No eligible 2026 P3 paper verified.
- Files: magnets-questions.json, magnets-source-references.csv/.json, magnets-source-audit.csv, magnets-teacher-reference.md.
- Topic link: index.html?level=P3&topic=Magnets; sample question index.html?question=P3-MAG-05.
- Extract and upload ZIP contents to existing repository root, commit and wait for GitHub Pages deployment. Keep older versioned files.
- Open https://weiwen23-debug.github.io/science-assessment-hub/index.v1.8.0.html or root query https://weiwen23-debug.github.io/science-assessment-hub/?v=1.8.0; verify footer Version 1.8.0 and 185 groups. Existing releases from 1.5 onward should show an update notification when release metadata refreshes. Do not remove local storage.

## Release 1.9 — P4 Plant System (previous)
Adds 28 original groups / 79 subquestions / 91 suggested marks. Combined bank: 213 groups, 564 parts, 673 marks. All previous 185 records unchanged. First P4 topic now available under its own level tab. Six subtopic tabs; 12 verified references across 8 papers. P5 transport-tube detail excluded. Public 2026 P4 paper not verified; Catholic High WA1 2025 inaccessible via research tool, documented.
- Files: plant-system-questions.json, plant-system-source-references.csv/.json, plant-system-source-audit.csv, plant-system-teacher-reference.md.
- P4 order is configured according to MPAH theme/chapter listings: States of Matter, Human System, Plant System, Light and Shadows, Heat Energy. Only completed topics are shown.
- Topic link: index.html?level=P4&topic=Plant%20System; sample question index.html?question=P4-PS-01.
- Extract and upload ZIP contents to existing repository root, commit and wait for GitHub Pages deployment. Keep earlier versioned files.
- Open https://weiwen23-debug.github.io/science-assessment-hub/index.v1.9.0.html or https://weiwen23-debug.github.io/science-assessment-hub/?v=1.9.0; verify Version 1.9.0 and 213 groups. Do not clear local storage; previous releases show an update notification when metadata refreshes.

## Release 1.10 — P4 Human System (previous)
Adds 32 original groups / 74 subquestions / 89 suggested marks. Combined bank: 245 groups, 638 parts, 762 marks. All prior 213 records unchanged. Six subtopic tabs and 13 selected references across 9 papers; 5 syllabus supplements. Human System precedes Plant System in P4 navigation. Detailed P5 respiratory/circulatory processes excluded. Source audit records 2026 access limitations and Catholic High WA1 2025 inaccessible.
- Files: human-system-questions.json, human-system-source-references.csv/.json, human-system-source-audit.csv, human-system-teacher-reference.md.
- Topic link: index.html?level=P4&topic=Human%20System; sample question index.html?question=P4-HS-01.
- Extract and upload ZIP contents to existing repository root, commit and wait for GitHub Pages deployment. Keep earlier versioned files.
- Open https://weiwen23-debug.github.io/science-assessment-hub/index.v1.10.0.html or https://weiwen23-debug.github.io/science-assessment-hub/?v=1.10.0; verify Version 1.10.0 and 245 groups. Do not clear local storage.

## Release 1.11 — P4 States of Matter (previous)
Adds 35 original groups / 76 subquestions / 91 suggested marks. Combined bank: 280 groups, 714 parts, 853 marks. All prior 245 records unchanged. Seven subtopic tabs; 17 references across 10 papers; 4 syllabus supplements. States of Matter precedes Human System and Plant System. P5 Water excluded. Source audit records 2026 access limitations and PLMGS WA2 2025 not retrieved.
- Files: matter-questions.json, matter-source-references.csv/.json, matter-source-audit.csv, matter-teacher-reference.md.
- Topic link: index.html?level=P4&topic=States%20of%20Matter; sample question index.html?question=P4-SM-01.
- Extract and upload ZIP contents to existing repository root, commit and wait for GitHub Pages deployment. Keep earlier versioned files.
- Open https://weiwen23-debug.github.io/science-assessment-hub/index.v1.11.0.html or https://weiwen23-debug.github.io/science-assessment-hub/?v=1.11.0; verify Version 1.11.0 and 280 groups. Do not clear local storage.

## Release 1.12 — P4 Light and Shadows (previous)
Adds 36 original groups / 81 parts / 97 suggested marks. Combined bank: 316 groups, 795 parts, 950 marks. All prior 280 records unchanged. Seven subtopic tabs; 10 selected references across 6 papers; four further papers screened at answer-key level; 9 syllabus supplements. No 2026 paper verified.
- Files: light-questions.json, light-source-references.csv/.json, light-source-audit.csv, light-teacher-reference.md.
- Topic link: index.html?level=P4&topic=Light%20and%20Shadows; sample index.html?question=P4-LS-01.
- Extract ZIP and upload contents to existing repository root, commit and wait for GitHub Pages deployment. Keep earlier versioned files.
- Open https://weiwen23-debug.github.io/science-assessment-hub/index.v1.12.0.html or https://weiwen23-debug.github.io/science-assessment-hub/?v=1.12.0; verify Version 1.12.0 and 316 groups. Do not clear local storage.

## Release 1.13 — P4 Heat Energy (previous)
Adds 37 original groups / 92 parts / 113 suggested marks. Combined bank: 353 groups, 887 parts, 1063 marks. All prior 316 records unchanged. Seven subtopic tabs; 12 selected references across 7 papers; four further papers partly screened at key level; 7 syllabus supplements. P3 and P4 planned topic sequences complete. No 2026 paper verified.
- Files: heat-questions.json, heat-source-references.csv/.json, heat-source-audit.csv, heat-teacher-reference.md.
- Topic link: index.html?level=P4&topic=Heat%20Energy; sample index.html?question=P4-HE-02.
- Extract ZIP and upload contents to existing repository root, commit and wait for GitHub Pages deployment. Keep earlier versioned files.
- Open https://weiwen23-debug.github.io/science-assessment-hub/index.v1.13.0.html or https://weiwen23-debug.github.io/science-assessment-hub/?v=1.13.0; verify Version 1.13.0 and 353 groups. Do not clear local storage.

## Release 1.14 — P5 Reproduction in Plants and Animals (current)
34 original groups / 74 parts / 86 suggested marks. Cumulative 387 groups / 961 parts / 1149 marks. All 353 earlier question records preserved except additive response metadata. Six selected references across three papers; ten access audit entries (two inaccessible). 15 syllabus supplements. 4 original diagram instances. P5 textbook order provisional pending exact edition.
- Response inventory: response-type-inventory.csv. Every part now has responseType; optional responseImageIndex (zero-based), responseImageWidth/Height for drawing on original stimulus.
- Students: click Practise on a question or choose Student practice; teacher may select multiple questions and click Practise selected questions, then Copy practice link. Links contain question IDs, not responses. Example: index.v1.14.0.html?practice=P4-HE-06,P5-RP-08.
- Pen, arrow, line, eraser, undo and clear work with mouse, touch or stylus. Blank drawing space when no relevant background; text box for explanation. Responses saved in local browser storage; not synchronised across devices. Export using Print / Save responses as PDF and upload to SLS. Practice links are not secure exams: teacher answers remain in client files. Do not collect identifiable data on shared devices; use school-approved submission channels.
- Extract ZIP and upload contents to existing repository root; commit and allow GitHub Pages to deploy. Keep earlier versioned files. Open https://weiwen23-debug.github.io/science-assessment-hub/index.v1.14.0.html to bypass stale root cache. Do not clear storage unless intentionally deleting saved work.
- Shared device: after PDF export, use Clear all saved student responses if another student will use the same browser (this clears all student responses there, not teacher selections).
- Local checks: node validate-module.js and node validate-practice.js. The practice check uses a simulated DOM/canvas; actual mobile/desktop rendering and printing should be tested on school devices before rollout.
