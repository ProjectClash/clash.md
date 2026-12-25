---
title: Clash Core構成リファレンス
description: Clash Core向けのmihomo YAMLリファレンス。185の設定項目、EasyTierを含むプロトコル別ガイド、Appleプラットフォームでの対応状況をまとめています。
keywords: [Clash Core 設定, mihomo YAML, Clash 設定, iOS Clash, macOS Clash, tvOS Clash]
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/config/
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/config/
---

# Clash Core構成リファレンス {#clash-core-configuration-reference}

mihomoのYAMLを調べたいときに使うリファレンスです。最初の構成で、185のフィールドを上から埋める必要はありません。まずは[ベストプラクティスのテンプレート](/ja/guide/config/best-practice)から始め、必要になったときに該当するフィールドを調べてください。

::: tip わかりやすい構成を保つ
信頼できる入手元の、必要な内容だけの構成なら、確認しやすく、更新後に思わぬ動作をすることも少なくなります。
:::

## 最近の更新 {#recent-updates}

- **経路ごとの外部IP**：iOS、iPadOS、macOS版Clash 1.0.19以降では、ルールモードで接続中にホームの「外部IP」カードをタップまたはクリックすると、各経路が実際にどのIPから出ているかを、地域とISPとともに確認できます。詳しくは、[iPhoneとiPad](/ja/guide/ios#confirm-a-setting)、[Mac](/ja/guide/macos#confirm-a-setting)ガイドの「設定の確認」をご覧ください。
- **フォールバックグループ**：フォールバックグループで固定したノードの名前が変わったり、ノードが削除されたりすると、最初に使えるノードに切り替わります。固定したノードが戻ると、元の選択に戻ります。[プロキシグループ](./proxy-groups)をご覧ください。
- **大きなモジュール**：ルールが非常に多いモジュールでも、メモリ不足で切断されなくなりました。モジュールはIPv6のサイトでも効くようになりました。[モジュールとHTTPS復号](/ja/guide/modules)をご覧ください。
- **安定性の向上**：Mac版Clashを長時間動かしたときのメモリ使用量が減りました。通信量の統計で、直接接続の通信がプロキシの通信として数えられなくなりました。まれに起きるクラッシュを修正し、構成を再読み込みした後、次にアプリを開いたときに起動失敗と表示される問題もなくなりました。
- **ループバックVPN**：MacとApple TVでは、`tun.loopback-address`に指定したアドレスへの接続がこのデバイスに戻り、デバイス上のサービスで使えます。[ループバックアドレス](./inbound#loopback-address)をご覧ください。
- **ネットワークスタックを一本化**：iOS／iPadOS版1.0.14、macOS版1.0.16、tvOS版1.0.17以降のClashでは、TUNの`stack`や、WireGuard、OpenVPN、MASQUE、ZeroTierノードの`ip-stack`に何を書いても、通常どおり同じスタックで接続します。この設定に効果がないことはアプリに表示されます。[TUN](./inbound#example)をご覧ください。
- **モジュール**：主要なプロキシアプリのモジュールをそのまま読み込めます。ルール、書き換え、スクリプト、HTTPS復号も含まれ、すべての構成で共有されます。[モジュールとHTTPS復号](/ja/guide/modules)をご覧ください。
- **DNSキャッシュの既定値**：iPhone、iPad、Apple TVで`cache-max-size`を省略すると1024件になります。macOSと上流のmihomoは4096件です。[DNS](./dns#platform-behavior-and-field-status)をご覧ください。
- **トンネルの障害時に切断**：トンネルからパケットを読み取れなくなると、通信できないまま接続を保つのではなく、アプリがエラーを表示してVPNを切断します。[TUN](./inbound#platforms)をご覧ください。
- **Snell v6**：Snellノードで`version: 6`を使えます。サーバが必要とする場合は`mode`と`user-key`も指定できます。上流のmihomoも1.19.34からv6に対応していますが、`user-key`はありません。`mode`はv6専用で、SDK v1.19.34-clash.1以降では、v1からv5のノードに設定するとエラーになります。[Snell](./outbound/snell)をご覧ください。
- **大きなプロファイルを軽く**：Clash Coreは大きなプロファイルをセクションごとに読み込み、ノードの一覧は必要になってから読み込みます。大きなルールセットは、ファイルから直接読める小さな索引にコンパイルします。WireGuard、MASQUE、TUIC、ZeroTierノードは、最初に使うときにトンネルを準備し、使わなくなると解放します。
- **TUNの`dns-mode`**：mihomo 1.19.33で追加されたこのフィールドも書けます。ただし、AppleのデバイスではVPNのネットワーク設定がシステムのDNSを決めるため、Clashは未設定として扱います。[TUN](./inbound#fields)をご覧ください。
- **EasyTierネットワーク**：[EasyTier](./outbound/easytier)アウトバウンドでMacをEasyTierの仮想ネットワークに参加させられます。これで対応プロトコルは24種類になりました。iPhone、iPad、Apple TVではEasyTierノードは残りますが、それを経由する接続は拒否されます。[プロトコル一覧](/ja/guide/protocols)をご覧ください。
- **NaiveProxyノード**：バージョン1.0.22から`type: naive`を使えます。これで対応プロトコルは25種類になりました。書き方はmihomo 1.19.36と同じで、`congestion-controller`だけはClash独自のものです。[NaiveProxy](./outbound/naive)をご覧ください。
- **ユーザーごとの負荷分散**：`load-balance`グループで`hash-key: in-user`を使うと、認証済みのインバウンドユーザーごとに同じ出口を使い続けられます。[プロキシグループ](./proxy-groups)をご覧ください。
- **ターミナルから操作**：Mac版Clashには[clash-cli](/ja/guide/clash-cli)が付属し、ターミナルからClashの状態を確認して操作できます。

## 項目から探す {#browse-by-topic}

以下の分類は、[上流のmihomo構成リファレンス](https://wiki.metacubex.one/config/)に沿っています。各ページで、Clash Coreでの使い方とプラットフォームの制限を説明します。

<nav class="config-topic-grid" aria-label="構成リファレンスの項目">
  <a href="/ja/guide/config/general"><strong>全般の設定</strong><span>モード、ログ、接続</span></a>
  <a href="/ja/guide/config/dns"><strong>DNS</strong><span>名前解決とポリシー</span></a>
  <a href="/ja/guide/config/sniffer"><strong>ドメインスニッフィング</strong><span>プロトコルとドメインの検出</span></a>
  <a href="/ja/guide/config/inbounds"><strong>インバウンド</strong><span>プロキシポート、TUN、リスナー</span></a>
  <a href="/ja/guide/config/proxies"><strong>アウトバウンドプロキシ</strong><span>ノードとプロトコルのオプション</span></a>
  <a href="/ja/guide/config/proxy-providers"><strong>プロキシプロバイダ</strong><span>ノードの読み込みと更新</span></a>
  <a href="/ja/guide/config/proxy-groups"><strong>プロキシグループ</strong><span>手動選択と自動切り替え</span></a>
  <a href="/ja/guide/config/rules"><strong>ルーティングルール</strong><span>条件による接続の振り分け</span></a>
  <a href="/ja/guide/config/rule-providers"><strong>ルールプロバイダ</strong><span>ルールの読み込みと更新</span></a>
  <a href="/ja/guide/config/sub-rules"><strong>サブルール</strong><span>使い回せるルールの整理</span></a>
  <a href="/ja/guide/config/tunnels"><strong>通信トンネル</strong><span>ポート転送</span></a>
  <a href="/ja/guide/config/ntp"><strong>NTP</strong><span>プロトコル用の時刻同期</span></a>
  <a href="/ja/guide/config/experimental"><strong>実験的機能</strong><span>必要なときに使う実験的な設定</span></a>
</nav>

補足：[Appleプラットフォーム](./apple-platforms) · [セキュリティ](./security)

## フィールドの対応状況 {#field-support-status}

- **対応**：フィールドの説明にある条件のもとで使えます。
- **Clashが管理／制限あり**：クライアントの設定、プラットフォームの機能、互換性のための処理に影響されます。
- **上級者向け**：ローカルサービスや独自の証明書の信頼など、高度な用途向けです。
- **非対応**：Apple Packet Tunnelでは取り除かれるか、効果がありません。
- **対象外**：Android、Linuxなど、ほかの環境向けです。

<ConfigFieldMatrix lang="ja" />

## バージョンについて {#version-notes}

この索引には185項目があります。`proxies`や`listeners`などの下にあるプロトコルごとのパラメータは、該当するガイドをご覧ください。一部の動作はバージョンによって変わります。インストール済みのバージョンにある機能を使ってください。

::: details このページが基準とするバージョン

185項目のフィールド表は、2026-09-14にClash Core `5bca0bcb73cd6dcb2d276be31f3a149211388c6d`と照らして確認しました。

アウトバウンドの種類の一覧とEasyTierのガイドは、2026-09-24に[スナップショット7ea70d1](https://github.com/ProjectClash/Clash/releases)、リビジョン`7ea70d15bf8b67257928efe45c12f16d4ffc9f61`と照らして確認しました。このプロトコルの更新で、表のすべてのフィールドを確認し直したわけではありません。ストア版アプリには異なるSDKが含まれることがあります。インストール済みのバージョンにある機能を使ってください。

:::
