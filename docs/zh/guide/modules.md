---
title: 模块与 HTTPS 解密
description: 在 iPhone、iPad 与 Mac 上用 Clash 的模块添加规则、重写、脚本与面板，直接导入常见格式的模块，并为 HTTPS 解密安装和信任证书。
keywords:
  - Clash模块
  - Clash HTTPS解密
  - Clash MITM
  - Clash脚本
  - Clash证书
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: 如何在 Clash 中添加模块并开启 HTTPS 解密
  description: 打开模块页，粘贴模块链接，再为需要解密的模块安装并信任证书。
  inLanguage: zh-CN
  step:
    - "@type": HowToStep
      position: 1
      name: 打开模块页
      text: 在“配置”里选择“模块”。
    - "@type": HowToStep
      position: 2
      name: 添加模块
      text: 在“添加模块”中粘贴模块链接或模块内容，点“添加”。
    - "@type": HowToStep
      position: 3
      name: 安装并信任证书
      text: 模块需要 HTTPS 解密时，点“安装证书”，在系统设置中安装并信任“Clash 模块证书”。
---

# 模块与 HTTPS 解密

模块是打包好的一整套规则、重写、脚本、面板和设置：一个开关全开全关，点一下整套更新。
常见代理 App 的模块直接导进来就能用，不用改；装一次，所有配置都能用。

| 平台 | 模块与 HTTPS 解密 |
| --- | --- |
| iPhone 与 iPad | 1.0.13 起支持 |
| Mac | 1.0.15 起支持 |
| Apple TV | 不支持；其他设备上开启的模块不会在 Apple TV 生效 |

<nav class="everyday-task-grid" aria-label="模块主题">
  <a href="#添加模块"><strong>添加模块</strong><span>粘链接、手写或网页一键装</span></a>
  <a href="#哪些内容会生效"><strong>哪些内容会生效</strong><span>生效的和被跳过的</span></a>
  <a href="#管理模块"><strong>管理模块</strong><span>开关、排序与更新</span></a>
  <a href="#模块详情"><strong>模块详情</strong><span>面板、设置与内容分区</span></a>
  <a href="#脚本"><strong>脚本</strong><span>什么时候跑、发通知</span></a>
  <a href="#https-解密"><strong>HTTPS 解密</strong><span>安装与信任证书</span></a>
  <a href="#编写模块"><strong>编写模块</strong><span>格式、示例与排查</span></a>
  <a href="#使用前须知"><strong>使用前须知</strong><span>只装信得过的</span></a>
</nav>

## 打开模块页

- iPhone：点底栏的“配置”，再点配置列表下面的“模块”；首页上也有“模块”这一行。
- iPad：从侧边栏进入“配置”，点配置列表下面的“模块”。
- Mac：从侧边栏进入“配置”，单击配置列表下面“模块”那一行。

“模块”这一行一眼就能看出状态：“需要证书”、“N 个已开启”或“关闭”。

## 添加模块

三种加法，挑顺手的：

- **右上角的“添加模块”**：选“链接”，粘贴模块链接，或点“导入文件”；也可以选
  “手动”直接写内容。链接和文件都能一次加好几个。“名称”可以不填，点“添加”就好。
- **页面底部的“添加模块”卡片**：点“模块链接”右边的粘贴按钮，剪贴板里的模块链接或
  模块内容直接就加上了；也可以在“模块链接”里输入链接，再按键盘上的“完成”（Mac 上
  按 Return）。点“导入文件”选模块文件，点“新建模块”从模板开始写。
- **网页上的安装链接**：`clash://install-module?url=<编码后的模块链接>`。点开只会跳到
  填好链接的“添加模块”，你点了“添加”才会装上。想在自己网页上放这种按钮，见
  [机场面板一键导入](/zh/guide/install-links#模块也能一键安装)。

加好就默认开启，马上生效。常见代理 App 的模块格式都认，详见
[兼容性说明](/zh/guide/compatibility#模块)；粘贴的不是模块，会提示“这不是模块，没有添加。”。

## 哪些内容会生效

| 内容 | 结果 |
| --- | --- |
| 规则 | 生效，而且比当前配置自己的规则先匹配。写的策略组当前配置里没有时，改走配置兜底规则（MATCH）的目标，或第一个手动选择组 |
| URL 重写、请求头与正文重写、本地映射 | 生效。HTTPS 网站要等 HTTPS 解密就绪 |
| 脚本 | 到了各自的时机就运行，见[脚本](#脚本) |
| 需要解密的网站 | 加进 HTTPS 解密范围，见[解密哪些网站](#解密哪些网站) |
| 面板 | 显示在模块详情的“面板”里 |
| 模块提供的参数 | 显示在模块详情的“设置”里，可以改 |
| 常规设置 | 部分生效，比如跳过代理的地址、DNS 服务器、IPv6；和 Clash 自己的设置冲突时，以 Clash 为准 |

没生效的会列在模块详情的“已跳过”里，每一行都写着原因。常见的有：

- 模块不能添加代理节点，也不能更换证书；
- Clash 不运行 DNS 脚本和规则脚本；
- 指向模块作者自己设备上的文件；
- Clash 不支持的写法。

“已跳过”里也不全是没用的：标着“这一行是其他 App 的写法，在这里照样生效。”的照样能用；
标着“这一行里有些选项不起作用，已跳过。”的，主体照常生效，只是那几个选项被忽略。

## 管理模块

- 每个模块都有自己的开关；点 ⓘ 打开详情。
- iPhone 与 iPad：长按模块可以“更新”、“复制链接”（这两项只有从链接添加的模块才有）
  或“删除”，也可以左滑删除。有两个以上模块时，右上角会出现 ⇅“模块排序”，在里面
  拖动调整顺序。底部的“全部更新”一次更新所有模块。
- Mac：右键点模块可以“更新”、“复制链接”（同样只有从链接添加的模块才有）、“上移”、
  “下移”或“删除”；点工具栏的“添加模块”再加一个，点 ⟳ 全部更新。

模块对所有配置生效，换配置不用重新开关。当前配置用不了模块时，Clash 会告诉你原因，
配置照常能用。

被模块或覆写脚本改掉的配置项，会在配置页的该项下面注明，例如：“模块「X」设成了
「Y」，暂时盖过这里。”

## 模块详情

点模块的 ⓘ 打开详情，从上到下是：

- **名称与开关**：可以改名后点“保存”；“启用”开关；作者、来源与更新时间。
- **详细**：版本日期与主页。
- **面板**：模块带面板时才有，显示脚本给出的结果，点 ↻ 刷新。
- **设置**：模块提供的参数，显示为开关、菜单或输入框，改完立即生效。没改过的输入框
  里灰字是默认值；改过的项下面会写“默认 · 原来的值”，点“恢复默认”就回到模块原本的值。
- **内容分区**：网站、规则、重写、常规、脚本、其他脚本、已跳过。
- **删除模块**。自己新建的模块还能在详情里“编辑”。

## 脚本

模块里的脚本拿来就能跑，Clash 不限制脚本的大小和个数；iPhone 与 iPad 内存不够时，
脚本可能暂时不运行。脚本和资源写成 http(s) 链接也能用。

每个脚本下面都写着它什么时候运行：

| 触发方式 | 什么时候运行 |
| --- | --- |
| 处理请求或响应 | 有匹配的流量经过时运行；HTTPS 网站要等 HTTPS 解密就绪 |
| 定时 | 在 Clash 打开并连接时按时运行 |
| 网络变化 | 在 Clash 打开并连接时，网络变化后运行 |
| 面板 | 面板刷新时运行 |
| 长按节点 | 在代理页长按节点，选择“脚本”里的脚本名；仅 iPhone 与 iPad |

定时脚本就在模块详情的“脚本”分区里（模块里还有处理请求或响应的脚本时叫“其他脚本”），
不用另找定时任务页面。想马上跑一次：Clash 连接时，iPhone 与 iPad 上左滑或长按这一行，
Mac 上点这一行下面的“立即运行”。点脚本这一行（Mac 上点“查看脚本…”）能看脚本内容。

脚本发的是系统通知。点一下通知，里面的文字就复制好了；带链接的还会顺手打开链接。
你第一次添加或开启会发通知的模块时，Clash 才会请求通知权限。

## HTTPS 解密

模块要重写或检查 HTTPS 网站的内容，得靠 HTTPS 解密。三样都齐了，网站才会被解密：

1. 写了这个网站的模块已开启；
2. 模块页顶部的“HTTPS 解密”开关已打开；
3. “证书”显示“已就绪”。

“HTTPS 解密”一开始是关的。你装好并信任证书后，它会自己打开；你手动关掉的，它不会再
自己打开。证书状态依次是“未生成”、“未安装”、“未信任”和“已就绪”，走到“已就绪”就成了。

### 在 iPhone 与 iPad 上安装证书

有开启的模块需要解密、证书又还没就绪时，模块页会出现“安装证书”：

1. 点“安装证书”并允许下载，再到“设置 › 通用 › VPN与设备管理”里安装“Clash 模块
   证书”。
2. 到“设置 › 通用 › 关于本机 › 证书信任设置”，打开“Clash 模块证书”。

### 在 Mac 上安装证书

在模块页点“证书” › “安装证书”，按系统提示输入 Mac 密码，证书就装好并信任了。没成功的话，
按页面上的提示到“钥匙串访问”里把它设为“始终信任”。不小心关掉了密码框？再点一次就行。

### 解密哪些网站

开着的模块里写了哪些网站，就解密哪些。在模块详情的“网站”分区里能看到，但只能看不能改。
App 里不能单独添加或排除某个网站，想调整可以：

- 关掉对应的模块；
- 关掉“HTTPS 解密”；
- 新建一个模块，往范围里追加网站：

```ini
#!name=追加解密范围
[MITM]
hostname = %APPEND% example.com
```

### 证书还没就绪时

只有需要解密的那部分先等着：所在分区标着“需要 HTTPS 解密”或“需要证书”，模块页显示
“N 条 · HTTPS 解密就绪后生效”。模块的其余部分照常生效，包括普通规则、常规设置，以及
定时、网络变化和面板脚本。

## 编写模块

模块就是一个纯文本文件：开头用 `#!` 写名称、说明和设置项，下面按 `[段]` 写规则、重写和
脚本。放到任何能用 http(s) 打开的地址，把链接粘贴到“添加模块”就能用；只在自己的设备上
用的话，把文件导入进来，或者选“手动”粘贴全文也行。

### 最小的模块

下面这个模块只有一条规则，不需要 HTTPS 解密。在“添加模块”里选“手动”，粘贴进去，
点“添加”：

```ini
#!name=我的第一个模块
#!desc=让 example.com 及其子域名直连。

[Rule]
DOMAIN-SUFFIX,example.com,DIRECT
```

打开它的详情，这一行出现在“规则”分区、没进“已跳过”，就是写对了。之后访问
example.com，在活动页的“连接”里能看到它命中了这条规则。以 `#` 开头、后面不是 `!` 的
行是注释。

### 开头几行

| 写法 | 作用 |
| --- | --- |
| `#!name=名称` | 模块名称 |
| `#!desc=说明` | 显示在模块详情里的说明 |
| `#!arguments=名称:默认值,名称:默认值` | 设置项，显示在模块详情的“设置”里，每项是一个输入框 |
| `#!arguments-desc=说明` | 显示在“设置”里的说明 |

正文里写 <code v-pre>{{{名称}}}</code> 的地方，会换成“设置”里填的值，没改过就用默认值。名称要先在
`#!arguments` 里写过；没写过的，用到它的那一行会进“已跳过”（脚本的 `argument=` 例外，
原样交给脚本）。

### 各段能写什么

| 段 | 每行写什么 | 需要 HTTPS 解密吗 |
| --- | --- | --- |
| `[Rule]` | 规则，写法与配置文件的 `rules` 相同。策略写 `DIRECT`、`REJECT` 或当前配置里的策略组名 | 不需要；`URL-REGEX`、`USER-AGENT` 规则遇到 HTTPS 网站时需要 |
| `[URL Rewrite]` | `正则 新地址 302`（或 `307`）把请求重定向；`正则 - reject` 拒绝这个请求 | HTTPS 网站需要 |
| `[Header Rewrite]` | `http-request 正则 header-add 名称 值` 添加请求头；还有 `header-del`、`header-replace`、`header-replace-regex`。改响应头时开头写 `http-response` | HTTPS 网站需要 |
| `[Body Rewrite]` | `http-response 正则 要找的正则 替换成的文字`，一行可以接着写多对；改请求正文时开头写 `http-request`。`http-response-jq 正则 'jq 表达式'` 用 jq 改 JSON | HTTPS 网站需要 |
| `[Map Local]` | `正则 data-type=text data="内容"`：不发出请求，直接用这段内容回应；还可以加 `status-code=200`、`header="Content-Type:application/json"` | HTTPS 网站需要 |
| `[Script]` | 脚本，见下文 | 处理请求或响应的脚本遇到 HTTPS 网站时需要 |
| `[MITM]` | `hostname = %APPEND% 网站, 网站`：要解密的网站，可以用 `*` 通配，前面加 `-` 表示排除 | — |
| `[Panel]` | `名称 = title=标题, content=内容, script-name=脚本名, update-interval=秒数` | 不需要 |
| `[Host]` | `域名 = IP 地址`：这个域名直接解析成这个地址 | 不需要 |
| `[General]` | 部分常规设置，见[哪些内容会生效](#哪些内容会生效) | 不需要 |

`[MITM]` 的 `hostname` 记得写 `%APPEND%`，不然这一行会把排在前面的模块写的网站整个
顶掉，而不是追加。

### 脚本怎么写

`[Script]` 里每行一个脚本：

```ini
名称 = type=类型, 参数=值, 参数=值
```

| `type=` | 什么时候运行 | 还要写 |
| --- | --- | --- |
| `http-request` | 匹配的请求发出前 | `pattern=`：匹配网址的正则 |
| `http-response` | 收到匹配请求的响应后 | `pattern=` |
| `cron` | 按设定的时间 | `cronexp="分 时 日 月 星期"` |
| `event` | 网络变化后 | `event-name=network-changed` |
| `generic` | 面板刷新时 | 在 `[Panel]` 里用 `script-name=` 指向它 |

每个脚本都要写 `script-path=`，填脚本的 http(s) 地址，不能写相对路径。常用的参数还有：

- `requires-body=true`：脚本要读或改正文时写上。不写的话，脚本拿不到正文，`$done` 里给的
  正文也会被忽略。
- `timeout=秒数`：一次运行最多多久，到时没跑完就算超时。
- `argument=文字`：交给脚本的文字，脚本里用 `$argument` 读到；可以写 <code v-pre>{{{名称}}}</code>，把
  “设置”里的值交给脚本。

脚本里可以用：

| 接口 | 用途 |
| --- | --- |
| `$request` | 请求：`url`、`method`、`headers`，写了 `requires-body=true` 时还有 `body` |
| `$response` | 响应，只在 `http-response` 脚本里有：`status`、`headers`、`body` |
| `$done(…)` | 结束这次运行，每次运行都要调用一次 |
| `$argument` | `argument=` 写的文字 |
| `$persistentStore.read(键)`、`$persistentStore.write(值, 键)` | 存取一段文字，下次运行还在 |
| `$notification.post(标题, 副标题, 正文)` | 发一条系统通知 |
| `$httpClient.get(地址或选项, 回调)`、`$httpClient.post(…)` | 发出网络请求，回调收到 `(错误, 响应, 正文)` |
| `console.log(…)` | 写一行日志，见[调试](#调试) |
| `setTimeout(…)` | 延后运行一段代码 |

`$done` 里写什么：

- **请求脚本**：`$done({})` 原样发出；`$done({ url, headers, body })` 改地址、请求头或
  正文；`$done({ response: { status, headers, body } })` 不发出请求，直接用这个响应回应。
- **响应脚本**：`$done({})` 原样返回；`$done({ status, headers, body })` 改状态码、响应头
  或正文。
- **定时脚本**：`$done()`。**面板脚本**：`$done({ title, content })`，面板显示这两项。

没调用 `$done` 的脚本会一直等到超时。`$persistentStore` 是所有模块的脚本共用的，键名最好
带上自己的前缀，免得和别的模块撞名。

### 不生效？这样查 {#调试}

1. **先看模块详情。** 写错或不支持的行会进“已跳过”，每行写明原因。脚本没下载下来时，
   也会写明原因，例如“脚本没下载下来。看看网络，再试一次。”。
2. **打开日志记录。** 在活动页切到“日志”，从右上角的 ⋯ 打开“日志设置”，打开“记录日志”
   （默认关闭）。之后 `console.log` 写的内容都会记下来，带 `[script]` 和脚本名；运行出错的
   带 `[Script Aborted]`，超时的带 `[Script Timeout]`。“日志”只显示最近的内容，更早的
   请导出日志查看。
3. **面板没有更新时**，面板上会写明原因：“连接后可刷新”、“这次没有刷新成功，可重试”，
   或者脚本还没下载好时的“暂时用不了”。
4. **改了模块或脚本之后**，在模块页长按这个模块（Mac 上右键点），选“更新”，Clash 会
   重新下载。手动新建的模块没有“更新”，在详情里点“编辑”修改。

### 示例

三个示例由浅入深，模块和脚本都放在 clash.md 上，直接就能加：点“在 Clash 中添加”，
或者把模块链接粘贴到“添加模块”。试完不要了，删掉就行。

#### 示例一：用设置项写一条规则

不需要 HTTPS 解密。模块的“设置”里有一个“域名”，默认 `example.com`；这个域名和它的
子域名都会直连。

[在 Clash 中添加](clash://install-module?url=https%3A%2F%2Fclash.md%2Fmodules%2Fexamples%2Frule-zh.txt) · 模块链接：`https://clash.md/modules/examples/rule-zh.txt`

<<< @/public/modules/examples/rule-zh.txt{ini}

**确认生效**：访问 example.com，在活动页的“连接”里看到它命中的是这条
`DOMAIN-SUFFIX` 规则、走直连。在“设置”里把域名改成别的，再到“规则” › “运行中的
规则”里搜这个域名，能看到规则已经换成新的域名。模块详情的“规则”分区显示的是模块
原文，里面的 <code v-pre>{{{域名}}}</code> 不会变。

#### 示例二：用响应脚本改写网页

需要 HTTPS 解密。脚本把[测试页](https://clash.md/modules/examples/try)上的
“还没有被模块改写”换成“设置”里的“文字”。

[在 Clash 中添加](clash://install-module?url=https%3A%2F%2Fclash.md%2Fmodules%2Fexamples%2Frewrite-zh.txt) · 模块链接：`https://clash.md/modules/examples/rewrite-zh.txt`

<<< @/public/modules/examples/rewrite-zh.txt{ini}

脚本 `rewrite-zh.js`：

<<< @/public/modules/examples/rewrite-zh.js

**确认生效**：

1. 按 [HTTPS 解密](#https-解密)安装并信任证书，确认“HTTPS 解密”已打开。
2. 在 Safari 打开测试页 `https://clash.md/modules/examples/try`，那一行变成
   “这一行已被 Clash 模块改写”。
3. 打开了日志记录时，“日志”里有一行 `已改写 https://clash.md/modules/examples/try`。

这个模块会把 clash.md 加进解密范围，试完建议删掉。

#### 示例三：定时脚本、通知和面板

不需要 HTTPS 解密。定时脚本每次运行都记下次数和时间、发一条通知；面板脚本读出这些记录，
显示在模块详情的“面板”里。两个脚本靠 `$persistentStore` 里同样的键传数据。

[在 Clash 中添加](clash://install-module?url=https%3A%2F%2Fclash.md%2Fmodules%2Fexamples%2Freminder-zh.txt) · 模块链接：`https://clash.md/modules/examples/reminder-zh.txt`

<<< @/public/modules/examples/reminder-zh.txt{ini}

定时脚本 `reminder-zh.js`：

<<< @/public/modules/examples/reminder-zh.js

面板脚本 `reminder-panel-zh.js`：

<<< @/public/modules/examples/reminder-panel-zh.js

**确认生效**：

1. 添加后，Clash 会请求通知权限，选“允许”。
2. 在模块详情的“设置”里，把“时间”改成 `* * * * *`（每分钟一次）。
3. 保持 Clash 打开并连接，每分钟会收到一条“定时提醒”。等不及？在“脚本”分区里
   左滑或长按“定时提醒”（Mac 上点它下面的“立即运行”），马上运行一次。
4. 在模块详情的“面板”里点 ↻，面板显示运行了几次、上次是什么时间。
5. 试完把“时间”改回 `0 9 * * *`，或者删掉这个模块。

## 使用前须知

- 只装你信得过的来源提供的模块：模块能重写网页内容、运行脚本，脚本还能自己发出
  网络请求。
- 证书在你的设备上生成，解密也只在本机隧道里进行，详见[隐私模型](/zh/guide/privacy-model)。
- 不需要 HTTPS 解密了，关掉开关就行；iPhone 与 iPad 还可以在“证书信任设置”里关掉对
  证书的信任。
