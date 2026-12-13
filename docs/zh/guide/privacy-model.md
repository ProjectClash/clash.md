---
title: 隐私模型
description: Clash 在 Apple 平台采用本地优先隐私模型：配置、日志和诊断留在设备上，只有用户配置或主动启动的功能才会发出网络请求。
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
  description: 说明哪些 Clash 数据留在设备上，以及用户配置或主动启动的外部请求。
  url: https://clash.md/zh/guide/privacy-model
  inLanguage: zh-CN
  about:
    - 本地数据处理
    - VPN 隐私
    - 用户主动指定的网络请求
---

# 隐私模型

Clash 在你自己的设备上运行，不用注册账号。连哪个配置地址、哪台服务器、哪些网络
服务，都由你来定。

## 留在设备上的内容

配置、设置、连接记录、日志和诊断，都在你的设备上处理。局域网共享代理的登录凭据存在
设备钥匙串里；配置文件存在 App 自己的存储空间里，受系统的数据保护。

HTTPS 解密用的证书在你的设备上生成，私钥也存在本机：iPhone 与 iPad 上在 App 里，
Mac 上在钥匙串里。解密只在本机隧道里进行。

## 只为你开的功能联网 {#由你决定的请求}

Clash 只会为你设置好或亲手启动的功能连接外部服务，包括：

- 你的配置里写的远程配置、Provider、代理服务器和 DNS 服务器；
- App“资源”页面上显示的更新来源；
- 在有这些功能的平台上，你选用的网络质量、STUN 和延迟测试地址；
- 你添加的模块链接，以及模块里写明的脚本和资源文件；
- 你开启的模块里，脚本运行时自己发出的请求（发给谁、发什么由模块作者决定）；
- 你自己用 iCloud 备份，或打开“同步配置到 Apple TV”时，你自己的 iCloud 账户。

这些服务会拿到完成请求必需的网络信息，比如你的 IP 地址。数据直接发给你选的服务，
不经过我们。

## 不信？自己查 {#可以验证}

Clash 的[客户端](https://github.com/ProjectClash/Clash-Client)和
[内核](https://github.com/ProjectClash/Clash)都已完整开源。这页写的，都能拿客户端和
内核实际运行的代码来核对，不用光听我们说。

完整、有约束力的说明，以[隐私政策](/zh/privacy)为准。
