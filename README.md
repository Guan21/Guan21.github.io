# Qingyang Guan / 管 清陽 — Career Portfolio

Dependency-free, bilingual portfolio for GitHub Pages. The homepage connects business requirements, architecture, implementation and technical leadership. Detailed evidence lives on the DevCrew case page.

## Pages

- `/` — English career overview and three representative cases.
- `/ja/` — Japanese career overview.
- `/cases/devcrew/` — English engineering case: problem, contribution, decisions, experiments, results and remaining work.
- `/ja/cases/devcrew/` — Japanese engineering case.
- `/assets/devcrew-architecture.html?lang=en` (or `ja`) — existing bilingual architecture simulation, adapted for embedding and mobile display.

`styles.css` and `script.js` are shared. Existing styles are retained; career and case-page styles are appended with dedicated classes. No framework, external font, package installation, analytics or build step is required.

## Source and claim boundaries

Professional positioning and anonymized enterprise work preserve the career updates merged in PRs #2 and #3. The homepage covers enterprise AI platform leadership, workflow integration and independent DevCrew engineering. No internal client names, implementation diagrams, usage figures or business metrics are added. Selected AWS credentials remain SAP, DOP and Security Specialty as listed in the existing career profile; no new validity or expiry assertions are made.

DevCrew material is sourced from public documents in `Guan21/devcrew-private` (the repository was publicly accessible when checked; the name itself does not determine visibility):

- [Project overview](https://github.com/Guan21/devcrew-private)
- [Architecture article](https://github.com/Guan21/devcrew-private/blob/main/docs/devcrew/introducing-devcrew.md)
- [Recorded engineering case](https://github.com/Guan21/devcrew-private/blob/main/docs/devcrew/case-study.md)
- [Roadmap and acceptance scope](https://github.com/Guan21/devcrew-private/blob/main/docs/devcrew/roadmap.md)
- [Original architecture animation](https://github.com/Guan21/devcrew-private/blob/main/docs/devcrew/architecture.html)

The animation is a target-architecture concept simulation, not a product recording or released-feature claim. The original seven stages and bilingual content are retained. The hosted copy adds responsive mobile layers, query-selected language, keyboard focus preservation, a no-external-resource CSP and parent-frame height reporting. It does not autoplay and contains no audio. The preview PNG is a browser screenshot of this simulation.

Recorded experiments distinguish earlier-revision successes from the final `e3c34` candidate. That final candidate recorded failure/reopen, revocation, cancellation, isolation and cleanup, with 320 relevant regression tests reported. Full success failed; success reopen and real late completion were not run at that revision. These experiments were not rerun for the portfolio.

The December 7, 2026 owner decision accepted Item 3 only within a bounded personal/local offline scope using earlier-revision success evidence. The roadmap's 4/12 is a dated acceptance record, not a current completion percentage or product-release claim. Shared team services, authorization, cross-project behavior and final release validation remain outside the stated acceptance.

Earlier `cc-orca` PRs remain available in the case page as historical fork records. They are not presented as upstream merges. The 71-to-0 endpoint metric counts historical static baseline entries, not observed requests or unique domains. DevCrew credits its MIT-licensed Orca desktop foundation.

## Verification

Use any static HTTP server at the repository root, then check both languages, both case pages, local links, fragments and the embedded animation. Browser verification covers 320, 390, 900 and 1440 pixel widths, image/iframe loading, duplicate IDs, runtime errors and horizontal overflow. Animation checks cover step navigation, play/pause/reset, language, reduced motion and absence of external requests.

## Archives

- `1bc437d`: before the evidence-chain redesign; tag `archive-before-evidence-chain-2026-10-12`.
- `7b361ec`: before the reliability-focused update; tag `archive-before-reliability-update-2026-10-26`.
- `2f906af`: bilingual Tech Lead portfolio before the concise homepage/case split; tag `archive-before-career-case-refresh-2f906af`.

## Next Useful Evidence

Add a real product recording when one is ready, preserving its revision and scenario scope. Update enterprise outcome examples only with disclosure-approved material. Keep research plans separate from demonstrated delivery, and maintain both languages together.
