# taotao.se

Taotao 的个人内容中枢：Astro 静态网站，部署在 GitHub Pages，域名 taotao.se。

## 一次性上线（约 1–2 小时）

### 1. 注册域名
到 [internetstiftelsen.se](https://internetstiftelsen.se/en/search-domain/) 查询 `taotao.se` 是否可用，再通过任一 .se 注册商（如 Loopia、Cloudflare）注册。
如果已经被人注册：改用其他域名，然后修改 3 处：`astro.config.mjs` 的 `site`、`src/site.config.ts` 的 `url`、`public/CNAME`。

### 2. 建 GitHub 仓库
1. 注册 / 登录 github.com
2. New repository，名称 `taotao-se`，选 **Public**，不要勾选 README
3. 把这个文件夹的全部内容上传（网页上 "uploading an existing file"，拖进去即可；不要上传 `node_modules`）

### 3. 打开 GitHub Pages
仓库 → Settings → Pages → Source 选 **GitHub Actions**。
之后每次提交，`.github/workflows/deploy.yml` 都会自动构建并发布（Actions 标签页可以看进度，1–2 分钟）。

### 4. 绑定域名
在域名注册商的 DNS 设置里添加：

| 类型 | 名称 | 值 |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | 你的GitHub用户名.github.io |

然后 Settings → Pages → Custom domain 填 `taotao.se`，等 DNS 生效后勾选 **Enforce HTTPS**。（以 GitHub 官方文档的最新 IP 为准。）

### 5. 让搜索引擎和 AI 找到你
- [Google Search Console](https://search.google.com/search-console)：添加 taotao.se，提交 `https://taotao.se/sitemap-index.xml`
- [Bing Webmaster Tools](https://www.bing.com/webmasters)：可直接从 Google 导入
- 在 LinkedIn 个人资料的 Website 栏填上 taotao.se
- 把 LinkedIn 主页链接填进 `src/site.config.ts` 的 `sameAs`

## 以后每发一篇文章（约 5 分钟）

1. 在 `src/content/writing/en/` 新建 `你的文章名.md`（中文版放 `zh/`，文件名相同）
2. 顶部写好信息块（照抄已有文章改就行）：

```md
---
title: "标题"
description: "一两句话摘要，会显示在列表和搜索结果里"
pubDate: 2026-12-05
updatedDate: 2026-12-10   # 可选，修改过文章时填
pillar: ai-transformation # ai-transformation / observations / ideas
tags: [GenAI, Production]
translationKey: same-key-for-en-and-zh  # 中英文版用同一个值，自动互相关联
draft: false              # true = 先不发布
---
```
3. 在 GitHub 网页上上传或直接新建这个文件 → Commit → 自动上线

## 已内置的 GEO / SEO
- 每页 JSON-LD：Person（身份）、WebSite、Article（作者、发布/更新日期）、BreadcrumbList
- 中英文 hreflang 互链、canonical
- `/sitemap-index.xml`、`/rss.xml`、`/robots.txt`（对 AI 爬虫开放）
- `/llms.txt`：给 AI 的全站内容地图，每次部署自动更新
- 字体本地托管（不向 Google 传数据，符合 GDPR），无 cookie

## 本地预览（可选）
需要 Node.js 22：`npm install`，然后 `npm run dev`，打开 http://localhost:4321

## 结构
```
src/site.config.ts        名字、简介、链接、三个栏目
src/content/writing/en|zh  文章
src/pages/                 页面（首页、文章、栏目、关于、llms.txt…）
src/styles/global.css      全部样式
```
