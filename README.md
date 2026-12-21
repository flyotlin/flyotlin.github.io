# Poru's blog

個人部落格使用 Docusaurus Classic、Space Mono 和系統繁中無襯線字型。文章及原有附件由 Hugo 站遷入，支援亮色與暗色，對外文章網址沿用 `/posts/<slug>/`。

## 在本機預覽

使用 Node.js 22 或更新版。

```sh
npm ci
npm run build
npm run serve
```

預設位址為 `http://localhost:3000`。編輯樣式和文章可以用 `npm start` 即時預覽。全文搜尋索引、RSS 和純文字檔由正式建置產生。

文章放在 `content/posts/`。新 Markdown 檔請提供 `title`、`date` 和 `slug`。日期使用含時區的 ISO 格式，歸檔熱力圖會用文章的原始日期。設定 `draft: true` 可保留草稿。既有草稿繼續放在 `content/draft/`。

```yaml
---
title: "文章標題"
date: "2026-12-21T20:00:00+08:00"
slug: example-post
tags: [tech]
---
```

`npm run build` 會同時輸出 `/index.xml`、`/txt/`、逐篇 `.txt` 和 `/llms.txt`。搜尋索引在 GitHub Pages 上直接由瀏覽器查詢。

GitHub Pages 使用 GitHub Actions 作為發布來源。PR 會執行建置，推送至 `master` 時會透過 Pages 部署 `build/`。

## 內容使用政策

歡迎閱讀、分享原文連結及依條件非商業全文轉載。完整條件和 AI 使用聲明請見[內容使用政策](./COPYRIGHT.md)。
