---
title: Clashとmihomo、Clash Verge Rev、FlClash、Clash Nyanpasu、ClashMi、OpenClashの互換性
description: Clash Verge Rev、FlClash、Clash Nyanpasu、ClashMi、OpenClash、ShellCrashから、mihomoのYAML、プロファイルURL、ノード、ルールをiPhoneとiPadのClashに移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/mihomo
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/mihomo
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"どのmihomoクライアントの構成をClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"Clash Verge Rev、FlClash、Clash Nyanpasu、ClashMi、OpenClash、ShellCrashなどのmihomoクライアントで使っている標準の構成ファイルとサブスクリプションURLは、Clashで使えます。構成ファイルを読み込むと、ノード、プロキシグループ、ルールがすべて引き継がれます。サブスクリプションURLを追加すると、そのノードがデフォルトのルールで使われます。元のプロキシグループとルールを使うには、プロファイルを開き、ルールスキームでオリジナルの構成を選んでください。"}},{"@type":"Question","name":"Clash Verge RevのプロファイルURLをiOS版Clashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい。同じサブスクリプションURLをClashに追加してください。追加できないときは、ダウンロード識別子をFlClashまたはClash Vergeに切り替えて、もう一度お試しください。"}},{"@type":"Question","name":"OpenClashの構成をiOS版Clashで使うには？","acceptedAnswer":{"@type":"Answer","text":"標準のmihomo構成ファイルをそのまま読み込み、必要なルールや設定をClashで設定してください。OpenWrtのプラグイン設定はルーターに残ります。"}}]}'
---

# mihomoクライアントとの互換性 {#full-compatibility-with-mihomo-clients}

Clash Verge RevやFlClashなどのmihomoクライアントで使っている構成ファイルとサブスクリプションURLは、Clashで使えます。サーバを1つずつ入力し直す必要はありません。

- **構成ファイルを読み込む**：ノード、プロキシグループ、ルールがすべて引き継がれます。
- **サブスクリプションURLを追加する**：そのノードが、デフォルトのルールで使われます。元のプロキシグループとルールを使うには、プロファイルを開き、**ルールスキーム**で**オリジナルの構成**を選びます。Apple TVでは、**ルール**を**プロファイル本来のルール**にします。

システムプロキシ、TUNのスイッチ、システムのルートなどのデスクトップ向け設定には、直接対応するものがない場合があります。詳しくは[TUNの構成](/ja/guide/config/inbound)をご覧ください。

## 主なmihomoクライアント {#popular-mihomo-clients}

| クライアント | 主なプラットフォーム | Clashへの移行方法 |
| --- | --- | --- |
| [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev) | Windows、macOS、Linux | 構成ファイルを読み込むか、同じサブスクリプションURLを追加 |
| [FlClash](https://github.com/concord-net/FlClash) | Windows、macOS、Linux、Android | 構成ファイルを読み込むか、同じサブスクリプションURLを追加 |
| [Clash Nyanpasu](https://github.com/libnyanpasu/clash-nyanpasu) | Windows、macOS、Linux | 構成ファイルを読み込むか、同じサブスクリプションURLを追加 |
| [ClashMi](https://github.com/KaringX/clashmi) | iOS、macOS、Android、Windows、Linux | 構成ファイルを読み込むか、同じサブスクリプションURLを追加 |
| [OpenClash](https://github.com/vernesong/OpenClash) | OpenWrt | 標準のmihomo構成ファイルを読み込み。プラグインの設定はOpenWrtに残ります |
| [ShellCrash](https://github.com/juewuy/ShellCrash) | ルーター、シェル環境 | 標準のmihomo構成ファイルを読み込み。インストールとサービスの設定は元の環境に残ります |

ほかのクライアントは、mihomoのドキュメントにある[サードパーティのツールとクライアントの一覧](https://wiki.metacubex.one/startup/client/client/)をご覧ください。

## そのまま移せるものは？ {#what-moves-directly}

読み込んだ構成ファイルと、**オリジナルの構成**を選んだサブスクリプションでは、次のものがすべて引き継がれます。

- ノードとプロキシプロバイダ
- プロキシグループとそのレイテンシテスト
- ルールとルールプロバイダ
- DNSと、Clashが対応するその他の設定

## 動作が異なるもの {#connect-platform-settings}

- テーマ、ウィンドウの配置、ショートカット、ログイン時の起動、バックアップ、ルーターのプラグインは元のクライアントのもので、構成と一緒には移りません。必要ならClashで設定し直してください。使える項目はデバイスによって異なります。
- 構成に`tun.enable: false`と書いても、Clashのトンネルはオフにならず、プロキシポートだけのモードにも切り替わりません。LinuxやAndroid向けの設定は、Appleデバイスでは効果がありません。[TUNのフィールドリファレンス](/ja/guide/config/inbound#fields)をご覧ください。
- Merge、Mixin、オーバーライド、スクリプトで最終的な構成を組み立てるクライアントの場合は、完成した構成ファイルを書き出すか、元のサブスクリプションURLを使ってください。

## いちばん早い移行方法 {#fastest-migration-path}

1. 今のクライアントで使っているサブスクリプションURLを探します。
2. Clashで**プロファイルを追加**を選び、貼り付けます。
3. 追加できないときは、**ダウンロード識別子**をFlClashまたはClash Vergeに切り替えて、もう一度試します（[設定の場所](/ja/guide/compatibility#how-remote-requests-identify-clash)）。
4. プロファイルを更新し、ノードが揃っているか確認します。
5. レイテンシをテストし、ノードを選んで接続します。

## iPhoneとiPadの場合 {#apple-platform-differences}

プロセスやアプリごとに振り分けるデスクトップ向けのルールは、iPhoneとiPadではドメイン、IP、ルールセットによるルールに書き換える必要があります。ルーターのインターフェース、透過プロキシ、ファイアウォールの設定はルーターに残ります。

[互換性の概要](/ja/guide/compatibility)に戻る。
