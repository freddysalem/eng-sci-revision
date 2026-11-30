# eng-sci-revision — working notes

`index.html` is a Claude Design export bundle (≈5 MB): a JSON-encoded template plus gzip/base64
assets (fonts, KaTeX CSS, React, formula books). Don't hand-edit it.

## Edit workflow
1. `python3 tools/bundle.py unpack` → `.src/template.html` (all markup + app logic; `.src/` is gitignored)
2. Edit `.src/template.html`
3. `python3 tools/bundle.py pack` → rewrites the template inside `index.html`, assets untouched
4. `python3 tools/bundle.py check` verifies pack(unpack) is byte-identical (run before editing if unsure)

Preview: `python3 -m http.server 8124` in this folder, then open http://localhost:8124/.
Deploy: commit + push `main`; GitHub Pages serves https://freddysalem.github.io/eng-sci-revision/.

## Subjects
The top-bar dropdown (`SUBJECT SWITCHER` in the template) picks the subject; choice is stored in
localStorage `app_subject` (`"esa"` | `"tf"`).
- **Engineering Science A** (`esa`): the original site, gated by `isESA`.
- **Thermofluids** (`tf`): Resources reuses the Eng Sci A lecture-notes page (topic keys start `tf_`,
  progress stored under the `thermo_` prefix); Formula Books is an A4 booklet (`_tfBookHtml`) compiled from every
  `eq` table and tagged `disp` equation plus `.tfsrc/formula_book.js` (assumptions / "spot it" per topic);
  Today/Progress/Test/Review/search are subject-aware (areas found/pipe/comp/wind/batt/heat — wind = Mechanical Energy Conversion, batt = Batteries, added for weeks 7–9; heat = Work to Heat (heat pumps, property tables, vapour-compression cycle), weeks 9b–11a, colour --tf6; the Test page has an AREA picker for Thermofluids; storage `thermo_<area>_*`,
  `tf_exam_date`, `tf_plan_v1`, `tf_score_history`; test bank `.tfsrc/bank.js`). Play is still a placeholder.
  Accent colour is `--tf` / `--tf-tint` / `--tf-line`. Areas: `_tfAreas()`. (Its Formula Books tab is now the fbook/ builder — see below.)

## Thermofluids notes
Source of truth: `.tfsrc/notes/NN_tf_key.js` — one JS object per topic in the Eng Sci A block format
(`check`, `para`, `list`, `disp` with `\tag{n.m}`, `eq` rows `[label, tex, units, note]`, `deriv`,
`ex` with an `['ans']` marker to hide the solution, `warn` with labels Key Insight / When to use /
Warning / Note / Important / Recall Knowledge / Reflection Point, `html`, `['@img', 'name']` →
`.tfsrc/img/name.png|jpg`). Sections numbered `Ex N` with `wk: true` are the collapsible problem sheets.
1. Edit a notes file → `python3 tools/build_tf.py --check` (injects into `.src/template.html` between
   the `TF_NOTES` markers and validates block types with node)
2. `python3 tools/bundle.py pack`
Every place the notes differ from the course material is logged in `.tfsrc/CHANGELOG.md`.
`.tfsrc/txt|dedup/` (raw PDF text) are gitignored.
- To add another subject: add it to `_subjects()`, give it a content slot like `_tfContent()`, and
  gate its body with an `sc-if` like the Thermofluids block.

## Thermofluids diagrams
Inline SVG library in `.tfsrc/diagrams/*.js` (00_helpers + one file per area), same helpers and
theme tokens as the Eng Sci A `_t3dia` diagrams (teal `--tf` = flow, terracotta = forces, gold dashed =
control volumes), so they follow light/dark mode. `build_tf.py` injects them as `_tfdia(key)` between the
`TF_DIA` markers; `_t3dia` routes any `tf_` key there. Use in notes as a block `['svg', 'tf_key', 'caption']`
or inside `ex`/`deriv` as a line (put it right after the question text so it shows before the reveal).
- `python3 tools/tf_gallery.py [key,key]` → `.tfsrc/_gallery.html` to eyeball diagrams.
- `python3 tools/place_tf_diagrams.py` holds the placement list (section + anchor → key) and reports
  defined-but-unused / used-but-undefined keys.
The Moody chart stays the course image (`.tfsrc/img/moody.jpg`).

## Module completion
`markSubjectComplete(subj)` (button "Mark module completed" on Progress) marks every section read at confidence 5
and sets `<subj>_completed` = ISO date → green "Completed" badges on Today/Progress/subject menu; "reopen" clears the flag.

## Accounts (Supabase, plain REST — no SDK)
- Config: `supabase/config.json` `{"url": "https://<ref>.supabase.co", "anonKey": "…"}` (anon key is public by design);
  `build_tf.py` injects it between the `ACCT_CFG` markers. No config → accounts panel says "not switched on yet".
- Schema + RLS: `supabase/schema.sql`. `supabase/admin.sql` (gitignored) makes the owner admin + flags Eng Sci A completed.
- Sync: a snapshot of every non-`acct_*` localStorage key is upserted to `progress(user_id, data, updated_at)`,
  debounced 4 s after any write (Storage.prototype is patched in `_acctInit`); newest copy wins on load.
  Sign-out pushes then clears the browser. `profiles.completed` (e.g. `{esa}`) is applied once per account.
- Owner console (profiles.is_admin): account panel → "Owner console · accounts & access". Lists every account's
  coverage/tests/last active, plus per-account controls: suspend/restore, subjects (esa/tf), access end date,
  reset progress, remove account (deletes auth user + cascade). Invites (email + subjects + end date) and the
  sign-up mode (`app_settings.signup_mode` = invite | open).
- Enforcement is server-side: `check_invite` trigger blocks un-invited sign-ups; `account_ok()` gates progress
  writes in RLS; `admin_*` RPCs are security-definer and check `is_admin()`. `signup_check` RPC gives the form a
  readable reason (Supabase hides trigger messages). Client mirrors it in `_acctBlocked()` / `_subjAllowed()`.
- `requireLogin` (config.json, default true when configured): full-screen sign-in gate until signed in and allowed.
  NB: notes still ship inside the public index.html, so restrictions stop casual use, not a determined copier.
- Test locally: put `{"url":"http://127.0.0.1:8125","anonKey":"test"}` in config.json, `python3 tools/review_build.py acct`,
  delete config.json again, run the mock (`supabase/mock_supabase.py`), open `/.review/acct/`.

## Review tooling
- `python3 tools/review_build.py <name>` → private build `.review/<name>/index.html` (doesn't touch .src or index.html; the sign-in gate is always off in these builds).
- `node tools/note_shots.mjs <topicKey> <outDir> [--build name] [--theme light]` → headless-Chrome slices of a fully
  expanded note (`index.html#review=<topicKey>` opens it with every section/solution open) + report.json of render errors.
- Student/professor review loop briefs and outputs: `.tfsrc/_review/` (gitignored).

## Formula Book builder (fbook/) — both subjects
- `fbook/index.html` is the build-your-own formula book, shown in each subject's "Formula Book" tab via an iframe
  (`index.html#fbook` = Thermofluids, `index.html#fbook=esa` = Eng Sci A). `?s=esa` in the iframe URL switches it to
  Eng Sci A: loads `data_esa.js`, areas mech/elec/struct, accent `--accent`, books in `esa_fbooks_v1`.
- Eng Sci A keeps its three ready-made A4 booklets (mode `formula`): sub-tabs "Build your own · Mechanics/Electrical/Structures booklet" sit above the builder (`fbTabs`, `fbHasSub`).
- `python3 tools/build_tf.py` regenerates both data files via `tools/fbook_extract.js <root> [tf|esa]`, `fbook/tokens.css` (theme colours) and bumps `_fbookVer()` (hash of index/data/data_esa/tokens) so browsers reload it.
  - Thermofluids `data.js`: equations + diagrams from `.tfsrc/notes` and `.tfsrc/diagrams`.
  - Eng Sci A `data_esa.js`: evaluates the template's `Component` class in node and walks `_richNote(key)` for every
    mech/elec/struct topic (eq tables, tagged/boxed `disp`, boxed results in `deriv`/`ex`; diagrams via `_t3dia`/`_edia`/`_fdia`).
    Boxed numeric answers ("1266 m") are dropped; "Key Formula Summary" repeats are marked minor. **Re-run build_tf.py after editing any Eng Sci A note.**
  - `.esasrc/formula_book.js`: per-topic triggers / assumptions / "spot it", `extra` equations that are course content but only in prose or
    tables in the notes (projectiles, orbital period, standard I, thermal & self-weight, standard beam cases…), and `extraTopics`
    (Electric Machines, W11 — no website note yet). Each extra cites its course source.
- Equation ids are `topic_hash(source)`: new content just appears in the library; never renumber. Topic numbers for Eng Sci A are M1…/E1…/S1….
- Books live in localStorage `tf_fbooks_v1` / `esa_fbooks_v1` (written through `parent.localStorage`, so the account sync saves them per account); stars are shared with the notes via `eq_stars_v1`.
- External libraries (pinned): KaTeX 0.16.11, MathLive 0.101.0 (custom-equation editor), html-to-image 1.11.11 + jsPDF 2.5.1 (PDF download, loaded on demand).
- Preview: `.review/ui/fbook` is a symlink to `../../fbook`.
