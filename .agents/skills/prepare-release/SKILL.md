---
name: prepare-release
description: >-
    Prepare the `Publish vX.Y.Z` commit for @perfective/eslint-config
    (version bump, CHANGELOG.adoc, MIGRATION_GUIDE.adoc, README updates, ROADMAP.adoc)
    from the commits since the last release.
    Use when the maintainer asks for a local release commit,
    and when the Publish PR workflow asks for the release files.
    On GitHub, a release issue titled `Release @perfective/eslint-config vX.Y.Z`
    starts publish-pr.yaml, which calls reusable-publish-pr.yaml,
    including a later fix on the existing publish branch.
    This skill opens the pull request only in a local run.
    It never tags, releases, or publishes.
---

# Prepare a release

Use this skill when the maintainer asks for a local release commit.
The Publish PR workflow also follows this skill for the release files.
This skill opens the pull request only in a local run.
In CI, the workflow prompt owns the commit and the pull request.

The maintainer merges the pull request, signs the tag, creates the GitHub Release, and publishes.
Never run `git tag`, `gh release create`, or `npm publish`, and never push to `main`.

Start from the current `main`, so the release covers every merged change.
A local run makes one `Publish vX.Y.Z` commit on a `publish-vX.Y.Z` branch from `main`.
Do not use a `feature/` name for that branch.
The workflows find a Publish PR from the `publish-vX.Y.Z` name.

On GitHub, the release process is different:

- A release issue is an open issue titled `Release @perfective/eslint-config vX.Y.Z` with the `release` label.
- When the maintainer adds the `claude` label, `.github/workflows/publish-pr.yaml` runs.
  It calls `reusable-publish-pr.yaml` of `perfective/ts.build`.
- On that run, follow this skill for `CHANGELOG.adoc`, `MIGRATION_GUIDE.adoc`,
  `README.adoc`, `README.md`, `ROADMAP.adoc`,
  and the other release files that the Release process in `AGENTS.md` permits.
  The workflow sets the version in `package.json` and `package-lock.json`.
  Its prompt owns the commit and the pull request.
  Do not run `git commit` or `git push` there.
  Do not open the pull request from this skill: the workflow gives the command.
- To continue on an existing `publish-vX.Y.Z` branch, the maintainer does one of these steps:
    - Remove the `claude` label from the release issue, and then add it again.
    - Post `@claude` on the Publish PR.

    Then the workflow adds a fix commit to that PR.

- The general Claude workflow skips the release issue and the Publish PR.
  A release request that is not a release issue
  (an issue that asks for the next release, labeled `claude`)
  still runs in the general Claude workflow, on `feature/issue-<number>-...`.

The maintainer signs and pushes the tag, then creates the GitHub Release manually.
`publish.yaml` publishes the package when that signed `v*` tag is pushed.
It does not create the GitHub Release.

## 1. Collect the changes

The last release is the previous tag.
`npm version` does not create a tag, so do not read that tag from `package.json`
after this release's version is already written there.

In the Publish PR workflow, `publish-pr.yaml` sets `package.json` to the new version before this skill runs.
On a local run, use the same tag.
The last release is:

```bash
git describe --tags --abbrev=0 --match 'v*'
```

Use the version in `package.json` (tag `v<version>`) only when step 3 still has to set it.
Then `package.json` is still the last release, and that tag is the same one.

```bash
git log --reverse --format='%h %s%n%b' <last-tag>..HEAD
```

Group the commits:

- dependency updates (`Patch` / `Update` / `Upgrade`) with their rule changes from the commit bodies;
- configuration changes (rules enabled, disabled, removed, severity changes);
- API changes (exports, function signatures, sub-paths);
- documentation and tooling changes (CHANGELOG only when relevant to consumers);
- npm dist-tag changes.

Leave out CI, workflow, Renovate, and `AGENTS.md` changes.
Keep an npm dist-tag change: it is consumer-relevant
(for example, a legacy line uses `lts-*` instead of `backport-X.Y`).
When there are no consumer-relevant changes since the last release, stop: **NEEDS HUMAN**.

## 2. Choose the version

While on `v0`:

- **minor** (`v0.X+1.0`) if anything can break a consumer's lint run or build:
  a newly enabled error rule, a stricter option, a peer dependency major or a new peer dependency,
  a changed or removed export, or a dropped Node.js/TypeScript version;
- **patch** (`v0.X.Y+1`) otherwise (fixes, warnings only fixable automatically, docs).

When the maintainer already named the version, use that version.
When unsure, choose minor and say why in the report.

## 3. Update the version

The release commit from this skill does not change dependencies:
dependency updates land before it, one per commit, through the `update-dependency` skill.
When `npm outdated` shows pending updates, list them in the report; they do not block the release.

Skip this step when `package.json` already has the new version.
`publish-pr.yaml` sets the version in `package.json` and `package-lock.json` before Claude starts.
In that case, do not change `package.json` or `package-lock.json` again.

Otherwise, set the version in `package.json` and in both version fields of `package-lock.json`
(the root `version` and `packages[""].version`).
Locally, `npm version <version> --no-git-tag-version` does the same.
Do not run `npm update` or `npm install`:
the Publish commit ships the lockfile that was reviewed on `main`.

Check that `peerDependencies` ranges match the installed `devDependencies` versions;
a mismatch is **NEEDS HUMAN** (it needs its own commit before the release).

## 4. Write the CHANGELOG

Add a `== vX.Y.Z` section at the top of `CHANGELOG.adoc`, following the existing sections
and "CHANGELOG and MIGRATION_GUIDE phrasing" in `.agents/skills/update-dependency/references/decisions.md`:

- past tense, one bullet per dependency (``* Updated `x` to `1.2.3`:``),
  nested bullets per rule change, with rule links;
- API changes and notable configuration changes as their own bullets;
- only consumer-relevant changes (not pure infrastructure);
- two blank lines between versions.

Add any missing link attributes to the header of the file.

## 5. Write the migration guide (minor versions)

Add a `== From vA.B.0 to vX.Y.0` section at the top of `MIGRATION_GUIDE.adoc`:

- "_Disable and gradually enable new rules_" with an `eslint.config.js` example
  that sets every newly enabled rule to `'off'`, grouped by plugin;
- a step with before/after code for each API change.

For a patch version, change `MIGRATION_GUIDE.adoc` only when there is a migration.

## 6. Update the READMEs

Apply pending README changes that the commits since the last tag address
(setup, exports, optional plugins, and peer dependency ranges)
to both `README.adoc` and `README.md`, and keep the two in sync,
so that `main` matches the published package once the release pull request is merged.
Use semantic line breaks.
Leave a README as it is when nothing applies.

## 7. Update the roadmap

Remove the `ROADMAP.adoc` items this release delivered.
Leave the file unchanged when nothing in it was delivered.

## 8. Verify and commit

```bash
npm run lint
npm run lint:build
npm test
npm run test:build
npm run dist
```

The `Publish vX.Y.Z` commit changes only these files:
`package.json`, `package-lock.json`, `CHANGELOG.adoc`, `MIGRATION_GUIDE.adoc`,
`README.adoc`, `README.md`, and `ROADMAP.adoc`.
The commit body lists the version and why it was chosen.
That list is the same as the Release process in `AGENTS.md`.

In a local run, commit those files as `Publish vX.Y.Z`.
In the Publish PR workflow, do not commit in this step:
the workflow prompt commits with the signed-commit tool.
In the general `Claude` workflow, commit through the signed-commit tool.

## 9. Open the release pull request

Open the pull request only in a local run.
In CI, `publish-pr.yaml` gives the pull request command, so do not open it from this skill.
On a release request in the general `Claude` workflow, that workflow's prompt opens the pull request.

For a local run, open a pull request from `publish-vX.Y.Z` to `main` (not a draft):

```bash
gh pr create --base main --title 'Publish vX.Y.Z' --body '...'
```

The body:

- links the issue (`Closes #<number>`), when there is one;
- states the version and why it was chosen (minor or patch);
- summarizes the release: the dependency updates, rule changes, and API changes from the CHANGELOG section;
- lists the **NEEDS HUMAN** items (pending dependency updates, unclear version choice, missing information);
- lists the maintainer's next steps (below).

Add `help wanted` when there are **NEEDS HUMAN** items (see "The `help wanted` label" in `AGENTS.md`).
An agent that may not push or open pull requests (for example, a local agent)
commits on its branch and reports the same body instead.

Stop after opening the pull request. Do not tag, create a GitHub Release, or publish to npm.
The maintainer reviews the release pull request;
follow-up requests come with `@claude` on the pull request.

The maintainer's next steps:

1. Review the release pull request and wait for CI.
   When other pull requests merge into `main` first,
   update the branch and ask `@claude` on the pull request to add their changes to the release.
2. Squash-merge it with the title `Publish vX.Y.Z`.
3. Tag the merged commit on `main`: `git tag -s vX.Y.Z` and push the tag.
   `publish.yaml` publishes `@perfective/eslint-config` from that signed tag push
   (`npm publish --provenance --ignore-scripts ./dist`, dist-tag `latest`, `lts-*`, or `next`).
4. Create the GitHub Release manually from the signed tag.
   The workflow does not create it.
