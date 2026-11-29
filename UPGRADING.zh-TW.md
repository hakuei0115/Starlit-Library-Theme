# 升級指南

[English](UPGRADING.md) | **繁體中文**

你的網站是這個主題的一份副本，升級就是用 Git 把主題的變更帶進你的副本。請先閱讀新版本的 [CHANGELOG](CHANGELOG.md)（英文）。

> **目前是 0.1.0？** 請不要直接合併，改看[從 0.1.0 升級](#從-010-升級)。

## 讓升級更輕鬆

你和主題改到同一段內容時就會發生衝突。以下是預期讓你修改的地方：

| 屬於你的部分 | 說明 |
|---|---|
| `src/content/blog/`、`src/content/pages/` | 你的文章與關於頁 |
| `src/site.config.ts` | 你的設定。新版本可能在這裡增加設定項，請合併變更，不要整份保留自己的版本 |
| `src/assets/brand/`、`public/` | 你的圖片與靜態檔案。用新檔名放的圖片不會衝突 |
| `src/styles/tokens.css` | 顏色、間距、圓角 |
| `astro.config.mjs` | 只有在你設定 `site` 或加入外掛時需要修改 |
| `README.md`、`README.zh-TW.md`、`.github/` | 可自由替換或刪除 |

修改元件、版型或頁面也沒問題，只是升級時要自己解決這些檔案的衝突。

## 開始之前

1. 先提交你的修改，讓 `git status` 沒有待提交的內容。
2. 建立分支，確認沒問題前不影響正式網站：

   ```sh
   git switch -c upgrade
   ```

3. 確認你的副本屬於哪一種：
   - 用 `git clone`（或 fork）取得，且保留了原本的歷史：看[保留主題歷史](#保留主題歷史)。
   - 下載 ZIP、用範本工具建立，或重新開始了一份歷史：看[沒有主題歷史](#沒有主題歷史)。

以下指令中的 `vX.Y.Z` 請換成要升級到的版本，也就是 [Releases 頁面](https://github.com/hakuei0115/Starlit-Library-Theme/releases)列出的 tag。

## 保留主題歷史

### 1. 把主題設為 `upstream`（只需一次）

執行 `git remote -v`。如果 `origin` 仍指向這個主題，先改名，再加入你自己的儲存庫：

```sh
git remote rename origin upstream
git remote add origin <你的儲存庫網址>
git push -u origin main
```

最後一行讓你的 `main` 分支改為追蹤你自己的儲存庫。

如果 `origin` 已經是你自己的儲存庫：

```sh
git remote add upstream https://github.com/hakuei0115/Starlit-Library-Theme.git
```

### 2. 合併新版本

```sh
git fetch upstream --tags
git merge --no-commit --no-ff vX.Y.Z
```

`--no-commit` 會停在建立合併提交之前，即使沒有衝突也能先檢查結果。要放棄整次合併，執行 `git merge --abort`。

### 3. 檢查結果

**新的範例文章。** 主題可能加入你不想放上網站的檔案。列出新增的檔案：

```sh
git diff --cached --name-status --diff-filter=A
```

不需要的用 `git rm -f <檔案>` 移除。

**衝突。** `git status` 會列在「Unmerged paths」底下：

| 情況 | 處理方式 |
|---|---|
| 你刪掉的檔案（例如範例文章）被主題修改了 | `git rm <檔案>`，維持刪除 |
| 整個檔案要用你的版本（例如 `README.md` 或關於頁） | `git checkout HEAD -- <檔案>` |
| 你刪掉了 `.github/` | `git rm -rf .github` |
| `src/site.config.ts`、`astro.config.mjs`、`package.json`、元件或樣式 | 編輯檔案：保留你的值、加入主題的新內容、刪掉 `<<<<<<<`、`=======`、`>>>>>>>` 標記，再 `git add <檔案>` |
| `package-lock.json` | 先解決 `package.json`，再執行 `git checkout vX.Y.Z -- package-lock.json`。之後的 `npm install` 會補回你自己加的套件 |

接著[檢查網站](#檢查網站)，然後提交：

```sh
git add -A
git commit
```

## 沒有主題歷史

兩份沒有共同歷史的專案無法順利合併，請改為套用主題兩個版本之間的差異。

先確認你的副本以哪個版本為基礎（`package.json` 的 `version`，如果你沒改過它），以下寫作 `vOLD`。

```sh
git remote add upstream https://github.com/hakuei0115/Starlit-Library-Theme.git   # 只需一次
git fetch upstream --tags
git diff --binary vOLD vX.Y.Z -- . \
  ':(exclude)src/content/blog' ':(exclude)src/content/pages' \
  ':(exclude)README*' ':(exclude).github' ':(exclude)docs' \
  | git apply --3way
```

- 你的文章、關於頁、README 和 `.github/` 不會被更動。
- 如果指令停在 `does not exist in index`，代表主題修改了你刪掉的檔案，此時什麼都沒有套用。在指令中加上 `':(exclude)檔案路徑'` 後重新執行。
- 如果回報衝突，編輯那些檔案、刪掉衝突標記後 `git add`。`package-lock.json` 用上方表格的指令處理。

接著[檢查網站](#檢查網站)，然後提交。

## 檢查網站

```sh
npm install
npx astro check
npm run build
npm run preview
```

`astro check` 會指出 `src/site.config.ts` 裡缺少或改名的設定。看過首頁、一篇文章和關於頁後，把 `upgrade` 分支合併回 `main`：

```sh
git switch main
git merge upgrade
```

## 從 0.1.0 升級

`v0.1.0` 是早期版本，還沒有 `src/site.config.ts`，之後大部分元件都改過了。從全新的副本開始會比合併簡單：

1. 把新版本 clone 到新資料夾（見[快速開始](README.zh-TW.md#快速開始)）。
2. 用你的文章取代 `src/content/blog/` 裡的範例文章。front matter 欄位沒有改變。
3. 把站名、導覽和其他文案搬到 `src/site.config.ts`，關於頁內容搬到 `src/content/pages/about.md`。
4. 複製你的圖片與其他靜態檔案，並更新 `src/site.config.ts` 裡的路徑。
5. 閱讀 0.2.0 的[升級注意事項](CHANGELOG.md#upgrading-from-010)，再[檢查網站](#檢查網站)。
