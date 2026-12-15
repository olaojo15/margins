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
