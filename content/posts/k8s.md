---
title: "讓 k8s 從 GitLab registry 抓取 image"
date: "2022-08-07T12:00:00+08:00"
slug: "medium-k8s"
---

*Pull image from private registry by imagePullPolicy*

![文章插圖](https://miro.medium.com/v2/resize:fit:1400/0*4kQNvefWzjELtN8S.png)

最近在寫一個要部署到 k8s cluster 上的 microservice，產生的 image 會存放到 GitLab 的 container registry。於是花了些時間研究 k8s ，誕生了這篇文章。

> 懶人包可以看 TL;DR

一般情況下，k8s 預設從 DockerHub pull image。因此要讓 k8s 從 private registry 找 image，我們需要額外指定 private registry 的 ***image* **(url 與 name) 以及***登入資訊* **(credentials)。

## Docker 怎麼存取 private registry?

使用 `docker login` 登入 private registry 後，docker 會把 credential 資訊存放在 `~/.docker/config.json` 中。

之後對 private registry 的各種 docker 指令操作，就會用 `config.json` 當中的 credential authenticate。

config.json 中存放 credential 的方式大致可以分為兩種：
1. Base64 編碼 username 以及 password<br />
  安全性很差，惡意人士只要 base64 解碼就能取得私密資訊。
1. 使用 credStore<br />
  利用外部 binary 儲存 credential，好處是安全性比較好。根據官方文件說法，大部分會放在 os native keychain 中。

registry.gitlab.com 就是 private registry 的 domain name，切記**就算是 project 中的 container registry，也只要填 domain name 就可以了！**

[config.json 範例](https://gist.github.com/flyotlin/53dcabfb4b3e2584f8dd95f819616d92)

## 設定 k8s resource yaml - 以 Deployment 為例

先看一下最後的 Deployment yaml ，在 image 指定了 private registry 的 url 與 image name，並且在 imagePullSecret 指定 private registry 的登入資訊 (credentials)，其他就跟一般的設定一樣！

[Deployment YAML 範例](https://gist.github.com/flyotlin/fbc86aea540b83d9b84615dc27333489)

要讓 k8s 順利地從 private registry pull image，GitLab registry 一樣要驗證我們是合法的使用者，因此需要先準備登入 credentials。

在 k8s 上，這種私密資訊當然就要放到 k8s Secret 中。概念上是建立一個叫做 regcred (registry credentials) 的 Secret，並在 Deployment 的 ***spec.template.imagePullSecrets*** 使用 Secret regcred。如此一來這個 Deployment 就會提供 Secret regcred 中的 credentials 給 private registry 進行 authentication。

## 建立 Secret regcred

regcred 同樣能用 yaml 的形式建立，範例如下：

config.json 就是上面講到的 `~/.docker/config.json`，但要先 base64 編碼過再放到這邊。

## 取得 GitLab 的 Access Token

接下來在 config.json 中我們需要 password。這邊使用 GitLab project 的 Access Token，比較能夠控制存取權限，token 外洩也能夠即時 revoke。

> 也能夠使用 project Access Token (project 的 **Settings** -&gt; **Access Tokens**)，但只有 GitLab CE 有這個功能。

進到 **User Settings** -&gt; **Access Tokens** 中，新增一個 Access Token。權限開 *read_registry* 就夠了。

![文章插圖](https://miro.medium.com/v2/resize:fit:1400/1*4eGSpHWaiEr4JPB1TG6kNg.png)

## TL;DR 最後的大禮包

基本上流程是：
1. 準備好 GitLab server url, username, access token<br />
  這邊以 `registry.gitlab.com`, `admin`, `secretToken` 為例
1. 用 base64 編碼 `<username>:<access token>$ echo "admin:secretToken" | base64`
1. 把步驟 2 的結果放到 config.json 中再用 base64 編碼一次<br />
  `$ cat config.json | base64`
1. 把步驟 3 的結果放到 regcred.yaml，在 cluster 中建立 Secret<br />
  `$ kubectl apply -f regcred.yaml`
1. Deployment 中的 imagePullPolicy 使用 Secret regcred<br />
  `$ kubectl apply -f my-app-deployment.yaml`

以上提到的三個檔案可以參考以下的 gist：

[imagePullPolicy 範例](https://gist.github.com/flyotlin/55b802abf54b7f143d17b03bd4196557)

看了一些網路上的文章以及 Documentation 後隨手整理了這篇文章，看完後有問題也歡迎再留言問我！

## Reference

[docker login | Docker Documentation](https://docs.docker.com/engine/reference/commandline/login/)

[Pull an Image from a Private Registry | Kubernetes](https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/)
