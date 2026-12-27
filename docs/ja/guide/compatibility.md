---
title: Clashとmihomo、sing-box、Surge、Quantumult X、Shadowrocket、Stash、Loonの互換性
description: mihomo、sing-box、Surge、Quantumult X、Shadowrocket、Stash、LoonからClashへ。プロファイルURL、YAML構成、サーバの引き継ぎ方を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Shadowrocketのリモートプロファイルをそのまま使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい。同じサブスクリプションURLをClashに追加してください。mihomo形式もBase64のノードリストも使えます。Shadowrocketのモジュールは、リンクを貼り付ければインストールできます。自分で作ったルールや設定は、Clashで設定し直す必要があります。"}},{"@type":"Question","name":"プロキシ事業者の同じプロファイルURLを使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい。事業者がmihomo形式またはBase64のノードリストを配信していれば使えます。アプリの名前によって配信内容を変える事業者もあります。URLを追加できないときは、ダウンロード識別子をFlClashまたはClash Vergeに切り替えて、もう一度お試しください。"}},{"@type":"Question","name":"同じサーバを使い続けられますか？","acceptedAnswer":{"@type":"Answer","text":"はい。Clashがそのプロトコルと、必要な設定すべてに対応していれば使えます。"}},{"@type":"Question","name":"ss://リンクやBase64のノードリストはどう使いますか？","acceptedAnswer":{"@type":"Answer","text":"プロファイルを追加（＋） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け（Macでは2番目がソースを追加）に、必要な数だけ貼り付けます。Clashがデフォルトのルールでプロファイルを作成します。使えないノードはスキップされ、その数が表示されます。使用中のプロファイルに追加するには、プロキシを開き、右上の+をタップしてリンクを貼り付けます（Macでは+をクリックし、共有リンクから追加…を選びます）。"}}]}'
---

# 主要なプロキシアプリとClashの互換性 {#clash-compatibility-with-popular-proxy-apps}

**結論から言うと、** サブスクリプションURLがmihomo形式かBase64のノードリストを配信していれば、Clashに追加するだけで使えます。mihomoとStashの構成ファイルは、そのまま読み込めます。sing-box、Surge、Quantumult X、Shadowrocket、Loonから移る場合も、Clashが対応するプロトコルのサーバ（Clashでは「ノード」と呼びます）は引き続き使えます。これらのアプリのモジュールは、リンクを貼り付ければインストールできます。

## 今使っているアプリから選ぶ {#choose-the-app-you-use-now}

| 今使っているアプリ | 移行方法 | 詳細 |
| --- | --- | --- |
| Clash / mihomo | 構成ファイルを読み込むか、同じサブスクリプションURLを追加 | [mihomoとの互換性](/ja/guide/compatibility/mihomo) |
| Stash | 構成ファイルを読み込むか、同じサブスクリプションURLを追加。オーバーライドはモジュールとしてインストール | [Stashとの互換性](/ja/guide/compatibility/stash) |
| sing-box | mihomo形式を配信するサブスクリプションURLを使うか、構成全体を貼り付け | [sing-boxとの互換性](/ja/guide/compatibility/sing-box) |
| Surge | mihomo形式を配信するサブスクリプションURLを使用（Snellノードも使えます）。モジュールは直接インストール | [Surgeとの互換性](/ja/guide/compatibility/surge) |
| Quantumult X | mihomo形式を配信するサブスクリプションURLを使用。書き換え、フィルタ、タスクはモジュールとしてインストール | [Quantumult Xとの互換性](/ja/guide/compatibility/quantumult-x) |
| Shadowrocket | サブスクリプションURLをそのまま追加。書き出した`.conf`からノードも読み込めます。モジュールは直接インストール | [Shadowrocketとの互換性](/ja/guide/compatibility/shadowrocket) |
| Loon | mihomo形式を配信するサブスクリプションURLを使用。プラグインはモジュールとしてインストール | [Loonとの互換性](/ja/guide/compatibility/loon) |

## 引き継げるもの {#three-kinds-of-compatibility}

- **構成全体**：mihomo形式のファイルなら、そのまま読み込めます。
- **サブスクリプションURL**：mihomo形式でも、ノードリスト（Base64）だけのものでも追加できます。中のノードが、デフォルトのルールで使われます。mihomo形式で元のプロキシグループとルールを使うには、プロファイルを開き、**ルールスキーム**で**オリジナルの構成**を選びます。Apple TVでは、**ルール**を**プロファイル本来のルール**にします。
- **サーバ**：Clashがそのプロトコルに対応していれば使えます。
- **ほかのアプリのモジュール**：リンクを貼り付けます。Clashで使えない部分は**スキップ**に一覧表示されます。

ほかのアプリにしかない設定やルールは引き継げません。Clashのルールと設定で作り直してください。

## Clashに直接読み込めるものは？ {#what-can-clash-import-directly}

| 手元にあるもの | Clashでの操作 |
| --- | --- |
| mihomoの構成ファイル | そのまま読み込む |
| サブスクリプションURL（mihomo形式またはBase64のノードリスト） | **プロファイルを追加**に貼り付ける。追加できないときは[ダウンロード識別子](#how-remote-requests-identify-clash)を変更 |
| サブスクリプションURLのQRコード | 読み取る |
| `ss://`や`vmess://`などのノードリンク、またはBase64のノードリスト | **プロファイルを追加（＋） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け**（Macでは2番目が**ソースを追加**）に貼り付けて、プロファイルを作成。使用中のプロファイルに追加するには、**プロキシ**を開き、右上の+をタップしてリンクを貼り付けます（Macでは+をクリックし、**共有リンクから追加…**を選びます） |
| Shadowrocketから書き出した`.conf` | [こちらの手順](/ja/guide/compatibility/shadowrocket#conf)で読み込む。読み込まれるのはノードだけ |
| ほかのアプリのモジュールリンク | **モジュールを追加**に貼り付ける |

[対応プロトコルの一覧](/ja/guide/protocols)もご覧ください。

## モジュール {#modules}

ほかのアプリのモジュールは、手を加えずにClashの[モジュール](/ja/guide/modules)で使えます。**モジュール**ページで**モジュールを追加**を選び、リンクを貼り付けてください。Clashはまずファイルの中身を見て判断するので、拡張子が一般的でなくても、たいていは問題ありません。

| モジュールの種類 | 使えるもの | スキップされるもの |
| --- | --- | --- |
| Surgeモジュール（`.sgmodule`）、Shadowrocketモジュール（`.module`） | ルール、書き換え、ローカルマッピング、スクリプト、HTTPS復号の対象ホスト名（`[MITM]`）、`[Host]`、パネル | ノード（`[Proxy]`）やプロキシグループ（`[Proxy Group]`）を追加する部分 |
| Loonプラグイン（`.plugin`、`.lpx`） | ルール、書き換え、スクリプト、HTTPS復号の対象ホスト名。`[Argument]`はモジュールの**設定**になります | `[General]`の一部。読み取るキーは限られます |
| Stashオーバーライド（`.stoverride`） | ルールとルールプロバイダ、`http`以下のHTTPS復号・書き換え・スクリプト、定期実行のスクリプト。タイルはパネルになります | ノード（`proxies`）を追加する部分 |
| Quantumult Xのリソース（`.conf`、`.snippet`） | `[rewrite_local]`、`[mitm]`、`[filter_local]`、`[task_local]`の各セクション | `rewrite_remote`や`filter_remote`で指定されたリモートリソース。`rewrite_remote`のリンクは、1つずつモジュールとして追加できます。`filter_remote`のルールリストは追加できません |

どの形式でも、DNSスクリプト、ルールスクリプト、証明書を差し替える行は反映されません。どの行がなぜスキップされたかは、モジュールの詳細を開いて**スキップ**で確認できます。

モジュールは、iPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で使えます。Apple TVは対応していません。

## ダウンロード時のClashの名乗り方 {#how-remote-requests-identify-clash}

Clashはサブスクリプションをダウンロードするとき、デフォルトで次のような`User-Agent`を名乗ります。

```http
User-Agent: clash.meta/1.19.35 Clash/v1.0.22.272 Darwin/25.0.0 iPhone18,2
```

`clash.meta/1.19.35`はコアのバージョンです。mihomoと同じ書き方なので、サービス側はmihomo形式の構成をClashに返します。その後ろに、クライアントのバージョンとビルド番号、システムのDarwinバージョン（「iOS 26」のようなバージョンではありません）、`iPhone18,2`のようなデバイスのモデルが続きます。`User-Agent`にアカウント、デバイス名、広告識別子は含まれません。

別の名前を送るには：

- **1つの構成の中のダウンロードだけ変える**：その構成のページで**一般構成 › ダウンロードのUser-Agent**に入力します。構成の中のノードリンクとルールセットのダウンロードに使われます。サブスクリプションURL自体には、下の「ダウンロード識別子」が使われます。
- **特定のアプリしか受け付けないサービスの場合**：**その他 › クライアント設定 › ダウンロード識別子 › プロファイルURLの互換性**でFlClashまたはClash Vergeを選びます。Apple TVでは**その他 › User-Agent**です。選べるのはClash（デフォルト）、FlClash、Clash Vergeの3つで、自由入力はできません。

## よくある質問 {#frequently-asked-questions}

### Shadowrocketのリモートプロファイルをそのまま使えますか？ {#can-i-reuse-my-shadowrocket-remote-profile}

はい。同じサブスクリプションURLをClashに追加してください。mihomo形式もBase64のノードリストも使えます。Shadowrocketのモジュールは、リンクを貼り付ければインストールできます。自分で作ったルールや設定は、Clashで設定し直す必要があります。詳しくは[Shadowrocketとの互換性](/ja/guide/compatibility/shadowrocket)をご覧ください。

### プロキシ事業者の同じプロファイルURLを使えますか？ {#can-i-use-the-same-provider-profile-url}

はい。事業者がmihomo形式またはBase64のノードリストを配信していれば使えます。アプリの名前によって配信内容を変える事業者もあります。URLを追加できないときは、[ダウンロード識別子](#how-remote-requests-identify-clash)をFlClashまたはClash Vergeに切り替えて、もう一度お試しください。

### 同じサーバを使い続けられますか？ {#can-i-keep-using-the-same-server}

はい。Clashがそのプロトコルと、必要な設定すべてに対応していれば使えます。

### `ss://`リンクやBase64のノードリストはどう使いますか？ {#how-do-i-use-ss-links-or-base64-node-lists}

**プロファイルを追加（＋） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け**（Macでは2番目が**ソースを追加**）に、必要な数だけ貼り付けます。Clashがデフォルトのルールでプロファイルを作成します。使えないノードはスキップされ、その数が表示されます。使用中のプロファイルに追加するには、**プロキシ**を開き、右上の+をタップしてリンクを貼り付けます（Macでは+をクリックし、**共有リンクから追加…**を選びます）。

iPhoneとiPadで**カスタムノードを使う**を開いて先にノードの一覧が表示された場合は、いちばん下までスクロールして**ノードを作成**をタップし、**ファイル**を選びます。

### 互換性があるのは、提携しているからですか？ {#does-compatibility-mean-affiliation}

いいえ。ほかのアプリの名前を挙げているのは、どの構成やプロトコルがClashで使えるかを示すためです。Clashアプリ（[`ProjectClash/Clash-Client`](https://github.com/ProjectClash/Clash-Client)）と、それを動かすコアのClash Core（[`ProjectClash/Clash`](https://github.com/ProjectClash/Clash)）は、独立したチームProjectClashが開発・保守しています。

公式のClashは[App Store](https://apps.apple.com/app/id6794257189)から。正式版を配信しているのはここだけです。iPhone、iPad、Mac、Apple TVでネイティブに動作し、完全オープンソース、完全無料。コアはmihomoやsing-tunなどのオープンソースプロジェクトをベースにしています。

私たちはDreamacroのClash（`Dreamacro/clash`）ではなく、ましてやFndroidのClash for Windows（`Fndroid/clash_for_windows_pkg`）でもありません。どちらも2023年11月にGitHubから削除されました。私たちがApp Storeに登場したのは2026年8月で、どちらの作者とも提携関係はありません。

おなじみのClashプロファイルは、これまでどおり使えます。ルールも同じです。
