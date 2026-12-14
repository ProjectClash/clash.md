---
title: ClashはQuantumult Xと互換がありますか？
description: Quantumult Xのリモートプロファイル、ノード、ポリシー、書き換え、フィルタのニーズをiOSのClashへ移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/quantumult-x
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/quantumult-x
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/quantumult-x
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Quantumult Xの構成はどうやってClashに移しますか？","acceptedAnswer":{"@type":"Answer","text":"最も簡単なのは、プロバイダがmihomo形式で返すサブスクリプションURLを使うことです。単体のノードは共有リンクとして貼り付けるか、手動で追加できます。ローカルの書き換え、フィルタ、タスクのスニペットは、貼り付けたリンクからモジュールとしてインストールできます。振り分けのルールはClashで設定し直す必要があります。"}},{"@type":"Question","name":"Quantumult XのリモートプロファイルはClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"プロバイダがmihomo形式を返せるなら使えます。単体のノードは、プロファイルのカスタムノードに入れるか、ノードエディタで手動で追加することもできます。"}}]}'
---

# ClashはQuantumult Xと互換がありますか？

**よく使うノードはそのまま動き、書き換え、フィルタ、タスクはモジュールとしてインストール
できます。振り分けのルールは、Clashで設定し直す必要があります。**

Quantumult Xには独自の
[構成の文法](https://github.com/crossutility/Quantumult-X/blob/master/sample.conf)が
あります。移行するときは、ノードをサブスクリプションURLで取り込むか手動で追加し、
ローカルの書き換え、フィルタ、タスクのスニペットをモジュールとしてインストールし、
振り分けはClashのルールで作り直します。

## 再利用できるもの

- mihomo形式かBase64のノード一覧を返すサブスクリプションURL
- `ss://`、`ssr://`、`vmess://`などのノードリンク。**プロファイルを追加 › ファイル ›
  YAMLテキストを貼り付け**に貼り付けるか、プロファイルの**カスタムノード**に貼り付けます
- 設定からノードエディタで追加し直せる、そのほかのサーバ

## 移行の手順

1. プロバイダにmihomo（Clash）形式のサブスクリプションURLを求めます。
2. Clashで**プロファイルを追加**から追加します。追加できない場合は
   **ダウンロード元の識別**を切り替えます（[場所](/ja/guide/compatibility#how-remote-requests-identify-clash)）。
3. ノードリンクやBase64のノード一覧を**プロファイルを追加 › ファイル › YAMLテキストを
   貼り付け**に貼り付けてプロファイルを作ります。すでにあるプロファイルに追加する場合は、
   そのプロファイルの**カスタムノード**に1つずつ貼り付けます。
4. 振り分けをClashのルールで作り直します。

## 書き換えとタスクはどう取り込みますか？

`.conf`や`.snippet`で終わるリソース、または`[rewrite_local]`、`[mitm]`、
`[filter_local]`、`[task_local]`のセクションを持つリソースは、Clashの
[モジュール](/ja/guide/modules)にそのままインストールできます。**モジュール**のページで
**モジュールを追加**を選び、リンクを貼り付けてください。

- `[rewrite_local]`：リダイレクト、リクエストとレスポンスのボディ変更、ヘッダー変更、
  スクリプトがすべて動きます
- `[mitm]`：ホスト名がHTTPS復号に追加されます
- `[filter_local]`：ルールが動きます
- `[task_local]`：各項目がスケジュールのスクリプトになります

`rewrite_remote`や`filter_remote`で指定したリモートリソースは自動では取得されません。
代わりに、そのリソースのリンクを1つずつ別のモジュールとして追加してください。DNS
スクリプトと証明書の差し替えはスキップされ、その理由はモジュールの詳細の**スキップ**に
出ます。

モジュールはiPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で動きます。Apple TVは
対応していません。

## Clashで設定し直すもの {#what-to-configure-during-migration}

- Quantumult X独自の文法で書いた振り分けのルール。Clashのルールとして書き直します
- アプリの設定。使い方に合わせて整えます

プロトコルと設定が一致すれば、同じサーバにそのまま接続できます。

[互換性の概要](/ja/guide/compatibility)に戻る。
