---
title: mihomo、Clash Verge Rev、FlClash、Clash Nyanpasu、ClashMi、OpenClashとの互換性
description: Clash Verge Rev、FlClash、Clash Nyanpasu、ClashMi、OpenClash、ShellCrashから、mihomoのYAML、プロファイルURL、ノード、ルールをiPhoneとiPadのClashへ移します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/mihomo
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/mihomo
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/mihomo
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"どのmihomoクライアントの構成がClashで動きますか？","acceptedAnswer":{"@type":"Answer","text":"Clash Verge Rev、FlClash、Clash Nyanpasu、ClashMi、OpenClash、ShellCrashなどのmihomoクライアントの標準的な構成ファイルとサブスクリプションURLは、そのままClashに取り込めます。ノード、プロキシグループ、ルールもそのまま残ります。"}},{"@type":"Question","name":"Clash Verge RevのプロファイルURLはiOSのClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい。同じサブスクリプションURLをClashに追加してください。追加できない場合は、ダウンロード元の識別をFlClashかClash Vergeに切り替えて、もう一度試してください。"}},{"@type":"Question","name":"OpenClashの構成はiOSのClashでどう使いますか？","acceptedAnswer":{"@type":"Answer","text":"標準的なmihomoの構成ファイルをそのまま取り込み、必要なルールや設定はClashで行います。OpenWrtのプラグインの設定はルーター側に残ります。"}}]}'
---

# mihomoクライアントとの完全な互換性

Clash Verge RevやFlClashなどのmihomoクライアントで使っている構成ファイルと
サブスクリプションURLは、そのままClashに取り込めます。ノード、プロキシグループ、
ルールがすべて引き継がれるので、サーバを1つずつ入れ直す必要はありません。

システムプロキシ、TUNのスイッチ、システムのルートといったデスクトップ向けの設定には、
そのまま対応するものがいつもあるとは限りません。[TUNの構成](/ja/guide/config/inbound)を
見てください。

## よく使われるmihomoクライアント

| クライアント | 主な対応プラットフォーム | Clashへの移行 |
| --- | --- | --- |
| [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev) | Windows、macOS、Linux | 構成ファイルを取り込むか、同じサブスクリプションURLを追加 |
| [FlClash](https://github.com/concord-net/FlClash) | Windows、macOS、Linux、Android | 構成ファイルを取り込むか、同じサブスクリプションURLを追加 |
| [Clash Nyanpasu](https://github.com/libnyanpasu/clash-nyanpasu) | Windows、macOS、Linux | 構成ファイルを取り込むか、同じサブスクリプションURLを追加 |
| [ClashMi](https://github.com/KaringX/clashmi) | iOS、macOS、Android、Windows、Linux | 構成ファイルを取り込むか、同じサブスクリプションURLを追加 |
| [OpenClash](https://github.com/vernesong/OpenClash) | OpenWrt | 標準的なmihomoの構成ファイルを取り込む。プラグインの設定はOpenWrtに残る |
| [ShellCrash](https://github.com/juewuy/ShellCrash) | ルーターとシェル環境 | 標準的なmihomoの構成ファイルを取り込む。インストールとサービスの設定はその場に残る |

そのほかは、mihomoのドキュメントにある
[サードパーティ製ツールとクライアントの一覧](https://wiki.metacubex.one/startup/client/client/)
を見てください。

## そのまま移るもの

- 構成ファイルとサブスクリプションURL
- ノードとプロキシプロバイダ
- プロキシグループとそのレイテンシテスト
- ルールとルールプロバイダ
- DNSと、Clashが対応しているその他の設定

## 動きが変わるもの {#connect-platform-settings}

- テーマ、ウィンドウの配置、ショートカット、ログイン時の起動、バックアップ、ルーターの
  プラグインは、元のクライアントのものであり、構成と一緒には移りません。必要ならClashで
  設定し直してください。何が使えるかはデバイスによって変わります。
- 構成の`tun.enable: false`は、Clashのトンネルをオフにしたり、プロキシポートだけの
  モードに切り替えたりしません。LinuxやAndroid向けの設定はAppleのデバイスには
  影響しません。[TUNのフィールド一覧](/ja/guide/config/inbound#fields)を見てください。
- クライアントがMerge、Mixin、オーバーライド、スクリプトで最終的な構成を組み立てている
  場合は、完成した構成ファイルを書き出すか、元のサブスクリプションURLを使ってください。

## 最短の移行手順

1. いまのクライアントで使っているサブスクリプションURLを探します。
2. Clashで**プロファイルを追加**を選び、貼り付けます。
3. 追加できない場合は、**ダウンロード元の識別**をFlClashかClash Vergeに切り替えて
   もう一度試します（[場所](/ja/guide/compatibility#how-remote-requests-identify-clash)）。
4. プロファイルを更新し、グループ、ルール、ノードがそろっているか確かめます。
5. レイテンシを測り、ノードを選んで接続します。

## iPhoneとiPadでは {#apple-platform-differences}

プロセスやアプリで振り分けるデスクトップ向けのルールは、iPhoneとiPadでは、ドメイン、
IP、ルールセットによるルールに置き換える必要があります。ルーターのインターフェース、
透過プロキシ、ファイアウォールの設定はルーター側に残ります。

[互換性の概要](/ja/guide/compatibility)に戻る。
