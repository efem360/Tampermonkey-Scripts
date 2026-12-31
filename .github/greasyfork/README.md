# Greasy Fork stable promotion / Kararlı yayın akışı

## Scope

This is a **disabled-by-default** infrastructure candidate, not an active publication or a general permission to distribute scripts. The twenty-eight existing manually imported Greasy Fork listings are registered with exact existing source paths, initial versions and SHA-256. The initial pilot [#613713](https://greasyfork.org/scripts/613713) and other prior user/controlled-test exceptions apply only to those releases; none is a reusable manager PASS. Registering a localized Markdown path does not assert that the live locale sync setting has been configured.

The GitHub draft does not modify the current Greasy Fork listing, the stable branch, main, account settings, or any existing development PR.

## Reviewed flow

1. Develop on a development branch. Run the script-specific checks, then install the exact candidate in a legitimate userscript manager in a disposable profile. Verify installation, enabled behavior, disabling plus reload, normal restoration, metadata and absence of unintended account actions. Keep evidence with the reviewed source; do not record a PASS for an unavailable or blocked test.
2. Add a new path to [registry.json](registry.json) only after explicit review. Non-null Greasy Fork listing IDs must be unique. Each path must be an exact regular userscript `.js` file; archives, literal incoming directories, paths outside the five script categories, unknown paths, symlinks and executable blobs are rejected. A new unlisted script can use `greasyForkId: null` until its first manually verified import.
3. Save an exact proof JSON in `evidence/<name>.json` and record its SHA-256 in [promotion.json](promotion.json). Proof schema:

   | Field | Requirement |
   | --- | --- |
   | schema | 1 |
   | sourcePath | Exact registered source path |
   | version | Exact numeric x.y.z metadata version |
   | sourceSha256 | SHA-256 of the candidate bytes |
   | result | PASS, only after real manager checks pass |
   | browser, manager | Names and actual versions |
   | testedAt, evidenceReference | Actual timestamp and location of reviewable evidence |
   | checks | installed, enabled, disabledReload, restored, metadataVerified, noAccountSideEffects: all true |

   The release plan uses `schema: 1`, `tag` (exact batch tag), and `scripts` entries with `path`, `version`, `sha256`, `evidencePath`, and `evidenceSha256`. No example claims or fabricated evidence are seeded. The validator checks identity/integrity/completeness, **not the truth of human test claims**; reviewers must inspect real evidence. Sources need explicit GPL-3.0 metadata, and any explicit update/download URLs must point only to their own exact stable path (or be omitted). Future pilot updates must meet this rule too.
4. Review the plan and source together on main. Only a maintainer-approved protected **published, non-prerelease release** tagged `greasyfork-vX.Y.Z` is eligible. This tag identifies a release batch, not every individual script version. The source commit must be an ancestor of main. The workflow also requires repository variables `GREASYFORK_STABLE_PROMOTION_ENABLED=true`, `GREASYFORK_APPROVED_RELEASE_TAG` and `GREASYFORK_APPROVED_RELEASE_SHA` matching the exact selected tag and full commit. Set the latter two before publishing the approved release, then clear them when verified. The job is eligible only on the original first attempt; a manual rerun of an older release cannot publish, even after enabling these variables. **Do not set it until the workflow has been reviewed, the matching tag protection/ruleset and stable branch operation are verified, and the owner explicitly enables it.** No variable, protections, or settings are changed by this draft. A repository with strict branch restrictions may refuse the push; do not weaken them to bypass a refusal.
5. The workflow runs read-only fixture tests first. Pull requests and manual runs cannot publish. The promotion job alone uses the built-in GitHub Actions `GITHUB_TOKEN` with `contents: write`, and only on the gated release event. It runs a dry-run then creates one local commit from the existing stable tree with only vetted blobs, and requests one ordinary fast-forward push. If stable moves concurrently, push fails; there is no force push, branch reset, merge to main, or Greasy Fork token. Existing unrelated stable paths remain intact.
6. Review the workflow result and exact stable source hash/version plus any changed additional-info Markdown. The repository's existing Greasy Fork push webhook can ingest configured stable raw source and additional-info URLs. Periodic sync is an alternative where configured. Verify each script's actual store version and sync status; periodic sync is not instantaneous and an individual result is not guaranteed. **A new script still requires its first manual Greasy Fork import and configuration of its own stable URL.** Later updates can flow through GitHub without repeated manual uploads. The webhook was configured separately; this change does not alter it or assert a first automated release succeeded.


## Additional-info Markdown / Ek açıklama eşitlemesi

Greasy Fork supports separate URLs for localized additional info; the push webhook matches each configured URL independently to changed repository files ([upstream webhook source](https://github.com/greasyfork-org/greasyfork/blob/main/app/controllers/concerns/webhooks.rb)). It is possible for the store to accept code and reject a description separately, so GitHub's atomic commit is not a claim of an atomic store update.

- Each registered script may have an `additionalInfo` array of exact Markdown sibling paths and locales. The existing twenty-eight registrations use their committed public files (54 Markdown mappings). The six independently authored listings use their separate distribution directories and README.TR.md / README.md; the original historical source paths remain untouched. English and Turkish have separate `efem360.readme.md` and `efem360.readme.tr.md` paths where applicable; PiP and Wallpaper use a bilingual `README.md` for the default additional-info field. Do not infer live configured locale settings from these records.
- A maintainer must configure the appropriate stable raw URL(s) in the actual script's **Source syncing → Additional info**, choosing Markdown and corresponding locale/default, once. A new script still requires its first manual import and the individual URL setup. Verify the correct target ID and displayed content afterward. The webhook needs no new store secret in this repository.
- For each script included in a reviewed release plan, include every registered document in `additionalInfo` with exact `path`, `sha256` (candidate bytes) and `previousSha256` (exact current stable bytes, or JSON null only for a new file). Even unchanged docs need their matching hashes; only changed docs are placed into the single stable commit. The validator will reject unknown, cross-directory, duplicate, invalid-UTF-8, oversized, symlink, executable or stale-baseline paths. Registered docs must be permitted Markdown filename forms in the exact script directory. Review the actual content and any embedded links before approval.
- The same script version increase and real manager proof remain required. The conservative flow does not allow a docs-only plan to bypass them. No implicit file discovery, whole-directory copy, doc deletion, source overwrite or extra push is allowed.
- A successful webhook HTTP response alone does not prove that every locale or script was synchronized. Check each listing's real version, per-locale rendered additional info and sync status; report failures without repeating mutations or overwriting existing content.

Example plan fragment (placeholders only, not evidence or a real release):

```json
{
  "path": "<registered-script-path>",
  "version": "<new-numeric-version>",
  "sha256": "<script-bytes-sha256>",
  "evidencePath": "<real-manager-evidence-path>",
  "evidenceSha256": "<real-evidence-sha256>",
  "additionalInfo": [
    {
      "path": "<registered-markdown-path>",
      "sha256": "<candidate-markdown-sha256>",
      "previousSha256": "<exact-stable-markdown-sha256>"
    }
  ]
}
```

TR: Mağazadaki ek açıklama eşitlemesi her dil için bir kez, o betiğin kendi kararlı Markdown URL'sine bağlanır. Sonraki onaylı sürümün betiği ve değişen açıklamaları aynı Git commit'ine alınır; sürüm artışı, gerçek manager kanıtı ve mevcut korumalı etiket/onay koşulları aynen kalır. Her dilin ve mağaza sürümünün gerçek sonucunu ayrı doğrulayın. İlk mağaza aktarımı ve henüz ayarlanmamış diller otomatik olarak kurulmaz.

## Local validation, no publication

```sh
python3 -m unittest discover -s tests -p test_greasyfork_promotion.py -v
python3 scripts/promote_greasyfork.py --source <full-release-commit> --stable <full-stable-commit> --tag greasyfork-vX.Y.Z
```

The second command defaults to a non-mutating dry run and requires an actual local tag and nonempty, reviewed release plan. The optional `--apply` writes a local Git commit object only; it never changes a branch or pushes. The current plan is intentionally empty and rejected.

## Türkçe özeti

Bu altyapı yeni mağaza yayını veya gerçek yönetici testi değildir. On sekiz mevcut mağaza kaydının kesin sürüm ve kaynak özeti korunur; ilk yayın onayları ilerideki hiçbir sürüm veya yeni betik için test muafiyeti taşımaz. Geliştirme dalından otomatik mağaza yayını yapılmaz.

Gerçek yönetici testini geçen kesin dosya yolu, sürüm ve SHA-256 ile kanıt kaydı onaylanır. İncelenen plan main'e alınmadan ve korumalı yayımlanmış `greasyfork-vX.Y.Z` release etiketi olmadan kararlı dal ilerlemez. Ek olarak sahibi `GREASYFORK_STABLE_PROMOTION_ENABLED=true`, tam onaylı etiketi `GREASYFORK_APPROVED_RELEASE_TAG` ve tam commit özetini `GREASYFORK_APPROVED_RELEASE_SHA` değişkenlerinde yayımdan önce belirlemelidir. Sonuç doğrulanınca iki onay değişkeni temizlenir. Yalnız ilk çalışma kabul edilir; eski release yeniden çalıştırılarak yayın yapılamaz. Bu taslak ayarları değiştirmez. GitHub'ın kendi dar kapsamlı iş akışı anahtarı kullanılır, mağaza parolası/anahtarı gerekmez.

Yalnız onaylı dosyalar aynı kararlı yollarına tek Git commit'iyle taşınır. Eski/tekrar kullanılan sürümler, belirsiz kaynaklar, arşivler, hatalı özetler ve eksik yönetici kanıtı reddedilir. Diğer kararlı dosyalar korunur; force push yoktur. İlk içe aktarım ve her betiğin kararlı URL eşitlemesi Greasy Fork'ta ayrıca doğrulanmalıdır. Sonraki onaylı güncellemeler periyodik eşitleme ile GitHub'dan gelebilir. Yeni betiğin ilk mağaza kaydı otomatik oluşturulmaz.

Resmî kaynaklar: [Greasy Fork sync/API](https://greasyfork.org/en/help/api), [metadata](https://greasyfork.org/en/help/meta-keys), [GitHub release events](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#release), [token permissions](https://docs.github.com/en/actions/security-guides/automatic-token-authentication).

## 2026-12-31 21:12 TSİ — 30 public listings

Two distinct original utility releases (#614053 Music sleep timer and #614054 local selected-text translator), both first imported from approved stable 600aa3dfc9bef8507092d03eef0bbb9525d47302, with automatic code and EN/TR Markdown synchronization. Chrome fixture 53014458719 passed 19 controlled checks (mock media and Translator model; real userscript-manager and live-site acceptance remain separate). No historical source file was overwritten. The guarded future promotion workflow and plan are unchanged.

## 2026-12-31 21:17 TSİ — 34 public listings

Four additional independent tools (#614055 public GitHub Markdown outline, #614056 public GitHub release asset links, #614057 MDN code wrap, #614058 Wikipedia citation navigator) imported from stable 4a351c464a9bb19d962f143cfcfa6e6677e8166a and synchronized with both languages. Exact PR31 b37005425d92e547594f1bb80d544c1c3078d256, native controlled Chrome 39/39 (53015300386 and 53015307711), no actual manager or live-site PASS. All prior30 entries and historical source files preserved; future guarded promotion remains unchanged.

## 2026-12-31 — 50 public listings

Sixteen separately authored useful local tools were verified as distinct public listings #614068–#614083. Stable head 4863ab63018b854dc4c8e1c26ea9ccd83cdd17c8; existing 34 unchanged. Controlled native Google Chrome fixtures: 24/24 (53032195872), 21/21 (53032604549), 38/38 (53032904719), 25/25 (53032951300), total 108/108; not live-site or userscript-manager acceptance. Source syncing set to automatic; bilingual documentation paths are registered, actual description synchronization recorded separately. No old sources overwritten or withdrawn. Future guarded promotion remains unchanged.

All 16 new listings subsequently rendered both Turkish and English description headings after successful explicit source synchronization using the reviewed sibling README.BILINGUAL.md. Both language-specific Markdown files remain versioned separately. The individual second-locale field was unavailable via the normal UI, so the single default bilingual file is the proven actual live mapping. Stable docs head da5b575d5cf44a279817a1170514e4c1755ace32; no script bytes changed. Public profile count and bio both verified 50.
