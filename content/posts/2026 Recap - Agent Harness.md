---
title: 2026 Recap - Agent Harness
date: 2026-12-22T12:00:00+08:00
slug: 2026-recap-agent-harness
tags:
  - AI
---

前幾天快下班前剛好看到有同事分享了這篇由 Cognition 的研究員發表的文章「[Neon vs Opus: we measured what benchmarks can’t tell you](https://devin.ai/blog/neon-vs-opus)」，剛好想起之前在 Cursor 上用 neon 的經驗，順便整理一下近期對於 Agent 的一些想法。

## Google Gemini Neon - Working style

最近雖然比較常用 OpenAI gpt 6.2 sol medium 作為日常開發、工作的主要模型，但也注意到 Google 新的 neon 模型。在 Cursor (現在叫 Grok Build) 上 neon 用起來效果的確不差，反應速度也挺快的。很適合交辦一些日常的開發、文件撰寫、任務理解、tool 呼叫、研究與資料搜集。

在 Artificial Analysis 上的 benchmark 看起來也挺不錯的。我挑了幾個最近工作常使用的模型簡單比較了一下：

**Score**：可以看到推理能力開到最強，Neon 甚至能比 Opus 聰明一些。


![Artificial Analysis Intelligence Index 分數比較](/img/agent-harness/intelligence-index.png)

**Intelligence Index vs. Cost**：Neon 可以在更少的花費下取得更高的智力。



![Intelligence Index 與每次任務成本比較](/img/agent-harness/intelligence-vs-cost.png)

**Speed**：Neon 的速度也比 Opus 快，這跟我在 Cursor 上體感是一致的。

![Intelligence Index 與任務時間比較](/img/agent-harness/intelligence-vs-time.png)

綜合以上，比較目前 OpenAI、Anthropic、Google 這幾個 model 巨頭的 frontier model，可以發現不過，的確 gpt 6.2 sol 又更快。日常使用的模型實際上也不需要這麼高的智力，因此對我而言，一個 model 作為日常工作夥伴，與其追求最大智力，也許以下的這些面向是更重要的指標（部分參考 Cognition 的文章 [Neon vs Opus: we measured what benchmarks can’t tell you](https://devin.ai/blog/neon-vs-opus)）：
- 反應速度
- 每個任務的花費
	但如果公司有錢，每個月可以有好幾千美金的額度，也許這就不是個問題了
- 指令遵循能力
	是否能在指定的 scope 內完成任務，不少做也不多做
- 主動跨過障礙
	這點我深有同感。很常遇到測試失敗、CI 失敗、某個 on-call issue，請 AI 分析時，總會停留在表面而不細究，或者是因為他要使用的某個 dependency、tools 無法使用，而停住請使用者決定或處理。


後面兩個其實就是 Cognition 那篇文章說的「working style」，可惜目前似乎還沒看到特別針對「working style」或者說「execution style」的 benchmark。大部分的 benchmark 還是著重在智力、特殊任務，或者是「communication style」，而沒考量使用者的 UX 以及日常工作情境。
## Why bother with CLI

去年 2025 年底剛進公司時，正好是 agentic coding 開始能用、公司與業界也開始探索導入的時期，算是剛好趕上最後一段還需要人工寫程式、開發、測試的時期。那時候的開發環境基本上就是我從大學、研究所、實習一路過來，已經習以為常的 IDE (如 vscode、intellij) 搭配 Terminal (如 iTerm2)。更有 geek 精神的可能會去用 vim 搭配各種 extension，追求完全在 Terminal 中開發，並且不要讓手指頭離開鍵盤。那時候剛進公司，整天大約還有 8-9 成的時間是在 IDE 以及 Terminal 之間打滾，並且搭配 copy-paste 將對於程式碼的疑問貼到 ChatGPT 的 chat AI 中。

我也忘了當時 2025 10、11 月到底有沒有 coding agent 能用，但確定的是 ChatGPT 作為一個 chatbot 已經滿成熟。不過，後來又過了幾個月，大概是 Claude Code 開始紅了，公司也開始導入 Claude Code、Cursor 等工具，整個公司上下也開始朝 AI-native 的方向轉型。在這個時期（大約是 26 年 1 月到 5 月吧），一開始印象中記得也是沒有 desktop App 能用，只有 cli 能用。但也是因為 cli，因此能很輕易的整合進既有的 IDE + Terminal 的開發環境中。但也是從這時候開始，在 IDE 中瀏覽程式碼的時間變少，而且很明顯的是在有了這些 coding agent 後，大概不到一個月內就幾乎沒在人工手敲程式碼了，只剩一些很細微的 rename 或小修改才會人工處理。

這段時期，我一開始其實是比較看好 Cursor 的，並且不理解為什麼大家這麼吹捧 Claude code，畢竟對於受過傳統訓練、凡事追求 deterministic 的軟體工程師，Cursor 原生在 IDE 中，而且產出的結果也是更可控的。後來 Claude code 也陸續推出了 vscode extension，但我仍然覺得用起來不夠順手。中間，大概是在 4 月的時候，OpenAI 也推出了 Codex cli，但當時我同樣的認為不如 Cursor 好用。

時間繼續快轉，接著 26 年 5-8 月其實就是繼續在 Cursor、Claude code、Codex 這三個 coding agent 的 cli 之間來回切換使用，並且當某家有更強更便宜的模型就轉去那個 coding agent 作為日常主力工具。

但我開始發現，就算是在 IDE 的 terminal 中使用這些 cli，我也越來越少真的使用到上方的程式碼區塊進行開發、審查。大部分的開發、測試、審查，也就是整個 SDLC 流程，都逐漸移到 coding agent 的 CLI 上，我也似乎不再執著於要清楚看到每一行程式碼，才能掌握整個功能。取而代之的是，我請 agent 產出視覺化的 flow chart、sequence diagram、html。因此我開始探索這些 agent 的 desktop app。desktop app 跟 cli 功能上其實沒什麼差別，至少在 26 年 9-10 月的時候已經是這樣。而現在我甚至會稱這些 desktop app 為 AIDE，因為這也許是未來 AI SDLC 的標準工作介面，如同過去的 IDE + Terminal。

AIDE 在會話管理上更直覺，並且內建 section 功能，可以快速將不同的會話分隔開。使用 fork/branch 功能時也更加方便。但更重要的是，他可以更自然的將各種功能，例如 side chat、browser、computer-use、design、doc、slide 整合進來，也就是以 ai agent 為核心，將其他開發過程中需要的副產品與功能都拉進來。與之相比，IDE + Terminal 則是以程式碼為核心，將 agent 作為副產品加上去。我想這也是為什麼在這一年內，我會逐漸從 IDE 轉往 AIDE 作為主力開發吧。到了 26 年底，我整天幾乎都不會特別打開 IDE 檢查程式碼，而是都在 AIDE 上同時開多個會話，進行 3-4 個實作規劃、程式碼撰寫、PR 審查，並且輸入的方式也從純粹 keyboard 轉往 microphone。

我認同 CLI 還是有存在的必要，例如 coding agents 之間要彼此串接為一個 review committee 時，使用 CLI 形式呼叫依然比較方便。但對於日常工作與開發，我似乎已經找不到堅持黏著在 CLI 上的理由了。