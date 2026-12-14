---
title: Clash構成のベストプラクティス
description: "iOSではメモリ効率のよいMRSルールセットを優先すべき理由と、Clashのコミュニティテンプレートを選び、取り込み、確かめるまでのやさしい手引き。"
keywords: [Clash ベスト構成, MRS ルールセット, iOS メモリ不足, mihomo YAML テンプレート, Clash Core プロファイル, Clash 構成テンプレート]
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: Clashの構成テンプレートを選んで取り込む
  description: コミュニティのテンプレートを選び、信頼できるサブスクリプションURLを入れてClashに取り込み、DNS、ルールの一致、実際の出口経路を確かめます。
  inLanguage: ja-JP
  step:
    - "@type": HowToStep
      position: 1
      name: テンプレートを選ぶ
      text: プロバイダが1つなら地域別テンプレート、2つなら2プロバイダ版、サービスごとに振り分けるならサービス別版を選びます。
    - "@type": HowToStep
      position: 2
      name: ダウンロードして取り込む
      text: YAMLファイルをダウンロードし、Clashに取り込みます。
    - "@type": HowToStep
      position: 3
      name: サブスクリプションURLを入れる
      text: ソースを編集を開き、proxy-providersにある該当のurlの引用符の間にサブスクリプションURLを貼り付けます。
    - "@type": HowToStep
      position: 4
      name: 保存して有効にする
      text: ファイルを保存し、使用する構成として選び、ホームから接続します。
    - "@type": HowToStep
      position: 5
      name: 動きを確かめる
      text: DNSとWebRTC、ルールの一致、実際の出口経路を確かめ、ネットワークやノードを変えたらもう一度テストします。
    - "@type": HowToStep
      position: 6
      name: 秘密を守る
      text: 更新の前にバックアップを取り、共有する前にサブスクリプションURL、認証情報、鍵、ログを取り除きます。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/config/best-practice
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/config/best-practice
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/config/best-practice
---

# 構成のベストプラクティス

<MrsGuidance lang="ja" />

始める前にすべての設定を理解する必要はありません。信頼できる構成をまず動かし、そこから
少しずつ調整してください。

## 信頼できる構成から始める

すでにサブスクリプションURLかmihomoの構成ファイルがあるなら、ここから始めてください。

1. 信頼できる構成を追加します。
2. **ルールモード**を使い、日々の経路はプロキシグループに任せます。
3. 初めて接続したあと、DNS、ルールの一致、実際の出口経路が正しいか確かめます。
4. 変更や更新の前にバックアップを取ります。公開の場で助けを求めるときは、
   サブスクリプションURL、ユーザー名、パスワード、鍵を伏せてください。

プロバイダのサブスクリプションにノード、プロキシグループ、ルールがそろっているなら、
それをClashに追加するだけで十分です。「最適化テンプレート」を重ねる必要はありません。

以下のコミュニティテンプレートはどれも、サブスクリプションをノードのソースとして
受け取る**完成した構成**です。ほかの構成に貼り付けないでください。自分のルールを
管理したいときや、複数のプロバイダのノードをまとめたいときに、これらか、下の
[最小テンプレート](#prefer-a-minimal-template-when-you-maintain-it-yourself)を
使ってください。

## 3つのコミュニティテンプレートから選ぶ

3つとも同じDNSと同じ中国本土向けの直接接続ルールを使っています。違いは、受け取る
プロバイダの数と、プロキシグループの組み方だけです。サブスクリプションURLは入っていません。

| テンプレート | ソース数 | 向いている用途 | ダウンロード |
| --- | ---: | --- | --- |
| 地域別・単一プロバイダ | 1 | 米国、シンガポール、香港、日本、台湾、ヨーロッパなど、地域で経路を選ぶ | <a href="/configs/region-single-provider.yaml" download>YAMLをダウンロード</a> |
| 地域別・2プロバイダ | 2 | メインとバックアップのプロバイダを使い、片方が落ちたら同じ地域内で自動的に切り替える | <a href="/configs/region-dual-provider.yaml" download>YAMLをダウンロード</a> |
| サービス別・単一プロバイダ | 1 | YouTube、Netflix、GPT、Telegramなどのサービスごとに経路を分ける | <a href="/configs/service-single-provider.yaml" download>YAMLをダウンロード</a> |

YAMLに慣れていないなら、**地域別·単一プロバイダ**から始めてください。2プロバイダ版は
本当に2つのサブスクリプションがあるときだけ、サービス別版はサービスごとに経路を
分ける必要が本当にあるときだけ使ってください。ファイル内のコメントは中国語です。

::: warning これらはコミュニティのテンプレートです
コミュニティのメンバーが公開したものです。Clashは、これらが使う第三者のDNSサービス、
アイコン、ルールセット、サブスクリプションのプロバイダを推奨するものではありません。
リモートの内容は変わりうるうえ、結果はプロバイダ、自前のサーバ、ネットワーク、システムに
よって変わります。まずいまの構成をバックアップし、自分で選んで信頼できる
サブスクリプションURLだけを追加してください。
:::

::: tip 構成を切り替えたらDNSテストの結果がおかしい？
Clashが接続中であることを確かめてください。そのうえで**その他 › DNS › DNSクエリ**を開き、
**DNSキャッシュを消去**、続いて**Fake-IPキャッシュを消去**をタップします。いまの構成を
動かしたまま、DNS漏洩テストをもう一度実行してください。

これを省くと、とくに切り替えた直後は、前の構成の残りがテスト結果を狂わせることが
あります。どちらのボタンもClashが接続中のときだけ動きます。
:::

`mixed-port`、`tun`、`external-controller`のような項目はそのままにしてください。
`allow-lan`をオンにしたり、コントローラをローカルネットワークに開いたりしてはいけません。
そのネットワーク上のほかのデバイスが入り込めるようになります。
[セキュリティの境界](/ja/guide/config/security)を見てください。

## 初回の手順

1. 表から必要な`.yaml`ファイルをダウンロードします。ブラウザのプレビューから断片を
   コピーしないでください。
2. Clashの**プロファイル**ページでそのファイルを取り込みます。
3. ファイルの横の感嘆符のボタンをタップし、**ソースを編集**を選びます。
4. `proxy-providers`を探します。単一プロバイダのファイルは`Primary-VPS`だけ、2プロバイダの
   ファイルは`Backup-VPS`も必要です。`url`の後ろの引用符の間に自分のURLを貼り付けます。

   ```yaml
   proxy-providers:
     Primary-VPS:
       type: http
       url: "https://example.com/your-private-subscription"
   ```

   引用符は残してください。サブスクリプションURLには`?`、`&`、`#`が含まれることが多く、
   引用符がないとURLの一部が切れて、サブスクリプションが動きません。上の例のURLは
   そのまま使わないでください。
5. 保存し、構成の一覧に戻って編集したファイルを選び、**ホーム**から接続します。
6. 初回の接続ではノード、ルールセット、アイコンをダウンロードするため、いつもより少し
   時間がかかります。ダウンロードに失敗しても、接続を何度も繰り返さず、プロキシプロバイダと
   ルールセットの状態を確かめてください。
7. プロキシグループを開いてノードがそろっているか確かめ、DNS、ルールの一致、実際の
   出口経路を確認します。

サブスクリプションURLは、たいていパスワードと同じくらい慎重に扱うものです。持っている人は
自分のデータを使えます。スクリーンショットを共有するとき、グループに投稿するとき、
Issueを立てるとき、誰かに構成を送るときは、URL全体を削除してください。

## テンプレートの振り分け

まとめると、中国本土向けの通信は直接接続し、それ以外はプロキシを通ります。ルールは上から
順に評価され、最初に一致したものが使われます。

1. ローカルとプライベートネットワークのアドレスは直接接続します。
2. Apple Pushには専用のグループがあり、経路を自動で切り替えられます。GitHubと、
   テンプレートが挙げる海外のサービスは、テンプレートの選択に従います。
3. 広告とプライバシーの一覧に一致するものは拒否します。
4. 中国本土のサイトとIPは直接接続します。
5. それ以外はすべて`PROXY-Gate`に送られ、プロキシを通ります。

狙いは、中国本土向けの通信を**できるだけ**直接接続のままにすることで、必ず毎回そう
なるわけではありません。新しい本土のサイトは、ルールの一覧が追いつくまでプロキシを
通ることがあります。

テンプレートの背後には、コミュニティの公開者の見積もりで約20万件のルールがあります。
ルールが多いほど振り分けが正確になるわけではないので、Clashの一致の記録に実際に何が
出ているかを信じてください。

## プロキシグループの選び方

- `PROXY-Gate`：専用のグループがない通信はここから出ます。ここを`DIRECT`にすると、
  その通信はすべて直接接続になります。「接続を直す」スイッチとして扱わないでください。
- `Apple Push`：プッシュ通知を扱い、`PROXY-Gate`とは別に動きます。プロキシと`DIRECT`の
  どちらを使うかを自動で選びますが、プッシュの不具合によってはテストに出てこないことも
  あります。
- `US-Auto`や`SG-Auto`のような地域の自動グループ：その地域のノードを定期的にテストして
  自動で1つを選ぶので、1つのサーバに固定されるわけではありません。名前がテンプレートの
  認識する地域を含まないノードは、ここには出てきません。
- `Global-Manual`（2プロバイダ版では`Primary-Manual`と`Backup-Manual`）：ここでノードを
  選ぶとそのノードに固定できます。2プロバイダ版の地域別フォールバックグループは、地域の
  グループを順に見て、動かないものがあれば次に動くものへ切り替えます。
- サービス別テンプレートのYouTube、Netflix、GPT、Telegramなどのグループは独立して
  います。GPTを`US-Auto`、Netflixを`SG-Auto`にしておけば、あとで`PROXY-Gate`を変えても
  影響しません。あるサービスを1つのノードに固定するには、`PROXY-Gate → Global-Manual`で
  そのノードを選び、そのサービスを`PROXY-Gate`に設定します。

## DNS、WebRTC、自前のVPSノード

コミュニティの公開者は8つの異なるプロバイダで試し、DNSとWebRTCの漏洩は見られず、
プロキシグループもすべて動いたと報告しています。それはその人のデバイス、ネットワーク、
ノード、試験方法での結果であり、**ご自身の環境を保証するものではありません**。
ネットワーク、ノード、ブラウザ、DNSを変えたら、もう一度テストしてください。

自前のVPSではとくに注意が必要です。サーバにドメイン名を使っている場合、それを解決する
DNSと、返ってくる応答が思わぬ形で変わることがあります。そうなったときは次のようにします。

1. コミュニティのテンプレートを使うのをやめ、まずVPSの元の、より単純な構成で確実に
   接続できるようにします。
2. 公開DNSサーバを増やして何とかなることを期待しないでください。サーバのドメインを
   どのDNSサーバが引くのかを突き止め、それに対して信頼できるルールを1つだけ正確に
   加えます。
3. Wi-Fiとモバイル回線で別々に試し、ノードを切り替えたあとにDNS、WebRTC、実際の出口
   経路をもう一度確かめます。
4. DNSの振り分けがどうなっているか分からないままなら、元の構成か下の最小テンプレートを
   使ってください。これらのテンプレートで重要な通信を流さないでください。

テンプレートを使うことは、それが頼るサービスを信頼することでもあります。第三者のDNS、
GitHubとclash.mdのルールセット、CDNから取るプロキシグループのアイコンです。正確な
アドレスを確かめたいときは、取り込む前にYAMLを開いてください。

## 自分で管理するなら最小テンプレート {#prefer-a-minimal-template-when-you-maintain-it-yourself}

地域別のグループ、サービス別の経路、約20万件のリモートルールが必要ないなら、この小さな
テンプレートのほうが読みやすく、問題の切り分けも更新も簡単です。

```yaml
# General
mode: rule
log-level: warning
ipv6: true
unified-delay: true
tcp-concurrent: true

# Remember the nodes you pick and the Fake-IP mappings
profile:
  store-selected: true
  store-fake-ip: true

# DNS: use Fake IP, except for local network and .local names
dns:
  enable: true
  ipv6: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  use-hosts: true
  fake-ip-filter:
    - "+.lan"
    - "+.local"

# Node sources: your provider's subscription URL, or a link to a complete
# mihomo configuration
proxy-providers:
  provider-a:
    type: http
    url: "https://example.com/profile-a.yaml"
    path: ./providers/provider-a.yaml
    interval: 21600
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 600
      lazy: true
    override:
      additional-prefix: "[A] "

  provider-b:
    type: http
    url: "https://example.com/profile-b.yaml"
    path: ./providers/provider-b.yaml
    interval: 21600
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 600
      lazy: true
    override:
      additional-prefix: "[B] "

  provider-c:
    type: http
    url: "https://example.com/profile-c.yaml"
    path: ./providers/provider-c.yaml
    interval: 21600
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 600
      lazy: true
    override:
      additional-prefix: "[C] "

proxy-groups:
  # Everyday entry point: pick a node yourself or leave it to AUTO.
  - name: PROXY
    type: select
    proxies:
      - AUTO
      - DIRECT
    use:
      - provider-a
      - provider-b
      - provider-c

  # Tests nodes regularly and picks the one with the lowest latency.
  - name: AUTO
    type: url-test
    use:
      - provider-a
      - provider-b
      - provider-c
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50

rules:
  # Keep private networks direct and send everything else to PROXY.
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR6,fc00::/7,DIRECT,no-resolve
  - MATCH,PROXY
```

## 自分の環境に合わせる {#adapt-it-deliberately}

- 3つの例のURLを、自分が信頼するサブスクリプションURL、または完全なmihomo構成への
  リンクに置き換えます。3つも要らない場合は、余分なものと、両方の`use`にあるその名前を
  削除してください。
- ノードのソースごとに独自の名前と`path`を付けてください。同じだと上書きし合います。
  接頭辞は任意ですが、同名のノードを見分けやすくなります。
- `type: http`はそのままにしてください。`file`に変えないでください。
- `lazy: true`では、取り込んだ直後にすべてのノードをテストするわけではありません。これは
  想定どおりの動きです。
- ヘルスチェックは実際にリクエストを送ります。例のアドレスが読み込めない場合は、小さな
  ファイルか、自分のネットワークとノードから確実に届く`generate_204`のアドレスに
  差し替えてください。
- 独自のDNSは必要なときだけ追加してください。DNSサービスにはどのサイトを引いたかが
  分かるので、いまのネットワークで動く、信頼できるものを選んでください。
- 自動選択には`url-test`、`fallback`、`load-balance`を使ってください。`relay`はもう
  動きません。
- 日々のログには`warning`で十分です。問題を追うあいだは`info`にして、終わったら戻して
  ください。
- `allow-lan`、ローカルのポート、リスナー、外部コントローラ、証明書チェックの迂回を、
  ほかの構成からコピーしないでください。デバイスが攻撃されやすくなります。
  [セキュリティの境界](/ja/guide/config/security)を見てください。

## 省いてよいもの：TUNとコントローラ {#why-tun-and-controllers-are-absent-from-the-minimal-template}

仮想ネットワークインターフェース、ルート、DNSの横取り、ファイルのパス、キャッシュは
クライアントが扱います。そのため最小テンプレートには、混合ポート、`allow-lan`、外部
コントローラ、TUNのデバイス名、厳格なプロセスモード、geodataの独自ダウンロードURLが
なく、追加する必要もありません。

プロセス名、パス、UIDによる振り分けはMacでしか動きません。iPhone、iPad、Apple TVでは、
ドメイン、IP、ポート、ネットワーク種別のルールを使ってください。

## 保存する前の確認

- YAMLが正しく、きれいに取り込め、ノードとグループの名前がルールと完全に一致している。
- 最後に受け皿のルールがあり、一覧が閉じている（`MATCH,PROXY`など）。
- 実際のサブスクリプションURLやパスワードが、公開リポジトリ、スクリーンショット、Issueに
  出ていない。
- iPhone、iPad、Apple TVでプロセスのルールに依存していない。

さらに踏み込みたいときは、[構成項目の全体](/ja/guide/config/)を見てください。
