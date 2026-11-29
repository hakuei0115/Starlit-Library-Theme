# Upgrading

**English** | [繁體中文](UPGRADING.zh-TW.md)

Your site is a copy of this theme, so upgrading means bringing the theme's changes into your copy with Git. Read the [changelog](CHANGELOG.md) for the new version first.

> **On 0.1.0?** Don't merge. See [From 0.1.0](#from-010).

## Keep upgrades easy

Conflicts happen where you and the theme changed the same lines. These are the places meant for your changes:

| Yours | Notes |
|---|---|
| `src/content/blog/`, `src/content/pages/` | Your posts and About page |
| `src/site.config.ts` | Your settings. New versions may add settings here, so merge the changes rather than keeping your whole file |
| `src/assets/brand/`, `public/` | Your images and static files. Images with new file names never conflict |
| `src/styles/tokens.css` | Colors, spacing and radii |
| `astro.config.mjs` | Only if you set `site` or add plugins |
| `README.md`, `.github/` | Replace or delete freely |

Editing components, layouts or pages is fine, but expect to resolve conflicts in them.

## Before you start

1. Commit your work. `git status` should show nothing to commit.
2. Create a branch, so your live site is untouched until you are happy:

   ```sh
   git switch -c upgrade
   ```

3. Check which kind of copy you have:
   - You ran `git clone` (or forked the repository) and kept its history: follow [With the theme's history](#with-the-themes-history).
   - You downloaded a ZIP, used a template tool or started a new history: follow [Without the theme's history](#without-the-themes-history).

In the commands below, replace `vX.Y.Z` with the version you are upgrading to, such as a tag listed on the [releases page](https://github.com/hakuei0115/Starlit-Library-Theme/releases).

## With the theme's history

### 1. Add the theme as `upstream` (once)

Run `git remote -v`. If `origin` still points to this theme, rename it, then add your own repository:

```sh
git remote rename origin upstream
git remote add origin <your-repository-url>
git push -u origin main
```

The last command makes your `main` branch follow your repository instead of the theme.

If `origin` is already your own repository:

```sh
git remote add upstream https://github.com/hakuei0115/Starlit-Library-Theme.git
```

### 2. Merge the new version

```sh
git fetch upstream --tags
git merge --no-commit --no-ff vX.Y.Z
```

`--no-commit` stops before the merge commit, so you can check the result even when there are no conflicts. `git merge --abort` cancels the whole merge.

### 3. Review the result

**New sample posts.** The theme may add files you don't want on your site. List what was added:

```sh
git diff --cached --name-status --diff-filter=A
```

Remove unwanted ones with `git rm -f <file>`.

**Conflicts.** `git status` lists them under "Unmerged paths":

| Situation | What to do |
|---|---|
| A file you deleted (such as a sample post) was changed by the theme | `git rm <file>` keeps it deleted |
| You want your version of a whole file (such as `README.md` or your About page) | `git checkout HEAD -- <file>` |
| You deleted `.github/` | `git rm -rf .github` |
| `src/site.config.ts`, `astro.config.mjs`, `package.json`, components or styles | Edit the file: keep your values, add the theme's new lines, remove the `<<<<<<<`, `=======` and `>>>>>>>` markers, then `git add <file>` |
| `package-lock.json` | Resolve `package.json` first, then `git checkout vX.Y.Z -- package-lock.json`. `npm install` below adds your own packages back |

Then [check the site](#check-the-site) and commit:

```sh
git add -A
git commit
```

## Without the theme's history

Git can't merge two unrelated histories cleanly, so apply the difference between two theme versions instead.

Find the version your copy is based on (`version` in `package.json`, unless you changed it), written below as `vOLD`.

```sh
git remote add upstream https://github.com/hakuei0115/Starlit-Library-Theme.git   # once
git fetch upstream --tags
git diff --binary vOLD vX.Y.Z -- . \
  ':(exclude)src/content/blog' ':(exclude)src/content/pages' \
  ':(exclude)README*' ':(exclude).github' ':(exclude)docs' \
  | git apply --3way
```

- Your posts, About page, READMEs and `.github/` are left alone.
- If the command stops with `does not exist in index`, the theme changed a file you deleted. Nothing has been applied. Add `':(exclude)path/to/file'` to the command and run it again.
- If it reports conflicts, edit those files, remove the conflict markers and `git add` them. For `package-lock.json`, use the command in the table above.

Then [check the site](#check-the-site) and commit.

## Check the site

```sh
npm install
npx astro check
npm run build
npm run preview
```

`astro check` points out settings that are missing or renamed in `src/site.config.ts`. Look through the home page, an article and the About page, then merge the `upgrade` branch into `main`:

```sh
git switch main
git merge upgrade
```

## From 0.1.0

`v0.1.0` was an early snapshot without `src/site.config.ts`, and most components have changed since. Starting from a fresh copy is simpler than merging:

1. Clone the new version into a new folder (see [Quick start](README.md#quick-start)).
2. Replace the sample posts in `src/content/blog/` with yours. The front matter fields are the same.
3. Move your name, navigation and other wording into `src/site.config.ts`, and your About page text into `src/content/pages/about.md`.
4. Copy your images and other static files, and update the paths in `src/site.config.ts`.
5. Read the 0.2.0 [upgrade notes](CHANGELOG.md#upgrading-from-010), then [check the site](#check-the-site).
