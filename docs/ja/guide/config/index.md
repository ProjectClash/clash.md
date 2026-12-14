---
title: Clash Core構成リファレンス
description: Clash Coreのmihomo YAMLリファレンスです。185項目の構成、EasyTierを含むプロトコルの解説、Appleプラットフォームでの対応状況をまとめています。
keywords: [Clash Core構成, mihomo YAML, Clash 設定, iOS Clash, macOS Clash, tvOS Clash]
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/config/
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/config/
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/config/
---

# Clash Core構成リファレンス

mihomo YAMLを確かめたいときは、このリファレンスを使ってください。最初の構成を185項目から
書き始める必要はありません。[ベストプラクティスのテンプレート](/ja/guide/config/best-practice)
から始め、具体的な必要が出たときに該当の項目へ戻ってくるのがよい進め方です。

::: tip 構成は読める形に保つ
必要なものだけを入れた信頼できる構成は、確かめやすく、更新後に思わぬ動きを起こしにくく
なります。
:::

## 最近の更新

- **経路ごとの外部IP**：iOS、iPadOS、macOS版のClash 1.0.19以降では、ルールモードで接続中に
  ホームの外部IPカードをタップまたはクリックすると、各経路が実際にどのIPから出ているかを、
  地域とISPとともに確かめられます。[iPhoneとiPad](/ja/guide/ios#confirm-a-setting)と
  [Mac](/ja/guide/macos#confirm-a-setting)のガイドの「設定を確かめる」を見てください。
- **フォールバックのグループ**：フォールバックグループで固定したノードの名前が変わったり
  削除されたりすると、グループは最初に動くノードを使い、そのノードが戻ると選んだノードに
  戻ります。[プロキシグループ](./proxy-groups)を見てください。
- **大きなモジュール**：ルールが非常に多いモジュールでも、メモリ不足で切断されなくなり、
  IPv6のサイトでもモジュールが反映されるようになりました。
  [モジュールとHTTPS復号](/ja/guide/modules)を見てください。
- **安定性の向上**：Mac版のClashは長時間動かしてもメモリ使用量が増えにくくなり、通信量の
  統計が直接接続の通信をプロキシ経由として数えることがなくなりました。ときどき起きていた
  クラッシュも修正され、構成を読み込み直したあと、次にアプリを開いたときに起動失敗と
  表示されることもなくなりました。
- **ループバックVPN**：MacとApple TVでは、`tun.loopback-address`で指定したアドレスへの接続を
  このデバイスに戻せるので、デバイス上のサービスをそのまま使えます。
  [ループバックアドレス](./inbound#loopback-address)を見てください。
- **単一のネットワークスタック**：iOS、iPadOS版1.0.14、macOS版1.0.16、tvOS版1.0.17以降、
  TUNの`stack`や、WireGuard、OpenVPN、MASQUE、ZeroTierノードの`ip-stack`に何が書かれていても、
  構成は単一のスタックでこれまでどおり接続し、その設定が効果を持たないことをアプリが
  知らせます。[TUN](./inbound#example)を見てください。
- **モジュール**：よく使われるプロキシアプリのモジュールをそのまま取り込め、ルール、
  書き換え、スクリプト、HTTPS復号がすべての構成で共有されます。
  [モジュールとHTTPS復号](/ja/guide/modules)を見てください。
- **DNSキャッシュの既定値**：iPhone、iPad、Apple TVでは、`cache-max-size`を書かない場合の
  既定は1024件です。macOSと上流のmihomoは4096件です。
  [DNS](./dns#platform-behavior-and-field-status)を見てください。
- **トンネルの失敗で切断**：トンネルからのパケット読み取りに失敗すると、通信のないまま
  接続を続けるのではなく、アプリはエラーを出してVPNを切断します。
  [TUN](./inbound#platforms)を見てください。
- **Snell v6**：Snellノードは`version: 6`を使え、必要なサーバ向けに`mode`と`user-key`も
  指定できます。上流のmihomoも1.19.34からv6に対応していますが、`user-key`はありません。
  `mode`はv6専用で、SDK v1.19.34-clash.1以降では、v1〜v5のノードでこれを指定すると
  エラーになります。[Snell](./outbound/snell)を見てください。
- **大きなプロファイルの軽量化**：Clash Coreは大きなプロファイルをセクションごとに読み、
  ノード一覧は必要なときにだけ読み込み、大きなルールセットはファイルから直接読む
  コンパクトな索引に変換します。WireGuard、MASQUE、TUIC、ZeroTierのノードは初回利用時に
  トンネルを作り、使われなくなると解放します。
- **TUNの`dns-mode`**：mihomo 1.19.33で追加された項目は受け付けますが、Appleのデバイスでは
  VPNのネットワーク設定がシステムのDNSを決めるため、Clashはこの値を設定しません。
  [TUN](./inbound#fields)を見てください。
- **EasyTierによるネットワーク**：[EasyTier](./outbound/easytier)のアウトバウンドで、Macを
  EasyTierの仮想ネットワークに参加させられ、Clashが扱うプロトコルは24種になりました。
  iPhone、iPad、Apple TVはEasyTierノードを保持しますが、その経路の接続は拒否します。
  [プロトコルの一覧](/ja/guide/protocols)を見てください。
- **利用者ごとの負荷分散**：`load-balance`グループで`hash-key: in-user`を使うと、認証された
  インバウンドの利用者ごとに同じ出口を使えます。[プロキシグループ](./proxy-groups)を
  見てください。
- **ターミナルからの操作**：Mac版のClashには、ターミナルから状態の確認と操作を行う
  [clash-cli](/ja/guide/clash-cli)が組み込まれています。

## 項目から探す

以下のセクションは[上流のmihomo構成リファレンス](https://wiki.metacubex.one/config/)に
沿っています。各ページでは、Clash Coreでの使い方とプラットフォームごとの制限を説明します。

<nav class="config-topic-grid" aria-label="構成リファレンスの項目">
  <a href="/ja/guide/config/general"><strong>一般構成</strong><span>モード、ログ、接続</span></a>
  <a href="/ja/guide/config/dns"><strong>DNS</strong><span>名前解決とポリシー</span></a>
  <a href="/ja/guide/config/sniffer"><strong>ドメインスニッフィング</strong><span>プロトコルとドメインの判定</span></a>
  <a href="/ja/guide/config/inbounds"><strong>インバウンド</strong><span>プロキシポート、TUN、リスナー</span></a>
  <a href="/ja/guide/config/proxies"><strong>アウトバウンドプロキシ</strong><span>ノードとプロトコルのオプション</span></a>
  <a href="/ja/guide/config/proxy-providers"><strong>プロキシプロバイダ</strong><span>ノードの読み込みと更新</span></a>
  <a href="/ja/guide/config/proxy-groups"><strong>プロキシグループ</strong><span>手動選択と自動切り替え</span></a>
  <a href="/ja/guide/config/rules"><strong>ルーティングルール</strong><span>条件による振り分け</span></a>
  <a href="/ja/guide/config/rule-providers"><strong>ルールプロバイダ</strong><span>ルールの読み込みと更新</span></a>
  <a href="/ja/guide/config/sub-rules"><strong>サブルール</strong><span>再利用するルールのまとめ</span></a>
  <a href="/ja/guide/config/tunnels"><strong>トンネル</strong><span>ポート転送</span></a>
  <a href="/ja/guide/config/ntp"><strong>NTP</strong><span>プロトコルによる時刻同期</span></a>
  <a href="/ja/guide/config/experimental"><strong>実験的な構成</strong><span>任意の実験的設定</span></a>
</nav>

補足：[Appleプラットフォーム](./apple-platforms) · [セキュリティ](./security)

## 項目の対応状況

- **対応**：項目の説明にある条件のもとで使えます。
- **管理下／一部制限**：クライアントの設定、プラットフォームの機能、互換のための処理の
  影響を受けます。
- **詳細設定**：ローカルのサービスや独自の信頼証明書など、踏み込んだ用途向けです。
- **非対応**：Appleのパケットトンネルの中では無効、または取り除かれます。
- **対象外**：Android、Linuxなど別の環境向けです。

<ConfigFieldMatrix lang="ja" />

## バージョンについて

この索引は185項目を含みます。`proxies`や`listeners`のような項目の下にある入れ子の
プロトコルパラメータは、該当するガイドを見てください。動きがバージョンで変わる部分も
あるため、インストールされているバージョンで使える機能を使ってください。

::: details ドキュメントの基準バージョン

185項目のフィールド一覧は、2026-09-14にClash Core
`5bca0bcb73cd6dcb2d276be31f3a149211388c6d`と突き合わせて確認しました。

アウトバウンドの種類の一覧とEasyTierのガイドは、2026-09-24に
[スナップショット7ea70d1](https://github.com/ProjectClash/Clash/releases)、
リビジョン`7ea70d15bf8b67257928efe45c12f16d4ffc9f61`と突き合わせて確認しました。
このプロトコルの更新では、一覧のすべての項目を再確認してはいません。ストア版のアプリは
別のSDKを含むことがあるため、インストールされているバージョンで使える機能を
使ってください。

:::
