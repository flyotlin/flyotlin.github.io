---
title: "什麼是Git物件?"
date: "2021-02-12T12:00:00+08:00"
slug: "medium-git-objects"
---

*你真的了解git嗎？*

![文章插圖](https://miro.medium.com/v2/resize:fit:1400/1*feA-7urhS9kXRCPIpseflA.png)

說來慚愧，用了有段時間的git，但對於git內部的運作機制、原理竟然一竅不通。接下來就把最近讀到的整理程這篇筆記吧。

> 其實git的祕密就藏在.git這個資料夾裡面。

當我們在terminal打入`$ git init` 的時候，git就在那個資料夾下另外新增了一個叫做.git的資料夾。

.git這個資料夾內有滿多看起來神奇的檔案及資料夾，今天我們就先來講這兩個東西，objects資料夾以及HEAD。

```text
-----資料夾結構
.[Your_Git_Folder]
└── .git
    ├── HEAD
    └── objects
```

## Git物件

git物件共有四大天王，分別是:
1. Blob(Binary large object)
1. Tree
1. Commit
1. Tag<br />
  有點像是一個貼在commit物件上的貼紙

為了辨識這些物件，git會透過內建的一些演算法(sha-1)，計算出一個hash value。

理論上透過這個演算法，collision發生的機率會很低，所以可以視作是每個物件獨一無二的識別方式。

接下來就一一介紹他們是幹麼的，然後實驗一下在.git裡面是否真的會有這些東西吧！

### 1. Blob Object

每當`git add`檔案的時候，就會產生一個blob物件。這個物件會紀錄檔案的內容，但**不會紀錄檔名**！

為了實際實驗，我們介紹兩個等下會用到的git指令

```text
$ git cat-file -t <sha-1 value>  #顯示該sha1 value是屬於那一種物件
$ git cat-file -p <sha-1 value>  #顯示該sha1 value物件的內容
```

首先git init，這時我們去.git/objects裡面看看，只有info跟pack兩個資料夾

接著我們加入main.py，在裡面簡單加上`print('hello, world')`，再git add，看看有什麼變化...

![多出了b2的資料夾，裡面有個叫204a3d4efe86db540fb6e0d6a9c08d2dc42190的檔案](https://miro.medium.com/v2/resize:fit:1400/1*qCG51B0CVKn1whYpghSk2g.png)

*多出了b2的資料夾，裡面有個叫204a3d4efe86db540fb6e0d6a9c08d2dc42190的檔案*

其實這個b2204a3d4efe86db540fb6e0d6a9c08d2dc42190就是剛剛說到的sha-1 hash value，共40位。

接下來用剛剛講到的兩個指令，hash value只要給前幾位就足以辨識了。

```text
$ git cat-file -t b2204a
$ git cat-file -p b2204a
```

![文章插圖](https://miro.medium.com/v2/resize:fit:1400/1*Tfzpjwnt24hNeX6yeZXEhw.png)

分別顯示這是一個blob object，並且內容是我們剛剛打的那串code!

這也代表了當git新增一個檔案到暫存區(index/staging area)的時候，就會新建一個blob object，紀錄該檔案的內容。

不知道有沒有人遇過，當你只新增一個空的資料夾的話，git status是不會有變化的。

這也就是因為git裡面的blob object紀錄的是檔案的內容，但資料夾根本沒內容!

### 2. Tree Object

剛剛有說到blob object不會紀錄檔名，那檔名要怎麼辦呢？那這就要說到tree object了，藉由tree object，我們可以儲存資料的結構以及檔名。

我們在上面已經做完git add的動作，現在來`$ git commit -m "init commit"`

接著我們看看.git/objects裡面有什麼變化

![多出了9c及b7兩個資料夾](https://miro.medium.com/v2/resize:fit:1400/1*NR8xSX0D0ngSjZrCM-lAmQ.png)

*多出了9c及b7兩個資料夾*

我們先看b7這個資料夾裡面的東西。

![是個tree object](https://miro.medium.com/v2/resize:fit:1400/1*JjPWVA1W1-uobz7MxGZKJg.png)

*是個tree object*

這個tree object裡面的內容是一個blob object，然後紀錄了他的名字是main.py。咦?這不就是我們資料夾裡面目前有的東西嗎?

就像我一開始說的，這個tree object其實就可以紀錄資料的結構以及檔名，而tree object主要是根據我們`git add` 加在index/staging area中的內容建立的。但tree object內部除了可以紀錄blob object之外，他也可以紀錄tree object喔!

大家還記得之前說到blob object只會儲存檔案內容嗎?

如果我建了一個新的other.py，但內容與main.py一樣的話...

![文章插圖](https://miro.medium.com/v2/resize:fit:1400/1*Il6ilezQO3MEXkOdyJi8vg.png)

兩個**指向的blob object是相同的**，只是在tree object中會紀錄這兩個檔案檔名分別是什麼。

### 3. Commit Object

Commit object顧名思義是進行commit後會出現的一個物件，他紀錄了一些有關每次commit需要有的資訊，而這跟我們能夠回溯歷次commit狀況也有不小的關係。

還記得剛剛9c那個資料夾嗎?

![一個commit object](https://miro.medium.com/v2/resize:fit:1400/1*r-FzH8vkQ5Y9eMqY6nLzkA.png)

*一個commit object*

裡面紀錄了tree, author, committer, 以及commit message。

author跟committer會不同是因為有可能code的修改是a，但最後是由b來發出commit的。

看了一下發現，這個tree不就是剛剛的那個tree object嗎?也就是說，一個commit object會指向一個tree object，由遍歷後進而可以得知此次commit資料夾內部所有資料夾、檔案的結構。而這樣的結構就屬於**DAG**(Directed Acyclic Graph)。

如果你去看非第一次的commit object的話，裡面還會有個parent，紀錄上一個commit object是誰，這樣就可以把整個commit的歷史紀錄都串起來了!

![圖中parent就是上面出現過的commit object](https://miro.medium.com/v2/resize:fit:1400/1*TMhELiJHz21hQVBm_0_Ofw.png)

*圖中parent就是上面出現過的commit object*

### 4. Tag Object

Tag Object就像是可以貼在git object上的標籤。

一般可以用來標記不同的版本、狀況。

## 總結

了解了這4個git object後，最後用一張圖來總結他們的關係以及全文吧

![文章插圖](https://miro.medium.com/v2/resize:fit:942/1*rdMo_Q4xE-p9YIkfCkaIQg.png)
- tag物件可以加在commit物件上，例如紀錄此次commit的版本。
- blob物件被三個指到是因為三者內容都一樣，只有檔名(紀錄在tree物件內)不一樣
- 由此圖可以看出git物件的確為DAG的資料結構

## Reference
- 為自己學git
- [https://titangene.github.io/article/git-tag-object.html](https://titangene.github.io/article/git-tag-object.html)
