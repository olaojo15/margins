# Daily Craft — implementation ledger

## 2026-12-15 — prototype

Development branch: `daily-craft-v2`. Production `main` unchanged.
Commit: `3b2dd570195754f3558b2ea2e002922bb3631362`.

### Implemented
- Optional lesson fields: craftType, source, notice, challenge, reveal.
- Separate renderer for copywork, conversation and sentence-remix; legacy renderer retained.
- Existing progress storage reused for original writing and reflection; optional typed copy stored separately as craftCopy.
- No mandatory timer in new renderer; duration guidance only.

### Not verified / outstanding
- Browser and iPad testing, migration and backup/restore, service worker/version consistency.
- Notebook, independent progress assessment, flexible timer controls, draft transfer, content packs and source verification.
- Add full product specification and reconcile existing build spec before release.
- Review existing craft log semantics for new lessons; legacy word counts and ratings are not appropriate measures of new practice.
- No production deployment or merge authorised yet.

### Handover
Keep provider-independent architecture, preserve existing local data and private content separation. Record commits, tests and decisions here; final handover must distinguish implemented from proposed work.

## 16 December 2026 · 2026-12-16.2-dev

Development only. Baseline bc931d58c1664ea71a5aa362d350059575c32a4c. No main changes.
- 039030076cddaa283ef0c439c58f27bf7fa2122b added validation, recovery and atomic SHA persistence.
- 2d4fcc3cd8a4a672a218419c7396b2e739f17834 added Daily Craft, notebook, reflection, review, study from Read, and fixed restore being overwritten on exit.
- c0077f2e8ff4a89538a1a520c45e03cb79effada fixed the Write timer name collision detected during browser regression.
- Private data branch daily-craft-v2, b4feec0fa4f1c7470ad6674b6c36154878b3345f, trial/craft-fortnight-01.json, 14 verified short extracts with rights notes. Manual import only. No production sync changes.

### Build spec addendum and decisions
Keep local margins-v1, v1 lessons and progress. No destructive migration. Add daily.samples, sessions, reviews and per-lesson snapshots. Copywork can finish on paper. Conversation and Remix save separate practice material. Only original responses enter the notebook. Revision links preserve previous texts. Confirm evidence yourself. Sunday Edition exports starred originals and reflections. Feedback is manual. Header counts working originals and excludes linked draft copies, notebook counts latest versions. No automatic promotion. Library restores versioned plain JSON after confirmation with one recovery copy. Back up before rollback, revert code to baseline only on development and keep a current backup for newer fields.

### Evidence
Node checks with real six-lesson legacy and fourteen-lesson trial files passed, including rendering, malformed pack rejection, backup round trip, exit persistence, quota retry, duplicate prevention, draft undo, both Markdown layouts, deletion memory, shelf and simulated GitHub SHA, offline, 401/403/404 paths.
Local Chrome with synthetic data verified passcode setup, both themes, all formats, durations, countdown pause, reload, handwriting, notebook search, transfer, corrected Write flow, Word generation to Save or share, and backup download. Conversation layout fit 768, 820, 1024, 1180 and 1440 px. Browser restore interrupted. Still test real Safari, touch, keyboard, Home Screen, file restore, Word opening, voice and authenticated sync. No production release. Future season and additional games remain outside this trial.

## Preview checkpoint · 16 December 2026

The private preview now includes c0077f2e8ff4a89538a1a520c45e03cb79effada. Deployment succeeded from preview commit 3453129da667b1619dd5063cc9d4e39bb97eacd1. Three synthetic examples are preloaded. Private packs require manual import and the preview hides GitHub setup.

Regression suite 082cb2b4dd4f672319301044ed66db025989ae06 passed with both synthetic and actual local packs. Run `node daily-craft.test.cjs` from the repository root. A separate Chrome test with synthetic data and scripted responses to the confirmation prompt passed cancellation, restore and recovery across two reloads. The native file picker and confirmation sequence still needs device testing.

Before release check iPad Safari and Home Screen, keyboard, drag, voice, real sync and Word sharing. Keep main unchanged pending approval.

## 16 December 2026 · 2026-12-16.3-dev

App 7133108f1728d8cbe3e153d76bd99dd250522406. Owner-only preview be2f8010ce820530b720009892d8f4ff1fd52133. Roll back to c0077f2 after exporting local data. No destructive migration or production changes.

Daily now opens a two-column reading and writing desk with a Japanese ink landscape, Paper and Night, four text sizes, Focus, source links, close reading, literary X-ray, typed or handwritten copywork, independent writing and voice setup. Collection and Authors support filtering, manual selection and shuffle. Discoveries collects saved reflections. Existing remix and conversation forms remain under Previous exercise. The preview adds a separate public-domain sampler without overwriting previous sessions. Open Daily → Authors to find it.

Node regression suite passed including actual trial and legacy files. Local Chrome checks with isolated storage covered copy separation, Focus, text sizing, author filtering, selection persistence, X-ray, theme and notebook. Width checks from 768 to 1440 passed before final sticky desk and attribution refinements. Physical Safari keyboard, speech and touch remain unverified. Readwise Reader search verified in ChatGPT, no automatic app access. Use the personal Margins skill for on-demand curation. No direct writing uploads, live tutor queue or production pack sync enabled in the preview.

## 16 December 2026 — production release 2026-12-16.4

The owner authorised publication. Development commit 3ca15e753f27fb6b5b453e00556687f9e78678de and production commit c726de532e5c6b4281e14d6201e4370c9c8c6e54 share the same index.html blob. The test suite is at ef27ac28e7b25c10958585e97efb4a8a0653df92 on daily-craft-v2.

### Decisions and changes

Daily opens a guided practice with close reading, copywork and original writing. Browse by author or use Collection to find favourites, poetry, Readwise material, recently added passages and studied or unstudied work. A single passage can belong to several themes. Surprise me respects filters. Settings now houses imports, backups and collection sync. Older lesson files remain supported. Existing unfinished work takes priority on sync. No destructive migration.

The public app contains no private curriculum. Configured read-only sync reads the usual files and a pinned private release with 14 prose studies and one poem. Readwise curation and coaching remain on demand outside the app. There is no automatic upload of personal writing.

### Verification and recovery

Node tests passed for legacy and current lesson files, all 15 studies, notebook, storage, restoration, drafting, favourites, theme filters and simulated sync including authorisation errors, offline and quota failures. Chrome preview checks passed for Settings, Poetry and Favourites. Still to verify on physical devices are iPad touch, Safari keyboard behaviour, installed speech voices and authenticated sync. Export a backup before restoring. To roll back the app, revert the production commit without clearing browser storage.

GitHub Pages reported a successful deployment. Chrome loaded the production URL and confirmed version 2026-12-16.4 at the new-device passcode screen. No user credentials were used.

## 16 December 2026 — 2026-12-16.5 production checkpoint

This supersedes the fixed release process in .4. Development 66d7ac063cb4da42e94e1ecf57212d3105a50fca, tests 7cd0f105e90e18a3183233dff9547bcf79fb742e, production a0ac26132fb238342a4a01e056b6d7416d516055. Revert the last app commit to roll back. Keep browser storage and existing practice IDs.

### Decisions and change log

The previous one-sentence exercises failed the intended reading standard. Full studies now have a separate identity. 14 prose selections of 163–290 words and four whole poems include attribution, edition, source, noticing question, copy guide, literary X-ray, transfer and extension. Read for pleasure, copy a phrase at a time, compare punctuation, examine the effect and try it on personal material. Full text remains available in every time setting. Collection → Full studies limits browsing to the new material. Older exercises, snapshots and revisions remain available. A finished practice can yield a fresh suggestion on a later day. Unfinished work retains priority.

Private read-only sync reads the normal packs and the study feed. It only retrieves coaching replies linked to requests prepared on this device. Sharing is deliberate. Notebook → Ask a writing coach copies one request or saves a queue file for manual upload. ChatGPT or Claude processes it on demand. Writing stays local unless the user shares it. No scheduled AI calls, API billing or provider-specific storage.

### Evidence

Both synthetic and actual-file Node runs passed, including complete passage rendering at every duration, rejection of one-sentence prose, previous work, daily selection, backup, recovery, simulated GitHub failures and matching replies. Isolated Chrome checked the Dickens text, Focus, original writing, Notebook and sharing controls. Pending on-device checks include authenticated GitHub sync, touch, Microsoft voice and an end-to-end Claude review.

GitHub Pages completed successfully. The live Chrome session returned 2026-12-16.5 at the new-device passcode screen. The production blob matched the tested file. Readwise author search returned mixed bylines, so check actual authorship before curation.

## 16 December 2026 — 2026-12-16.6

Development 530c4de, tests b6db121, production ad1b9b2. Empty Notebook explains original writing, the copywork distinction and how to request coaching. Saved entries explain sharing, the optional queue file, sync and manual feedback. No storage or permission changes. Node tests passed with synthetic and Reader collections, including copywork-only and three saved entries. Physical iPad layout remains unverified.

## 16 December 2026 — 2026-12-16.7

Notebook help now uses a closed disclosure in both states. Node suites passed with synthetic and Reader data. Development c85286f, tests 4fc0e69, production 51f5096.
