---
title: clash-cli 命令行工具
description: Clash Mac 版内置 clash-cli。在终端里查看状态、切换节点、查看连接、检查规则走向，还能从 Mac 操控 iPhone、iPad 与 Apple TV 上的 Clash，或交给智能体代劳。
keywords:
  - clash-cli
  - Clash命令行
  - Clash终端
  - Clash外部控制器
  - Clash AI 智能体
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: 如何在 Mac 终端用 clash-cli 操控 Clash
  description: 打开外部控制器、安装 clash-cli，再粘贴终端命令，就能在终端里查看和操控 Clash。
  inLanguage: zh-CN
  step:
    - "@type": HowToStep
      position: 1
      name: 打开外部控制器
      text: 在 Clash 的“更多 › 客户端设置 › 外部控制器”中选择“本机”。
    - "@type": HowToStep
      position: 2
      name: 安装 clash-cli
      text: 复制同一页“命令行工具”中的安装命令，粘贴到终端运行一次。
    - "@type": HowToStep
      position: 3
      name: 开始使用
      text: 复制“终端命令”，粘贴到终端运行。
---

# clash-cli 命令行工具

不开窗口，在终端里就能把 Clash 安排明白：看状态、换节点、查连接，看一个网址会走
哪条规则。坐在 Mac 前，还能遥控家里 iPhone、iPad 和 Apple TV 上的 Clash；懒得
动手，就交给脚本或智能体。

clash-cli 就装在 Clash Mac 版里，跟着 App 一起更新，不用另外下载。

## 三步开始 {#get-started}

1. **打开外部控制器**：在 Clash 中进入 **更多 › 客户端设置 › 外部控制器**，选择
   **本机**。
2. **安装 clash-cli**：在同一页的“命令行工具”中，点“安装命令”右侧的 **复制**，
   粘贴到“终端”运行一次。之后在哪个目录都能用 `clash-cli`，App 更新了也不用重装。
3. **开始使用**：点“终端命令”右侧的 **复制**，粘贴到终端运行。地址和密钥都带好了，
   一运行就能看到当前模式、各策略组选中的节点和实时流量；之后在同一个终端窗口里，
   直接输入 `clash-cli` 命令就行。

地址、证书指纹和密钥旁边也都有复制按钮，要单独用时直接复制。Clash 连接后外部控制器
才能用，用的时候请保持连接。

## 操控 iPhone、iPad、Apple TV 与其他 Mac {#other-devices}

在要被操控的设备上打开外部控制器，选择 **局域网**。iPhone、iPad 与 Mac 在
**更多 › 客户端设置 › 外部控制器**，Apple TV 在 **更多 › 外部控制器**。

- **iPhone、iPad 与 Mac**：iPhone 与 iPad 上点“复制终端命令”，Mac 上点“终端命令”右侧的 **复制**，粘贴到你手边那台 Mac 的
  终端运行，地址、密钥和证书指纹都带好了。开着“通用剪贴板”的话，在 iPhone 或 iPad
  上复制，到 Mac 上直接粘贴。
- **Apple TV**：照着电视屏幕上的地址和密钥，在 Mac 的终端输入，例如：

  ```sh
  export CLASH_API=https://192.168.1.20:9443 CLASH_SECRET=<电视上的密钥>
  clash-cli status
  ```

  第一次连接时，终端会显示电视的证书指纹。和屏幕上的对一下，一样就输入 `y`，以后
  会自动记住。

两台设备要连在同一个局域网。iPhone 或 iPad 锁屏后可能暂停无线网络，遥控时让它
亮着屏，或者插上电源。

## 命令参考 {#commands}

下面是 clash-cli 的全部命令。`<…>` 必填，`[…]` 可省。在终端里运行
`clash-cli help` 随时能查。

### 状态与模式 {#status}

| 命令 | 说明 |
| --- | --- |
| `clash-cli status` | 一屏看全：内核版本、出站模式、内存、实时流量、连接数，以及每个策略组当前选中的节点 |
| `clash-cli mode` | 查看当前出站模式 |
| `clash-cli mode rule\|global\|direct` | 切换到规则、全局或直连模式 |
| `clash-cli configs` | 查看正在运行的设置，例如端口、TUN 与 DNS |
| `clash-cli version` | 查看 clash-cli 版本；连上设备时还会显示设备上的内核版本 |

### 策略组与节点 {#proxies}

| 命令 | 说明 |
| --- | --- |
| `clash-cli proxies` | 列出全部策略组和其中的节点 |
| `clash-cli proxies <策略组>` | 只看这个策略组：类型、当前选择和全部成员 |
| `clash-cli proxy get <策略组>` | 这个策略组当前选中的节点，以及可选的成员 |
| `clash-cli proxy set <策略组> <节点>` | 切换节点。可以选组内任意成员，包括其中的策略组或 `DIRECT` |
| `clash-cli group unfix <策略组>` | 取消手动固定的选择，让自动测速组重新自己挑 |

节点名要和 App 里显示的一字不差，emoji 和空格都算；名字里有空格就加引号，
例如 `clash-cli proxy set PROXY "香港 01"`。

### 测速 {#latency}

| 命令 | 说明 |
| --- | --- |
| `clash-cli test <节点> [测试网址] [超时毫秒]` | 测一个节点的延迟 |
| `clash-cli speed <节点\|策略组\|DIRECT>` | 测一个节点的下载速度，最多用 5 MB 流量。1.0.23 起支持 |
| `clash-cli grouptest <策略组> [测试网址] [超时毫秒]` | 逐个测这个策略组里每个成员的延迟 |
| `clash-cli group test <策略组> [测试网址] [超时毫秒]` | 按策略组自己的方式测速 |
| `clash-cli provider test <代理集合>` | 对一个代理集合做一次健康检查 |

测试网址默认是 `https://www.gstatic.com/generate_204`，超时默认 5000 毫秒。
`test`、`speed` 和 `grouptest` 只测速，不动你的任何选择；`group test` 会先取消自动测速组
（URLTest、Fallback）的固定选择，只想看看延迟就用 `grouptest`。

### 连接 {#connections}

| 命令 | 说明 |
| --- | --- |
| `clash-cli connections [条数]` | 活跃连接：目标、经过的策略组与节点、命中的规则、上传和下载量。默认显示前 20 条 |
| `clash-cli connections -f` | 持续显示连接变化：`+` 是新连接，`-` 是已关闭的连接 |
| `clash-cli conn close <连接 ID>` | 关闭一条连接，ID 见 `connections` 的输出；找不到这条连接时会提示 |
| `clash-cli conn close all` | 关闭全部连接；正在进行的下载和 SSH 会被打断 |

### 规则 {#rules}

| 命令 | 说明 |
| --- | --- |
| `clash-cli rules [条数]` | 列出规则，默认前 10 条，写 `0` 显示全部 |
| `clash-cli rule match <网址\|域名\|IP> [条件]` | 检查一条连接会命中哪条规则、走哪个策略组和节点，见下一节 |

### 这个网址会走哪条规则？ {#rule-match}

```sh
clash-cli rule match https://example.com
clash-cli rule match 1.1.1.1 port=53 network=udp
clash-cli rule match example.com --resolve
```

clash-cli 会告诉你命中哪条规则、会走哪个策略组和节点。只是看看，不会真的连接，也不会
改任何设置。“这个网站怎么没走代理？”——先用它看一眼。

补上这些条件，结果更接近真实情况：

| 条件 | 说明 |
| --- | --- |
| `port=端口` | 目标端口；不写时用网址里的端口，`http://` 按 80，其余按 443 |
| `network=tcp\|udp` | 连接类型 |
| `src=IP` | 来源地址；不写时按本机计算 |
| `process=名称` | 发起连接的程序名称，只在 Mac 上有效 |
| `--resolve` | 先解析域名，让按 IP 判断的规则也参与匹配；不加时这类规则会标为“未定” |

规则要的信息你没给，结果会标为“未定”。显示的节点是各策略组眼下的选择，之后可能
因为测速或手动切换而变。

### DNS {#dns}

| 命令 | 说明 |
| --- | --- |
| `clash-cli dns query <域名> [记录类型]` | 通过 Clash 的 DNS 查询域名，逐条列出名称、类型、TTL 和结果。记录类型默认 A，也可以写 AAAA、CNAME 等 |
| `clash-cli dns explain <域名> [记录类型]` | 说明这次查询会交给哪组 DNS 服务器、有哪些候选服务器，以及是否命中缓存 |
| `clash-cli flush dns` | 清空 DNS 缓存 |
| `clash-cli flush fakeip` | 清空 Fake IP 记录；之后部分应用可能需要重新连接 |

### 代理集合与规则集 {#providers}

| 命令 | 说明 |
| --- | --- |
| `clash-cli provider list` | 列出配置里的代理集合和规则集 |
| `clash-cli provider update proxy <名称>` | 重新下载这个代理集合 |
| `clash-cli provider update rule <名称>` | 重新下载这个规则集 |

`provider update` 会告诉你结果：已更新（以及条数变化）、没有变化，或要打开 Clash 后
才生效。只有更新失败时才以非零状态退出，并写明原因。

### 流量与日志 {#traffic-logs}

| 命令 | 说明 |
| --- | --- |
| `clash-cli traffic [秒数]` | 实时上传和下载速度，以及累计流量，每秒一行 |
| `clash-cli logs [秒数] [级别]` | 实时日志，级别可选 `debug`、`info`（默认）、`warning`、`error` |

`logs` 每行开头是收到这一行的时间。

`traffic`、`logs` 和 `connections -f` 会一直输出：写了秒数就看这么久；不写就一直看，
按 Ctrl-C 结束；加 `-f` 也是一直看。

### 记住的设备 {#devices}

| 命令 | 说明 |
| --- | --- |
| `clash-cli forget <地址:端口>` | 忘记这台设备的证书指纹，也可以直接写设备的 `https://` 地址。下次连接时会重新请你确认。这条命令不会连接任何设备 |

### 配置、模块与设置 {#app}

Mac 测试版 1.0.23 (229) 起能用，可以对这台 Mac 和局域网里别的 Mac 用；iPhone 和 iPad 现在不行。
要先在“智能体”里连上，步骤见
[智能体](/zh/guide/ai-agent#connect)。

| 命令 | 说明 |
| --- | --- |
| `clash-cli pair` | 连上一台设备。不用自己写：在它首页点开“智能体”卡片，点 **复制**，整段粘贴给智能体 |
| `clash-cli devices` | 列出接过的设备 |
| `clash-cli unpair <名字>` | 忘掉一台接过的设备 |
| `clash-cli app tools` | 列出能做哪些事 |
| `clash-cli app help <工具>` | 查看一个工具怎么用 |
| `clash-cli app call <工具> [动作] [参数=值 …]` | 用一个工具，结果是一行 JSON |
| `clash-cli check - < <配置文件>` | 检查一份配置，不保存 |
| `clash-cli mcp` | 给支持 MCP 的智能体用，不用自己运行 |

这些要那台 Mac 上的 Clash 开着。没开时，你在终端里敲的会等
45 秒，打开就接着做；脚本和智能体最多等 10 秒，等不到就以退出码 7 结束，什么都没改。

VPN 连着时，查状态、切节点、换出站模式、断开连接和清空 DNS 缓存不用打开 Clash。

### 不在 clash-cli 里做的事 {#not-provided}

没有 `clash-cli reload`。从 1.0.23 (229) 起，换一份配置可以用
`clash-cli app call clash_switch configuration id=<配置的 id>`，id 用
`clash-cli app call clash_list configurations` 查；或者到 Clash App 里换。

### 通用选项 {#options}

选项可以写在命令前；也可以用环境变量设一次，之后就不用每次都输。

| 选项 | 环境变量 | 说明 |
| --- | --- | --- |
| `-u`, `--url <地址>` | `CLASH_API` | 要连接的设备，默认 `http://127.0.0.1:9090`（这台 Mac）。其他设备填外部控制器页显示的地址 |
| `--secret <密钥>` | `CLASH_SECRET` | 外部控制器页上的密钥 |
| `--secret-stdin` | — | 从标准输入读取密钥，避免密钥留在终端历史里 |
| `--fingerprint <指纹>` | `CLASH_FINGERPRINT` | 其他设备的证书指纹；用它连上一次后就会记住，之后不用再带。不写时，第一次连接会请你确认并记住 |
| `--device <名字>` | — | 对哪台接过的设备做；不写就是这台 Mac。自带地址、密钥和指纹，不能和上面几项一起用。1.0.23 起支持 |
| `--json` | — | 以 JSON 输出结果，方便脚本读取 |
| `--timeout <时长>` | `CLASH_TIMEOUT` | 每次请求的超时，默认 8 秒，可写 `8`、`8s` 或 `500ms` |
| `-h`, `--help` | — | 显示帮助 |

## 交给智能体与脚本 {#ai}

运行 `clash-cli skill`，拿到一份现成的技能说明。交给智能体装上，就能直接用
大白话让它看状态、换节点或排查规则。想让它也能改配置、写模块，见
[智能体](/zh/guide/ai-agent)。

```sh
clash-cli skill > SKILL.md
```

在 iPhone 和 iPad 上选了“本机”，同一台设备上的智能体也能通过外部控制器操控 Clash。

写脚本时，在命令后加 `--json`。每条命令都输出一行 JSON：成功时 `ok` 为 `true`
并带上 `data`，失败时为 `false` 并带上 `error`；持续输出的命令每行一条。也可以看
退出码判断结果：

| 退出码 | 含义 |
| --- | --- |
| 0 | 成功 |
| 1 | Clash 返回了错误，或配置没通过检查 |
| 2 | 命令或参数写法有误 |
| 3 | 连不上设备 |
| 4 | 密钥不对，或已经换了新密钥 |
| 5 | 连到的不是 Clash，或这条命令不在 clash-cli 中提供 |
| 6 | 证书指纹不一致，或还没有确认 |
| 7 | 那台设备上没打开 Clash，什么都没改（1.0.23 起） |
| 8 | 连接中途断了，不知道改成没有，先重新读一遍（1.0.23 起） |

在脚本里运行 `traffic`、`logs` 这类持续输出的命令，不写秒数默认读 3 秒就结束。
脚本连接其他设备时，clash-cli 不会弹出确认。请用外部控制器页复制的终端命令（已带
指纹），或者先在终端里手动连一次。

## 安全 {#security}

- **拿到密钥的人可以完全控制 Clash**，包括局域网共享和出站模式。像密码一样收好它。
- 怀疑密钥泄露了：在外部控制器页点 **生成新密钥**，旧密钥立刻作废；还在用旧密钥持续
  输出的命令也会停下，并提示密钥已更换。证书指纹不受影响。
- 怀疑证书泄露了：在局域网档的“证书指纹”一行点 **生成新证书**。之后各台 Mac 上的
  clash-cli 会提示指纹变了，并且不会发送密钥。
- 选“局域网”时，连接全程加密，而且只接受同一局域网里的设备。
- 连接其他设备时，证书指纹对不上，clash-cli 就不发密钥，停下来提醒你。这时到那台设备的
  外部控制器页重新复制“终端命令”（已带新指纹）运行一次，或者运行
  `clash-cli forget <地址:端口>`，重新连接时确认新指纹。
- 用不着了，就把外部控制器改回 **使用配置**。

## 常见问题 {#faq}

### 提示连接失败？

确认 Clash 已经连接，外部控制器选的是“本机”或“局域网”。遥控其他设备时，再确认
Mac 和设备在同一个局域网，地址和端口与设备页面上的一致。

### 提示密钥不对？

可能复制错了，或者已经生成过新密钥。回外部控制器页重新复制就好。

### 提示连到的不是 Clash？

这个地址和端口上跑的是别的程序。检查一下地址和端口，或者在外部控制器页换个端口。

### 外部控制器页显示“这个版本没有附带 clash-cli”？

把 Clash Mac 版更新到最新版就行。
