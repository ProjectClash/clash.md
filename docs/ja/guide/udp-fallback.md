---
title: UDPフォールバックの選び方
description: ノードがUDPを通せないと、Webやアプリの通信の一部がプロキシを通らず、自分のIPのまま出ていきます。UDPフォールバックで設定を1つ選べば防げます。
keywords:
  - Clash UDPフォールバック
  - QUIC 漏れ
  - QUICを拒否
  - IP漏れ 対策
  - UDP非対応 ノード
---

# UDPフォールバックの選び方 {#choosing-a-udp-fallback-setting}

ノードがUDPを通せないと、一部の通信がプロキシを通らず、自分のIPのまま出ていきます。ChatGPTやClaudeのようなサイトでは注意が必要です。QUICを使うため、実際のIPが見えてしまうことがあります。このすき間をふさぐのが、ClashのUDPフォールバックです。デフォルトはオフなので、自分でオンにしてください。

::: info 必要なもの
iPhone、iPad、MacのClash。Apple TVにはこの設定がありません。
:::

## 漏れるのはどんなとき {#when-it-leaks}

漏れるのは、選んだノードがUDPを通せないときだけです。

- HTTPとHTTPSのノード：UDPは通せません。
- NaiveProxyのノード：**UDP over TCP**をオンにしない限り通せません。
- Shadowsocks、VMess、Trojanなどのノード：UDPをオンにしない限り通せません。ノードの詳細を開いて、UDPの行を確認してください。

このとき、Webページやアプリが使うQUICの通信は、プロキシを通らず、そのまま直接出ていきます。実機のログを調べた例では、漏れたUDPの80%以上がポート443のQUICでした。

Hysteria2、TUICのノードと、UDPをオンにしたノードでは漏れません。UDPフォールバックが影響することもありません。

## 見分け方 {#how-to-tell}

次のどちらかに当てはまれば、漏れている可能性が高いです。

- ホームの**外部IP**カードに自分のアドレスが出ることがあり、更新すると正しいものに変わる。
- ログに、次のように`doesn't match any rule using DIRECT`で終わるUDPの行がある。

```text
[UDP] 192.0.2.10:52814 --> www.example.com:443 doesn't match any rule using DIRECT
```

## どの設定を選ぶか {#which-setting-to-pick}

| 設定 | どうなるか |
|---|---|
| **QUICを拒否** | ほとんどの場合はこれで十分です。Webページは自動でプロキシ経由に切り替わります。通話、FaceTime、ゲームはそのまま使えますが、実際のIPは見えたままです。 |
| 443と80のQUICを拒否 | 上と同じ働きで、あまり使われないポートも対象になります。 |
| プロキシを使えないUDPをすべて拒否 | プロキシを使えないUDPが漏れなくなります。ただし、ノードがUDPを通せないと、通話やゲームはつながりません。 |
| オフ | デフォルトです。構成に書かれたとおりに動きます。 |

## 設定の場所 {#where-to-find-it}

- **iPhoneとiPad**：その他 › クライアント設定 › UDPフォールバック。
- **Mac**：サイドバーの「その他」（⌘,）を開き、クライアント設定 › UDPフォールバック。
- **Apple TV**：ありません。

<figure class="guide-steps">
  <img src="/screenshots/guide/udp-1a-ja.webp" alt="「その他」ページにある「クライアント設定」" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/udp-1b-ja.webp" alt="「クライアント設定」にある「UDPフォールバック」。今は「オフ」" width="681" height="940" loading="lazy">
  <span>「その他」で「クライアント設定」をタップ</span>
  <span>「UDPフォールバック」をタップ</span>
</figure>

選んだ設定はすぐに反映され、すべてのプロファイルに適用されます。

<figure class="guide-steps">
  <img src="/screenshots/guide/udp-2a-ja.webp" alt="「UDPフォールバック」ページで「QUICを拒否」にチェックが付いたところ" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/udp-2b-ja.webp" alt="「クライアント設定」の「UDPフォールバック」に「QUICを拒否」と表示されている" width="681" height="940" loading="lazy">
  <span>「QUICを拒否」をタップ</span>
  <span>「QUICを拒否」と表示されれば完了</span>
</figure>

## いちばん簡単な解決法 {#the-easiest-fix}

Hysteria2やTUIC、UDPをオンにしたノードなど、UDPを通せるノードに切り替えれば、漏れは自然になくなります。
