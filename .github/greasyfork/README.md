# Greasy Fork stable promotion / Kararlı yayın akışı

## Scope

This is a **disabled-by-default** infrastructure candidate, not an active publication or a general permission to distribute scripts. The existing pilot (Greasy Fork [#613713](https://greasyfork.org/scripts/613713), version 1.0.1) is registered with its exact existing source path and SHA-256. Its controlled-test exception applies only to that historical release. The pilot source remains unchanged; the exception cannot approve future updates or any other script.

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
6. Review the workflow result and exact stable source hash/version. For the existing pilot, the already configured Greasy Fork periodic sync may ingest updates from its known stable raw URL. Verify each script's actual store version and sync status; periodic sync is not instantaneous and an individual result is not guaranteed. **A new script still requires its first manual Greasy Fork import and configuration of its own stable URL.** Later updates can flow through GitHub without repeated manual uploads. This draft does not connect or change Greasy Fork, establish a webhook, or assert a first automated release succeeded.

## Local validation, no publication

```sh
python3 -m unittest discover -s tests -p test_greasyfork_promotion.py -v
python3 scripts/promote_greasyfork.py --source <full-release-commit> --stable <full-stable-commit> --tag greasyfork-vX.Y.Z
```

The second command defaults to a non-mutating dry run and requires an actual local tag and nonempty, reviewed release plan. The optional `--apply` writes a local Git commit object only; it never changes a branch or pushes. The current plan is intentionally empty and rejected.

## Türkçe özeti

Bu taslak ilk yayın veya gerçek yönetici testi değildir. İlk pilot #613713 ve mevcut 1.0.1 kaynak özeti korunur; ilerideki hiçbir sürüm veya yeni betik için test muafiyeti taşımaz. Geliştirme dalından otomatik mağaza yayını yapılmaz.

Gerçek yönetici testini geçen kesin dosya yolu, sürüm ve SHA-256 ile kanıt kaydı onaylanır. İncelenen plan main'e alınmadan ve korumalı yayımlanmış `greasyfork-vX.Y.Z` release etiketi olmadan kararlı dal ilerlemez. Ek olarak sahibi `GREASYFORK_STABLE_PROMOTION_ENABLED=true`, tam onaylı etiketi `GREASYFORK_APPROVED_RELEASE_TAG` ve tam commit özetini `GREASYFORK_APPROVED_RELEASE_SHA` değişkenlerinde yayımdan önce belirlemelidir. Sonuç doğrulanınca iki onay değişkeni temizlenir. Yalnız ilk çalışma kabul edilir; eski release yeniden çalıştırılarak yayın yapılamaz. Bu taslak ayarları değiştirmez. GitHub'ın kendi dar kapsamlı iş akışı anahtarı kullanılır, mağaza parolası/anahtarı gerekmez.

Yalnız onaylı dosyalar aynı kararlı yollarına tek Git commit'iyle taşınır. Eski/tekrar kullanılan sürümler, belirsiz kaynaklar, arşivler, hatalı özetler ve eksik yönetici kanıtı reddedilir. Diğer kararlı dosyalar korunur; force push yoktur. İlk içe aktarım ve her betiğin kararlı URL eşitlemesi Greasy Fork'ta ayrıca doğrulanmalıdır. Sonraki onaylı güncellemeler periyodik eşitleme ile GitHub'dan gelebilir. Yeni betiğin ilk mağaza kaydı otomatik oluşturulmaz.

Resmî kaynaklar: [Greasy Fork sync/API](https://greasyfork.org/en/help/api), [metadata](https://greasyfork.org/en/help/meta-keys), [GitHub release events](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#release), [token permissions](https://docs.github.com/en/actions/security-guides/automatic-token-authentication).
