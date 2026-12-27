---
title: ClashはQuantumult Xと互換性がありますか？
description: Quantumult Xのリモートプロファイル、ノード、ポリシー、書き換え、フィルタをiOS版Clashに移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/quantumult-x
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/quantumult-x
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Quantumult Xの構成をClashに移すには？","acceptedAnswer":{"@type":"Answer","text":"いちばん簡単なのは、プロキシ事業者のmihomo形式のサブスクリプションURLを使う方法です。個別のノードは、共有リンクを貼り付けるか、手動で追加できます。ローカルの書き換え、フィルタ、タスクのスニペットは、リンクを貼り付ければモジュールとしてインストールできます。ルーティングルールはClashで設定し直す必要があります。"}},{"@type":"Question","name":"Quantumult XのリモートプロファイルをClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい。プロキシ事業者がmihomo形式を配信できれば使えます。個別のノードは、「プロキシ」を開き、右上の+をタップしてリンクを貼り付けるか、ノードエディタで手動で追加できます。"}}]}'
---

# ClashはQuantumult Xと互換性がありますか？ {#is-clash-compatible-with-quantumult-x}

**一般的なノードは引き続き使え、書き換え、フィルタ、タスクはモジュールとしてインストールできます。ルーティングルールはClashで設定し直す必要があります。**

Quantumult Xには独自の[構成の構文](https://github.com/crossutility/Quantumult-X/blob/master/sample.conf)があります。移行するときは、ノードをサブスクリプションURLで読み込むか手動で追加し、ローカルの書き換え、フィルタ、タスクのスニペットはモジュールとしてインストールします。振り分けはClashのルールで作り直してください。

## 引き続き使えるものは？ {#what-can-be-reused}

- mihomo形式またはBase64のノードリストを配信するサブスクリプションURL
- `ss://`、`ssr://`、`vmess://`などのノードリンク：**プロファイルを追加（＋） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け**（Macでは2番目が**ソースを追加**）に貼り付けるか、下の手順で使用中のプロファイルに追加します
- その他のサーバ：設定を見ながらノードエディタで追加し直せるもの

## 移行の手順 {#how-to-migrate}

1. プロキシ事業者に、mihomo（Clash）形式のサブスクリプションURLがあるか問い合わせます。
2. Clashの**プロファイルを追加**で追加します。追加できないときは**ダウンロード識別子**を切り替えます（[設定の場所](/ja/guide/compatibility#how-remote-requests-identify-clash)）。
3. ノードリンクとBase64のノードリストは**プロファイルを追加（＋） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け**（Macでは2番目が**ソースを追加**）に貼り付けて、プロファイルを作成します。iPhoneとiPadで先にノードの一覧が表示された場合は、いちばん下までスクロールして**ノードを作成**をタップし、**ファイル**を選びます。使用中のプロファイルに追加するには、**プロキシ**を開き、右上の+をタップしてリンクを貼り付けます（Macでは+をクリックし、**共有リンクから追加…**を選びます）。
4. 振り分けをClashのルールで作り直します。

## 書き換えとタスクを読み込むには？ {#how-do-i-import-rewrites-and-tasks}

拡張子が`.conf`または`.snippet`のリソースや、`[rewrite_local]`、`[mitm]`、`[filter_local]`、`[task_local]`のセクションがあるリソースは、Clashの[モジュール](/ja/guide/modules)に直接インストールできます。**モジュール**ページで**モジュールを追加**を選び、リンクを貼り付けてください。

- `[rewrite_local]`：リダイレクト、リクエストとレスポンスの本文の変更、ヘッダーの変更、スクリプトがすべて動作します。
- `[mitm]`：ホスト名がHTTPS復号に追加されます。
- `[filter_local]`：ルールが動作します。
- `[task_local]`：各項目が定期実行のスクリプトになります。

`rewrite_remote`や`filter_remote`で指定されたリモートリソースは、自動では取得されません。`rewrite_remote`のリンクは、1つずつモジュールとして追加できます。`filter_remote`のルールリストは追加できません。DNSスクリプトと証明書の差し替えはスキップされます。理由はモジュールの詳細の**スキップ**で確認できます。

モジュールは、iPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で使えます。Apple TVは対応していません。

## Clashで設定し直すもの {#what-to-configure-during-migration}

- Quantumult X独自の構文で書いたルーティングルール：Clashのルールに書き直します
- アプリの設定：使い方に合わせて設定します

プロトコルと設定が一致していれば、同じサーバにそのまま接続できます。

[互換性の概要](/ja/guide/compatibility)に戻る。
