---
title: 隐私模型
description: Clash 在 Apple 平台采用本地优先隐私模型：配置、日志和诊断留在设备上，会连接哪些外部服务，这里写清楚。
keywords:
  - Clash隐私
  - Apple平台代理隐私
  - VPN数据收集
  - 本地处理
  - NetworkExtension隐私
jsonLd:
  "@context": https://schema.org
  "@type": TechArticle
  headline: Clash 的本地优先隐私模型
  description: 说明哪些 Clash 数据留在设备上，以及 Clash 会连接哪些外部服务。
  url: https://clash.md/zh/guide/privacy-model
  inLanguage: zh-CN
  about:
    - 本地数据处理
    - VPN 隐私
    - 用户主动指定的网络请求
---

# 隐私模型

Clash 在你自己的设备上运行，不用注册账号。连哪个配置地址、哪台服务器，都由你来定。

## 留在设备上的内容

配置、设置、连接记录、日志和诊断，都在你的设备上处理。“原生共享”（Apple TV 上叫“带密码共享”）的用户名和密码存在
设备钥匙串里，开了 iCloud 钥匙串的话，也会同步到你的其他设备；“配置端口”用的是配置里写的，和配置存在一起；配置文件存在 App 自己的存储空间里，受系统的数据保护。

Clash 会读取当前 Wi-Fi 的名称，只用来匹配你写的规则和设置，只留在本机。在 Mac 上，这要有定位权限，
因为 macOS 只向有这项权限的 App 提供 Wi-Fi 名称。Clash 不读取你的位置。

HTTPS 解密用的证书在你的设备上生成，私钥也存在本机：iPhone 与 iPad 上在 App 里，
Mac 上在钥匙串里。解密只在本机隧道里进行。

## 会连哪些服务 {#由你决定的请求}

你设置好或亲手启动的功能，会连接这些服务：

- 你的配置里写的远程配置、Provider、代理服务器和 DNS 服务器；
- App“资源”页面上显示的更新来源；
- 在有这些功能的平台上，你选用的网络质量、STUN 和延迟测试地址；
- 你添加的模块链接，以及模块里写明的脚本和资源文件；
- 你开启的模块里，脚本运行时自己发出的请求（发给谁、发什么由模块作者决定）；
- 你自己用 iCloud 备份，或打开“同步配置到 Apple TV”时，你自己的 iCloud 账户。

还有三样，Clash 会自己连，不用你动手：

- **查出口 IP**：iPhone、iPad 和 Mac 上，每次连上、换节点或换配置，都会向 ip.sb 查一次；
  它没回应，再问 Cloudflare、ipinfo.io 等几家。不想让它查，就从首页拿掉“出口 IP”卡片（1.0.23 起）。
- **默认 DNS**：配置里没写 DNS 服务器时，用 doh.pub（腾讯）和 223.5.5.5（阿里）。
- **自动测速**：用内置的“默认规则”或“懒人规则”时，会定期通过节点访问 Google 的
  www.gstatic.com，好自动挑节点。

每一样会连到谁、对方看到什么，[隐私政策](/zh/privacy#automatic-connections)里写全了。

这些服务会拿到完成请求必需的网络信息，比如你的 IP 地址。数据直接发给它们，不经过我们。

## 不信？自己查 {#可以验证}

Clash 的[客户端](https://github.com/ProjectClash/Clash-Client)和
[内核](https://github.com/ProjectClash/Clash)都已完整开源。这页写的，都能拿客户端和
内核实际运行的代码来核对，不用光听我们说。

完整、有约束力的说明，以[隐私政策](/zh/privacy)为准。
