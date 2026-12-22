---
title: "淺析 TCP"
date: "2022-08-28T12:00:00+08:00"
slug: "medium-tcp"
---

*關於網路你該知道的知識 — (1)*

![文章插圖](https://miro.medium.com/v2/resize:fit:1320/0*VDqa0wJgDtz2HX5q.jpg)

幾個禮拜前 team sharing 有人分享 QUIC 協定，於是決定複習一下計網的基礎知識。

本篇文章會先著重在網路模型中傳輸層的 TCP 協定，主要會包含：
- TCP Header
- TCP 連線 (connection) 及三向交握 (three-way handshake)
- Flow Control 與 Congestion Control

傳輸層常見的協定有 TCP 及 UDP。TCP 與 UDP 的差別在**資料可靠性**、**建立連線** (connection)，以及多了 **Flow/Congestion Control**。

## TCP Segment Header

![TCP Segment Header](https://miro.medium.com/v2/resize:fit:1280/0*YSq0jg8Na9wIuRzQ.png)

*TCP Segment Header*

TCP 的 Segment 中包含了 Header 以及 Data 兩個部分。

Data 從上面應用層取得，為了符合連結層中 MTU (最大傳輸單元) 的設定，會把應用層的資料適當地分割成數個 TCP Segment 在網路上進行傳輸。

Header 包含了許多重要的資訊以及 TCP 連線的資料。TCP 傳輸的可靠性、Flow control、Congestion control 也都是依靠 header 中的資訊實現。
- **Source Port/IP, Destination Port/IP**: 用來辨識一個特定的連線、session。
- **Sequence number**: 傳送資料的序號，TCP 傳輸的可靠性會用 sequence number 確認有沒有掉資料、按照順序。
- **Acknowledge number**: 回傳給對方的確認號，告訴對方自己有收到某個資料

## 怎麼確保資料傳輸的可靠性?

TCP 傳送資料時，自己傳送給對方的會用 sequence number 編號，收到對方傳過來的資料後則會傳 acknowledge number 回去。

sequence number 初始值通常是隨機選取，acknowledge number 則是對方的 sequence number + 資料長度。

![文章插圖](https://miro.medium.com/v2/resize:fit:452/1*MAVvTms1hiFvkiMe9uLi1A.png)

以常見的 client-server 模式為例，server 傳送 20 bytes 資料給 client，sequence number 為 10000。當 client 正確收到後，會回傳一個帶有 acknowledge number 為 10000 + 20 (10020) 的封包。Server 傳送下個資料時，則會累計繼續使用 sequence number，從 10020 開始。

## TCP 三向交握 (Three-way Handshake)

![TCP/IP Model](https://miro.medium.com/v2/resize:fit:828/1*xIjb9t4i2EMUg5-1fNLCCQ.png)

*TCP/IP Model*

HTTP 底層使用了 TCP 來建立**連線 (connection)** 以及傳送 HTTP 封包。其中如上面的 TCP/IP 模型所示，HTTP 為在應用層，TCP 為在傳輸層。因此使用 HTTP 協定前，需要先透過 TCP 的三向交握建立 TCP 連線，接著才能在其之上傳輸 HTTP 封包。

由於 TCP 是個**連線導向 (connection-oriented)** 的協定，因此需要用三向交握讓 client 能與 server 之間建立連線。

![維基百科上精美的三向交握示意圖](https://miro.medium.com/v2/resize:fit:1400/1*p79HncMzvko1w60UwTsmgw.png)

*維基百科上精美的三向交握示意圖*

三向交握的步驟是 **SYN -&gt; SYN-ACK -&gt; ACK**，請先在心裡默念一次這個三項交握的咒語 XD。

當 client 要與 server 建立連線時，可以看到會先由 client 傳送一個包含 client 的 sequence number 的 SYN 封包給 server。

> SYN , SYN-ACK , ACK 封包指的是在 TCP 封包上，把對應的 SYN, ACK Flag 設定起來。

server 收到 SYN 封包後，就會接著回傳一個包含 sequence number (server 的) 以及 acknowledge number (client 的 seq number + 1) 的 SYN-ACK 封包給 client。

收到 server 傳來的 SYN-ACK 封包後，client 會再傳送一個包含 acknowledge number (server 的 seq number + 1) 的 ACK 封包給 server。

## 為什麼需要三向交握？

TCP 相對於 UDP 的一大重點是希望確保通訊的**可靠度 (reliability)**。首先 server 回傳的 SYN-ACK 封包能讓 client 確定 server 是健康的，client 再回傳 ACK 封包則讓 server 確定 client 也是健康的。

當初學的時候，一直有個疑問是為什麼需要三向交握才能建立連線？理論上 SYN -&gt; SYN-ACK 就足夠讓 client-server 彼此確認對方是健康的。

有幾個認知需要先建立，首先是網路並不是可靠的，傳輸在上面的資料可能因為各種因素而遺失。另外一個是，相對於 client 的資源，server 的資源更加寶貴。這邊指的是 server 上有限的 port numbers。

可以想像一個情況，當 client 送出 SYN 封包後，可能因為網路因素導致過很久才送到 server，但 client 已經 timeout (沒收到 server 的 SYN-ACK 封包)。這時候收到 SYN 封包的 server 並不知道 client 已經 timeout，同樣會回傳一個 SYN-ACK 封包給 client，並且建立一個連線 (指定、監聽某個 port )。

這時如果使用三向交握，由於 client 已經 timeout，因此 server 經過一段時間後仍然會將這個連線給關閉，避免 server port 資源的浪費。但如果沒有三項交握，server 建立的連線會一直存在，造成 port 資源的浪費。

## Flow Control 與 Congestion Control

這兩個 control 可以算是 TCP 其中一個獨特的機制，但礙於篇幅只會簡單解釋概念。

傳送資料時，接收方有可能因為各種因素希望資料不要傳得那麼快，使得接收方的 buffer 太快就塞滿。透過 **Flow Control**，接收方能在 Header 指定 window size，讓傳送方不要傳得太快。

網路上同時有許多人共用資源，如果沒有任何管理的機制，有一個情況是一個傳送方短時間內大量傳送資料，就有可能癱瘓整個網路。為了避免網路阻塞，透過 **Congestion Control** 的演算法，控制傳送資料的速度。

## Reference

[傳輸控制協定 — 維基百科，自由的百科全書 (wikipedia.org)](https://zh.wikipedia.org/zh-tw/%E4%BC%A0%E8%BE%93%E6%8E%A7%E5%88%B6%E5%8D%8F%E8%AE%AE)

[Handshaking — Wikipedia](https://en.wikipedia.org/wiki/Handshaking#TCP_three-way_handshake)

[TCP 三向交握 (Three-way Handshake) — NotFalse 技術客](https://notfalse.net/7/three-way-handshake)
