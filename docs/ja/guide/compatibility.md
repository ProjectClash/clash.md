---
title: mihomo、sing-box、Surge、Quantumult X、Shadowrocket、Stash、Loonとの互換性
description: mihomo、sing-box、Surge、Quantumult X、Shadowrocket、Stash、LoonからClashへ移るには。プロファイルURL、YAMLの構成、サーバをそのまま持ち込む方法をまとめます。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Shadowrocketのリモートプロファイルはそのまま使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい。同じサブスクリプションURLをClashに追加してください。mihomo形式とBase64のノード一覧のどちらも使えます。Shadowrocketのモジュールは貼り付けたリンクからインストールできます。自分で作ったルールと設定は、Clashで設定し直す必要があります。"}},{"@type":"Question","name":"プロバイダの同じプロファイルURLは使えますか？","acceptedAnswer":{"@type":"Answer","text":"プロバイダがmihomo形式かBase64のノード一覧を返すなら使えます。アプリ名を見て返す内容を変えるプロバイダもあります。URLを追加できない場合は、ダウンロード元の識別をFlClashかClash Vergeに切り替えて、もう一度試してください。"}},{"@type":"Question","name":"同じサーバを使い続けられますか？","acceptedAnswer":{"@type":"Answer","text":"Clashがそのプロトコルと必要な設定に対応していれば使えます。"}},{"@type":"Question","name":"ss://リンクやBase64のノード一覧はどう使いますか？","acceptedAnswer":{"@type":"Answer","text":"プロファイルを追加 › ファイル › YAMLテキストを貼り付けに、好きなだけ貼り付けてください。Clashが既定のルールでプロファイルを作ります。使えないノードはスキップされ、件数が表示されます。すでにあるプロファイルに1つだけ追加する場合は、そのプロファイルのカスタムノードに貼り付けます。"}}]}'
---

# よく使われるプロキシアプリとの互換性

**結論から言うと：** サブスクリプションURLがmihomo形式かBase64のノード一覧を返すなら、
Clashに追加すればそれで終わりです。mihomoとStashの構成ファイルはそのまま取り込めます。
sing-box、Surge、Quantumult X、Shadowrocket、Loonから来る場合も、Clashがそのプロトコルに
対応していればサーバ（Clashではノードと呼びます）はそのまま動き、それらのアプリの
モジュールも貼り付けたリンクからインストールできます。

## いま使っているアプリを選ぶ

| 使っているアプリ | 移行の方法 | 詳細 |
| --- | --- | --- |
| Clash / mihomo | 構成ファイルを取り込むか、同じサブスクリプションURLを追加 | [mihomoとの互換性](/ja/guide/compatibility/mihomo) |
| Stash | 構成ファイルを取り込むか、同じサブスクリプションURLを追加。オーバーライドはモジュールとしてインストール | [Stashとの互換性](/ja/guide/compatibility/stash) |
| sing-box | mihomo形式を返すサブスクリプションURLを使うか、ノードを手動で追加 | [sing-boxとの互換性](/ja/guide/compatibility/sing-box) |
| Surge | mihomo形式を返すサブスクリプションURLを使う（Snellノードも可）。モジュールはそのままインストール | [Surgeとの互換性](/ja/guide/compatibility/surge) |
| Quantumult X | mihomo形式を返すサブスクリプションURLを使う。書き換え、フィルタ、タスクはモジュールとしてインストール | [Quantumult Xとの互換性](/ja/guide/compatibility/quantumult-x) |
| Shadowrocket | サブスクリプションURLをそのまま追加し、書き出した`.conf`からノードを取り込む。モジュールはそのままインストール | [Shadowrocketとの互換性](/ja/guide/compatibility/shadowrocket) |
| Loon | mihomo形式を返すサブスクリプションURLを使う。プラグインはモジュールとしてインストール | [Loonとの互換性](/ja/guide/compatibility/loon) |

## 持ち込めるもの {#three-kinds-of-compatibility}

- **構成の全体**：mihomo形式のファイルなら、そのまま取り込めます。
- **サブスクリプションURL**：mihomo形式はそのまま使えます。ノード一覧（Base64）だけを返す
  ものでも、既定のルールとともに使えます。
- **サーバ**：Clashがそのプロトコルに対応していれば使えます。
- **ほかのアプリのモジュール**：リンクを貼り付けてください。Clashが使えない部分は
  **スキップ**に並びます。

ほかのアプリにしかない設定やルールは引き継がれません。Clash自身のルールと設定で
作り直してください。

## Clashが直接取り込めるもの

| 手元にあるもの | Clashでの操作 |
| --- | --- |
| mihomoの構成ファイル | そのまま取り込む |
| サブスクリプションURL（mihomo形式またはBase64のノード一覧） | **プロファイルを追加**に貼り付ける。追加できない場合は[ダウンロード元の識別](#how-remote-requests-identify-clash)を変える |
| サブスクリプションURLのQRコード | 読み取る |
| `ss://`や`vmess://`などのノードリンク、またはBase64のノード一覧 | **プロファイルを追加 › ファイル › YAMLテキストを貼り付け**に貼り付けてプロファイルを作る。すでにあるプロファイルに追加する場合は、そのプロファイルの**カスタムノード**に1つずつ貼り付ける |
| Shadowrocketから書き出した`.conf` | **プロファイルを追加 › ファイル**から取り込む。取り込まれるのはノードだけ |
| ほかのアプリのモジュールリンク | **モジュールを追加**に貼り付ける |

[プロトコルの一覧](/ja/guide/protocols)も見てください。

## モジュール {#modules}

ほかのアプリのモジュールは、変更なしでClashの[モジュール](/ja/guide/modules)で動きます。
**モジュール**のページで**モジュールを追加**を選び、リンクを貼り付けてください。Clashは
まずファイルの中身を見るので、変わった拡張子でもたいていは問題ありません。

| モジュール | 動くもの | スキップされるもの |
| --- | --- | --- |
| Surgeのモジュール（`.sgmodule`）、Shadowrocketのモジュール（`.module`） | ルール、書き換え、ローカルマッピング、スクリプト、HTTPS復号のホスト名（`[MITM]`）、`[Host]`、パネル | ノード（`[Proxy]`）やプロキシグループ（`[Proxy Group]`）を追加するもの |
| Loonのプラグイン（`.plugin`、`.lpx`） | ルール、書き換え、スクリプト、HTTPS復号のホスト名。`[Argument]`はモジュールの**設定**になります | `[General]`の一部。読まれるキーは一部だけです |
| Stashのオーバーライド（`.stoverride`） | ルールとルールプロバイダ、`http`以下のHTTPS復号・書き換え・スクリプト、スケジュールのスクリプト。タイルはパネルになります | ノード（`proxies`）を追加するもの |
| Quantumult Xのリソース（`.conf`、`.snippet`） | `[rewrite_local]`、`[mitm]`、`[filter_local]`、`[task_local]`のセクション | `rewrite_remote`や`filter_remote`で指定したリモートリソース。そのリンクは1つずつ別のモジュールとして追加してください |

どの形式でも、DNSスクリプト、ルールスクリプト、別の証明書に差し替える行は反映されません。
スキップされた行とその理由は、モジュールの詳細の**スキップ**で確かめられます。

モジュールはiPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で動きます。Apple TVは
対応していません。

## Clashがダウンロード時に名乗る名前 {#how-remote-requests-identify-clash}

Clashはサブスクリプションをダウンロードするとき、既定では次のような`User-Agent`で
名乗ります。

```http
User-Agent: clash.meta/1.19.33 Clash/v1.0.13.152 Darwin/25.0.0 iPhone18,2
```

`clash.meta/1.19.33`はコアのバージョンです。mihomoと同じ書き方なので、サービスはClashに
mihomo形式の構成を返します。そのあとにクライアントのバージョンとビルド番号、システムの
Darwinのバージョン（「iOS 26」のような表記ではありません）、そして`iPhone18,2`のような
デバイスの機種名が続きます。`User-Agent`にアカウント、デバイス名、広告識別子は含まれません。

別のものを送るには次のようにします。

- **構成ごとに変える**：その構成のページで**一般構成 › ダウンロード時のUser-Agent**を
  入力します。その構成のダウンロードは入力した値を使います。
- **特定のアプリしか受け付けないサービス向け**：**その他 › アプリ設定 › クライアント設定
  › ダウンロード元の識別 › プロファイルURLの互換性**を開き、FlClashかClash Vergeを
  選びます。Apple TVでは**その他 › User-Agent**です。選択肢はClash（既定）、FlClash、
  Clash Vergeの3つで、独自の値は入力できません。

## よくある質問

### Shadowrocketのリモートプロファイルはそのまま使えますか？

はい。同じサブスクリプションURLをClashに追加してください。mihomo形式とBase64のノード
一覧のどちらも使えます。Shadowrocketのモジュールは貼り付けたリンクからインストール
できます。自分で作ったルールと設定は、Clashで設定し直す必要があります。
[Shadowrocketとの互換性ガイド](/ja/guide/compatibility/shadowrocket)を見てください。

### プロバイダの同じプロファイルURLは使えますか？

プロバイダがmihomo形式かBase64のノード一覧を返すなら使えます。アプリ名を見て返す内容を
変えるプロバイダもあります。URLを追加できない場合は、
[ダウンロード元の識別](#how-remote-requests-identify-clash)をFlClashかClash Vergeに
切り替えて、もう一度試してください。

### 同じサーバを使い続けられますか？

Clashがそのプロトコルと必要な設定に対応していれば使えます。

### `ss://`リンクやBase64のノード一覧はどう使いますか？

**プロファイルを追加 › ファイル › YAMLテキストを貼り付け**に、好きなだけ貼り付けて
ください。Clashが既定のルールでプロファイルを作ります。使えないノードはスキップされ、
件数が表示されます。すでにあるプロファイルに1つだけ追加する場合は、そのプロファイルの
**カスタムノード**に貼り付けます。

### 互換性があると提携しているのですか？

いいえ。ほかのアプリの名前を出すのは、どの構成とプロトコルがClashで動くかを示すためだけ
です。Clashアプリ（[`ProjectClash/Clash-Client`](https://github.com/ProjectClash/Clash-Client)）
と、その中核となるClash Core（[`ProjectClash/Clash`](https://github.com/ProjectClash/Clash)）は、
独立したチームであるProjectClashが開発・保守しています。

公式のClashは[App Store](https://apps.apple.com/app/id6794257189)で入手してください。
公式のリリースが出るのはここだけです。iPhone、iPad、Mac、Apple TVでネイティブに動作し、
完全にオープンソースで、完全に無料です。コアはmihomoやsing-tunを含むオープンソースの
プロジェクトの上に作られています。

私たちはDreamacroのClash（`Dreamacro/clash`）ではなく、ましてFndroidのClash for
Windows（`Fndroid/clash_for_windows_pkg`）でもありません。どちらも2023年11月にGitHubから
削除されました。私たちがApp Storeに登場したのは2026年8月で、どちらの作者とも関係は
ありません。

従来のClashのプロファイルはこれまでどおり動き、ルールも同じように動きます。
