---
title: "Synology 實習生活"
date: "2022-12-06T12:00:00+08:00"
slug: "medium-synology"
---

*Software Engineer in Test Intern | 初次實習就上手*

![photo credit: pcmarket](https://miro.medium.com/v2/resize:fit:1400/0*ewCqjL3Uwbcmt2FV.jpg)

*photo credit: pcmarket*

中央資工的必修只有到大三下，沒有必修的大三下可想而知的有非常多空閒時間。

自己應該算是對 coding 滿有興趣，平時也喜歡寫點 side project，但對於畢業後把 coding 當成工作，是否能保持熱情是抱持著疑問的。

另外，也滿想看看實際資訊業界的工作情況，是否如原本想像的一樣爆肝（？

## 1. 實習前 — CV & Interview

預計要大三下開學 (2月) 開始實習，所以大約前一年的 11 月底就開始整理一些資料、寫履歷、投履歷，以及準備面試。

前後包含 Synology 大約投了 2、3 家，也都滿幸運有面試機會。還記得投了 Synology 後大概過了快 2 週才接到 HR 約面試時間的電話，原本還以為沒下聞涼了XD。

素有耳聞 Synology 的魔王白板面試，網路上也都滿多經驗分享，但還是來分享一下自己事前的準備以及 Synology Intern 的面試流程及大致內容。

### a. 面試準備

除了白板題外，也聽說面試過程會問一些 CS 基礎學科的知識。因此除了刷 LeetCode easy + medium 外，也複習了一下資結、演算法、OS、OO、Networking。

![leetcode 刷題人權圖](https://miro.medium.com/v2/resize:fit:1400/1*O7fTvWaTrjHGK2TtIwZD3g.png)

*leetcode 刷題人權圖*

另外，履歷中提到的作品、經歷用到的技術、架構也要熟悉一下。自己放了些 web 相關的 project，所以也複習了一下 javascript、React、Vue，還有容器化技術 (docker) 等等。

### b. 面試

Intern 跟正職一樣也是 3 關白板 + 1 關 HR，不一樣的是面試後幾週才由 HR 電話通知錄取（原本最後一面結束後離開還以為被刷掉了XD）。

面試會先請你自我介紹，問一些基礎知識、之前作品與經驗 warm up 一下，接著再進到白板題。

因為之前做比較多網頁前後端開發，基礎知識方面除了作業系統、資料結構、演算法外，也問了資料庫、網路 OSI 架構、OOP 三大特性，以及 docker 背後的運作原理。

比較特別的是，針對作品面試官都問得滿深入，除了請你解釋一下技術與架構外，甚至會問當初為什麼會這樣選擇、設計，感覺得出 Synology 想找的並不是碼農。

3 關白板或許是因為 for intern，個人覺得難度應該只有 leetcode easy。有印象的是問了「序列中找第 2 小的元素」，解完後也問了一個 follow-up 找第 k 小。

另外，在有點模糊的印象中，有一題描述了一個 project 之間有 dependencies，並且用 linked list 串在一起的情境。根據這個情境，分別要「反序印 projects」、「detect cycles」等等。後來發現這題還滿貼近他們內部開發時，上百個 project 之間 dependencies 所遇到的問題。

## 2. 實習中 — Bug Fixing & Feature Developing

雖然職位名稱是 Software Engineer in Test Intern，但工作內容除了寫測試之外，其實也會幫忙修一些 bug、開發小工具。用到的技能跟 JD 上描述的有 87% 像，可以參考下圖。

![文章插圖](https://miro.medium.com/v2/resize:fit:1400/1*sSGY2w6MeSzC2eOKQi62jw.png)

### a. 實習的工作內容

下面大致列出在實習過程中有做過的東西：
- **WebAPI Integration Test<br />
  **Synology DSM 中的套件大都是用 C/C++ 寫的。針對這些套件，Intern 會先 trace 原始碼，同時透過 DSM web UI 了解套件功能，設計測項，與 project owner 討論，最後再用 Python 實作測項。<br />
  之前沒什麼測試的經驗，也沒 trace 過大型的 C/C++ 原始碼，一開始還真的有點吃不消。
- **Coverity on WebAPI<br />
  **Coverity 是一個對原始碼進行靜態程式分析的工具，公司內部許多用 C/C++ 寫的套件都目前都用 Coverity 進行靜態檢查，確保程式碼的品質。<br />
  常見的錯誤有：存取非法記憶體、指標沒有 free、C++ 命名空間污染、TOCTOU 等。
- **Webhook Adapter<br />
  **將 Grafana notification 的 Webhook 從原本的 Slack 格式轉成 [Chat](https://www.synology.com/zh-tw/dsm/feature/chat) 能理解的格式。
- **Integrate Githook & Issue tracking<br />
  **公司內部有個類似 Jira 的 Issue Tracking System，這個小工具的目的是將 commit 自動關聯到對應的 Issue 上。

進去前幾乎沒碰過軟體測試，只有寫過一點 unit test，甚至對 mock、DI 也沒什麼概念。這邊推薦各位「[單元測試的藝術](https://www.tenlong.com.tw/products/9789864342471)」，從測試的概念、單元測試、DI，到怎麼寫一個好的測試，除了範例碼是 C# 外，是一本很棒的書。

### b. Meeting

實習生通常只要簡短的報告自己目前的進度，但 meeting 時也是把問題丟出來讓大家一起討論的好時機。

除了工作上，也有些比較輕鬆的 meeting 內容：
- Ice bucket 冰桶挑戰<br />
  分享最近在研究、有趣的事物，快離開前 1–2 個月開始舉辦，能聽到 team 上其他人最近對什麼有興趣其實還滿有趣的。
- Tech talk 技術分享<br />
  每週都會有一個人負責分享某個技術，大都是工作上遇到的問題在研究的時候的心得。<br />
  像是針對某個 Filesystem 的 r/w 效能做 benchmark、python module 打包踩過的坑等等。

### c. 實習福利

如果你願意，可以從早吃到晚都不停下來XD
- 免費早餐
- 無限零食、飲料櫃
- 不定時下午點心
- 免費晚餐

## 結語

還是滿意外當初能通過面試進到強者環繞的 Synology 實習，但也很喜歡當初為了面試努力刷題的自己。

半年多的期間在技術、團隊合作、心態方面都有所成長。碰了滿多開發流程、軟體測試、DevOps 的東西。

與周圍的強者同事共事，看到強大的軟體工程師在各種層面該是什麼樣子，有了更明確的精進方向。對職涯也更有想法，至少短時間是會繼續待在軟體圈ㄌ XD。

最後，對實習有任何疑問都歡迎聯繫我詢問詳情！另外，也歡迎大家踴躍投履歷！

[菁英招募 — Position | 群暉科技 Synology Inc.](https://career.synology.com/zh-tw/HQ/position/91)
