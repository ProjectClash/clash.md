---
title: プロバイダ向けワンタップ取り込み
description: "プロバイダのダッシュボードに「Clashに追加」ボタンを置けば、利用者はワンタップでサブスクリプションを追加できます。リンクの書き方、ルールの選ばせ方、対応バージョンをまとめます。"
keywords:
  - Clash ワンタップ取り込み
  - hako://install-config
  - clash://install-config
  - プロバイダ ダッシュボード
  - サブスクリプションを取り込む
---

# プロバイダ向けワンタップ取り込み

ダッシュボードに「Clashに追加」ボタンを置きます。タップ1回、確認1回で
サブスクリプションが追加されます。コピーして貼り付ける必要はありません。

## 取り込みリンクの書き方

```text
hako://install-config?rules=<rule scheme>&url=<encoded subscription URL>
```

::: tip 対応バージョン
iPhoneとiPadは1.0.21（248）以降、Macは1.0.21（203）以降で動きます。それより前の
バージョンでは`clash://install-config`を使ってください。
[対応バージョン](#supported-versions)を参照してください。
:::

| パラメータ | 必須 | 入れる内容 |
| --- | --- | --- |
| `url` | 必須 | サブスクリプションのURLをエンコードしたもの。[完全な例](#full-example)を参照してください。 |
| `rules` | 任意 | 取り込み後に使うルール。`default`、`lazy`、`original`のいずれか。 |

| `rules`の値 | Clashでの表示 | 利用者が受け取るもの |
| --- | --- | --- |
| `default` | 既定のルール | 自分のノードと、Clash自身のルール・DNS |
| `lazy` | 遅延ルール | 自分のノードと、Clashの遅延ルール・DNS |
| `original` | 元のまま | 構成全体。ノード、DNS、ルールは変更されません |

::: tip プロバイダはoriginalを使ってください
`original`なら、利用者は用意したとおりの環境を受け取ります。ノード、DNS、ルールが
すべて設定したままです。

既定のルールや遅延ルールでは、構成にあるDNSとルールが適用されず、接続できないノードが
出ることもあります。

サブスクリプションにルールがない場合、Clashは自分で既定のルールに切り替え、その旨を
利用者に伝えます。
:::

- `rules`を書かない、または誤っていても、サブスクリプションはエラーなく取り込まれます。
- すでに取り込んだサブスクリプションに対してリンクをもう一度タップしても、ルールは
  変わりません。

## 完全な例 {#full-example}

サブスクリプションのURL：

```text
https://example.com/sub?token=xxx
```

エンコードしたもの：

```text
https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

取り込みリンク（元のままを使う場合）：

```text
hako://install-config?rules=original&url=https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

ダッシュボードがJavaScriptなら、1行で済みます。

```js
const link = 'hako://install-config?rules=original&url=' + encodeURIComponent(subscribeUrl)
```

::: warning サブスクリプションのURLは必ずエンコードしてください
エンコードしないと、サブスクリプションが取り込まれないことがあります。
:::

## 利用者に見えるもの

Clashはまず確認を出し、サブスクリプションのURLと、リンクに`rules`があればそのルール
構成も表示します。**追加**をタップするまで何も取り込まれません。
**追加しない**なら何も起きません。

iPhone、iPad、Macで同じように動きます。Apple TVはリンクからの取り込みに対応していません。

利用者は取り込みリンクをClashの**プロファイルを追加**に貼り付けることも、QRコードとして
読み取ることもできます。どちらの場合も`rules`のルールが選ばれます。

## 対応バージョン {#supported-versions}

| 機能 | iPhoneとiPad | Mac |
| --- | --- | --- |
| `hako://`リンクでの取り込み | 1.0.21（248）以降 | 1.0.21（203）以降 |
| `rules`でのルール指定 | 1.0.15（190）以降 | 1.0.17（151）以降 |
| モジュールのワンタップ取り込み | 1.0.13（131）以降 | 1.0.15（98）以降 |

それより前のバージョンは`rules`を無視しますが、サブスクリプションは取り込まれます。

App Store版はまだ`hako://`に対応していません。更新されるまでは
`clash://install-config`のボタンを残し、2つを並べて置いてください。App Store版が
更新されたら、`hako://`だけで十分です。

## clash://との違い

`hako://`リンクはClashを開きます。`clash://`リンクは、利用者が別のプロキシアプリを
入れていると、そちらが開くことがあります。

始まり方が違うだけで、2つのリンクの書き方は同じです。古い`clash://`、
`clashmeta://`、`flclash://`のリンクも引き続き動きます。

`clash://`リンクに`rules`を付ける場合は、このページの例と同じく`url`より前に置いて
ください。そうしないと、リンクが別のアプリで開いたときにサブスクリプションのURLが
壊れることがあります。

## モジュールのワンタップ取り込み {#one-tap-install-for-modules}

```text
hako://install-module?url=<encoded module link>
```

`clash://`で始めても動きます。利用者が開いて確認すると、モジュールがインストールされます。
モジュールの書き方は[モジュールとHTTPS復号](/ja/guide/modules)を見てください。

## アプリごとに違う形式を返していますか

Clashにはmihomo形式を返してください。Clashがダウンロード時に名乗る名前
（User-Agent）は、
[Clashがダウンロード時に名乗る名前](/ja/guide/compatibility#how-remote-requests-identify-clash)
にあります。
