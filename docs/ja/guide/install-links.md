---
title: プロバイダ向けワンタップ読み込み
description: "プロキシ事業者の管理画面に「Clashに追加」ボタンを置けば、利用者はワンタップでサブスクリプションを追加できます。リンクの書き方、選ぶべきルール、対応バージョンを説明します。"
keywords:
  - Clash ワンタップ読み込み
  - hako://install-config
  - clash://install-config
  - プロキシ事業者 管理画面
  - Clash サブスクリプション 追加
---

# プロバイダ向けワンタップ読み込み {#one-tap-import-for-providers}

管理画面に「Clashに追加」ボタンを置きましょう。一度タップして確認するだけで、サブスクリプションが追加されます。コピーも貼り付けも要りません。

## 読み込みリンクの書き方 {#how-to-write-the-import-link}

```text
hako://install-config?rules=<rule scheme>&url=<encoded subscription URL>
```

::: tip 対応バージョン
iPhoneとiPadは1.0.21 (248)以降、Macは1.0.21 (203)以降で使えます。それより前のバージョンでは`clash://install-config`を使ってください。詳しくは[対応バージョン](#supported-versions)をご覧ください。
:::

| パラメータ | 必須？ | 入れる内容 |
| --- | --- | --- |
| `url` | 必須 | エンコードしたサブスクリプションURL。[完全な例](#full-example)を参照。 |
| `rules` | 任意 | 読み込み後に使うルール：`default`、`lazy`、`original`のいずれか。 |

| `rules`の値 | Clashでの表示 | 利用者が手にするもの |
| --- | --- | --- |
| `default` | デフォルトのルール | 事業者のノードと、Clash標準のルールとDNS |
| `lazy` | おまかせルール | 事業者のノードと、ClashのおまかせルールとDNS |
| `original` | オリジナル | 事業者の構成をそのまま。ノード、DNS、ルールは変わりません |

::: tip 事業者の方にはoriginalがおすすめ
`original`なら、用意した構成がそのまま利用者に届きます。ノードもDNSもルールも、設定したとおりです。

「デフォルトのルール」や「おまかせルール」では、構成に書いたDNSとルールは適用されず、一部のノードに接続できないことがあります。

サブスクリプションにルールがない場合、Clashは自動で「デフォルトのルール」に切り替え、利用者に知らせます。
:::

- `rules`を省略したり書き間違えたりしても、エラーにはならず、サブスクリプションは読み込まれます。
- 読み込み済みのサブスクリプションのリンクをもう一度タップしても、ルールは変わりません。

## 完全な例 {#full-example}

サブスクリプションURL：

```text
https://example.com/sub?token=xxx
```

エンコード後：

```text
https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

読み込みリンク（オリジナルを使用）：

```text
hako://install-config?rules=original&url=https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

管理画面でJavaScriptを使っているなら、1行で済みます。

```js
const link = 'hako://install-config?rules=original&url=' + encodeURIComponent(subscribeUrl)
```

::: warning サブスクリプションURLは必ずエンコードする
エンコードしないと、サブスクリプションを読み込めないことがあります。
:::

## タップすると表示される内容 {#what-people-see-when-they-tap-it}

Clashはまず確認画面を出し、サブスクリプションURLを表示します。リンクに`rules`があれば、ルールスキームも表示します。**追加**をタップするまで何も読み込まれません。**追加しない**を選べば、何も起こりません。

iPhone、iPad、Macのどれでも同じです。Apple TVはリンクからの読み込みに対応していません。

読み込みリンクは、Clashの**プロファイルを追加**に貼り付けることも、QRコードとして読み取ることもできます。どちらの場合も、`rules`で指定したルールが選ばれます。

## 対応バージョン {#supported-versions}

| 機能 | iPhoneとiPad | Mac |
| --- | --- | --- |
| `hako://`リンクで読み込み | 1.0.21 (248)以降 | 1.0.21 (203)以降 |
| `rules`でルールを指定 | 1.0.15 (190)以降 | 1.0.17 (151)以降 |
| モジュールのワンタップインストール | 1.0.13 (131)以降 | 1.0.15 (98)以降 |

それより前のバージョンは`rules`を無視しますが、サブスクリプションは読み込まれます。

App Store版はまだ`hako://`に対応していません。更新されるまでは`clash://install-config`のボタンも残し、2つを並べて置いてください。App Store版の更新後は、`hako://`だけで十分です。

## clash://との違い {#how-it-differs-from-clash}

`hako://`リンクはClashを開きます。`clash://`リンクは、ほかのプロキシアプリが入っていると、そちらで開くことがあります。

先頭部分を除けば、2つのリンクの書き方は同じです。以前からの`clash://`、`clashmeta://`、`flclash://`リンクも引き続き使えます。

`clash://`リンクに`rules`を付けるときは、このページの例のように`url`の前に置いてください。後ろに置くと、ほかのアプリで開いたときにサブスクリプションURLが壊れることがあります。

## モジュールのワンタップインストール {#one-tap-install-for-modules}

```text
hako://install-module?url=<encoded module link>
```

先頭は`clash://`でもかまいません。リンクを開いて確認すると、モジュールがインストールされます。モジュールの書き方は[モジュールとHTTPS復号](/ja/guide/modules)をご覧ください。

## アプリごとに違う形式を返している場合 {#does-your-dashboard-send-different-formats-to-different-apps}

Clashにはmihomo形式を返してください。Clashがダウンロード時に名乗る名前（User-Agent）は、[ダウンロード時のClashの名乗り方](/ja/guide/compatibility#how-remote-requests-identify-clash)をご覧ください。
