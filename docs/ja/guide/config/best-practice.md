---
title: Clash構成のベストプラクティス
description: "iOSではメモリ効率のよいMRSルールセットがおすすめな理由と、Clashのコミュニティテンプレートの選び方、読み込み方、確認方法を、初めての方にもわかりやすく説明します。"
keywords: [Clash おすすめ 構成, MRS ルールセット, iOS メモリ不足, mihomo YAML テンプレート, Clash Core プロファイル, Clash 構成 テンプレート]
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: Clashの構成テンプレートを選んで読み込む
  description: コミュニティテンプレートを選び、信頼できるサブスクリプションURLを入れてClashに読み込み、DNS、ルールの一致、実際の出口を確認します。
  inLanguage: ja-JP
  step:
    - "@type": HowToStep
      position: 1
      name: テンプレートを選ぶ
      text: 事業者が1つなら地域別テンプレート、2つなら2事業者版、サービスごとに経路を分けるならサービス別を選びます。
    - "@type": HowToStep
      position: 2
      name: ダウンロードして読み込む
      text: YAMLファイルをダウンロードし、Clashに読み込みます。
    - "@type": HowToStep
      position: 3
      name: サブスクリプションURLを入れる
      text: 構成の「プロキシプロバイダ › Primary-VPS › リンク」を開き、サブスクリプションURLを貼り付けます。
    - "@type": HowToStep
      position: 4
      name: 保存して有効にする
      text: ファイルを保存し、現在の構成として選んで、ホームから接続します。
    - "@type": HowToStep
      position: 5
      name: 動作を確認する
      text: DNSとWebRTC、ルールの一致、実際の出口を確認します。ネットワークやノードを変えたときは、もう一度テストします。
    - "@type": HowToStep
      position: 6
      name: 機密情報を守る
      text: 更新前にバックアップし、共有する前にサブスクリプションURL、認証情報、鍵、ログを削除します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/config/best-practice
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/config/best-practice
---

# 構成のベストプラクティス {#configuration-best-practices}

<MrsGuidance lang="ja" />

始める前に、すべての設定を理解する必要はありません。まず信頼できる構成を動かし、使いながら調整していきましょう。

## 信頼できる構成から始める {#begin-with-a-trusted-configuration}

サブスクリプションURLやmihomoの構成ファイルがすでにあるなら、ここから始めます。

1. 信頼できる構成を追加します。
2. **ルールモード**を使い、ふだんの経路選びはプロキシグループに任せます。
3. 初めて接続したら、DNS、ルールの一致、実際の出口が正しいか確認します。
4. 変更や更新の前にバックアップします。公開の場で助けを求めるときは、サブスクリプションURL、ユーザー名、パスワード、鍵を隠してください。

プロキシ事業者のサブスクリプションは、Clashに追加するだけで十分です。中のノードが、デフォルトのルールで使われます。その上に「最適化テンプレート」を重ねる必要はありません。

下のコミュニティテンプレートはどれも**完全な構成**で、サブスクリプションをノードソースとして取り込みます。ほかの構成の中に貼り付けないでください。自分でルールを管理したいときや、複数の事業者のノードを組み合わせたいときに、これらか、後半の[最小テンプレート](#prefer-a-minimal-template-when-you-maintain-it-yourself)を使います。

## 3つのコミュニティテンプレートから選ぶ {#choose-one-of-three-community-templates}

3つとも、DNSと中国本土向けの直接接続ルールは同じです。違うのは、使える事業者の数とプロキシグループの分け方だけです。サブスクリプションURLは入っていません。

| テンプレート | ソース数 | 向いている使い方 | ダウンロード |
| --- | ---: | --- | --- |
| 地域別・1事業者 | 1 | 米国、シンガポール、香港、日本、台湾、欧州などの地域で経路を選ぶ | <a href="/configs/region-single-provider.yaml" download>YAMLをダウンロード</a> |
| 地域別・2事業者 | 2 | メインと予備の事業者を使い、一方が使えなくなったら同じ地域内で自動的に切り替える | <a href="/configs/region-dual-provider.yaml" download>YAMLをダウンロード</a> |
| サービス別・1事業者 | 1 | YouTube、Netflix、GPT、Telegramなどのサービスごとに別の経路を使う | <a href="/configs/service-single-provider.yaml" download>YAMLをダウンロード</a> |

YAMLが初めてなら、**地域別・1事業者**から始めましょう。2事業者版は実際にサブスクリプションが2つある場合だけ、サービス別はサービスごとに違う経路が本当に必要な場合だけ使ってください。ファイル内のコメントは中国語です。

::: warning これらはコミュニティのテンプレートです
コミュニティのメンバーが公開したものです。テンプレートが使うサードパーティのDNSサービス、アイコン、ルールセット、プロキシ事業者を、Clashが推奨・保証するものではありません。リモートの内容は変わることがあり、結果は事業者、自前のノード、ネットワーク、システムによって異なります。先に現在の構成をバックアップし、自分で選んだ信頼できるサブスクリプションURLだけを入れてください。
:::

::: tip 構成を切り替えたあと、DNSテストの結果がおかしいときは
Clashが接続中であることを確認します。**その他 › DNSクエリ**を開き、**DNSキャッシュを消去**、**Fake-IPキャッシュを消去**の順にタップします。現在の構成を動かしたまま、DNSリークテストをもう一度実行してください。

これを省くと、前の構成のキャッシュがテスト結果を狂わせることがあります。切り替えた直後は特に起こりがちです。どちらのボタンも、Clashの接続中だけ使えます。
:::

`mixed-port`、`tun`、`external-controller`などのフィールドはそのままにしてください。`allow-lan`をオンにしたり、コントローラをローカルネットワークに公開したりしないでください。同じネットワークのほかのデバイスから接続できるようになってしまいます。[セキュリティ境界](/ja/guide/config/security)をご覧ください。

## 初めて使うときの手順 {#first-use-step-by-step}

::: tip 事業者が1つだけで、すぐに使いたいときは
テンプレートは要りません。事業者から受け取ったサブスクリプションURLをコピーし、Clashの**プロファイル**ページで右上の＋をタップして**リンクを貼り付け**を選び、入力欄の右にある貼り付けボタンをタップするだけです。Macでは**プロファイルを追加**カードに貼り付けます。
:::

表のテンプレートを使うときは、次の5つの手順で進めます。

1. 表から必要な`.yaml`ファイルをダウンロードします。ブラウザのプレビューから一部だけコピーしないでください。
2. Clashの**プロファイル**ページで右上の＋をタップし、**ファイルを読み込む**を選んで、ダウンロードしたファイルを選びます（通常は**ダウンロード**フォルダにあります）。Macでは**プロファイルを追加**カードから読み込みます。
3. 事業者から受け取ったサブスクリプションURLを入れます。
   - iPhoneとiPad：**プロファイル**ページに戻り、ファイルの横の ⓘ をタップして下にスクロールします。**プロキシプロバイダ › Primary-VPS**の順に開き、**種類**の下にある**リンク**をタップして貼り付け、**保存**をタップします。
   - Mac：その行をクリックし、**プロキシプロバイダ › Primary-VPS**の順に開いて、**リンク**に貼り付け、Returnキーを押します。

   2事業者版では`Backup-VPS`も開き、もう1つの事業者のURLを同じように入れます。
4. 一覧に戻ります。iPhoneとiPadでは、名前の下にノードの数が表示されていれば、正しく入っています。ファイルにチェックマークがないときはタップして選び、**ホーム**で**開始**をタップします。初回はノード、ルールセット、アイコンをダウンロードするため、いつもより少し時間がかかります。
5. **プロキシ**（iPhoneとiPadでは**ホーム**にあります）を開いてノードがあることを確かめ、DNS、ルールの一致、実際の出口を確認します。ノードが1つもないときは、URL全体を貼り付けたかを確かめてから、プロキシプロバイダとルールセットの状態を確認してください。何度も接続し直す必要はありません。

ソースを直接編集するときは、**ソースを編集**を開き、`url`の後ろの引用符の間にURLを貼り付けます。引用符は残してください。ないとURLが途中で切れることがあります。

サブスクリプションURLは、たいていパスワードと同じくらい大切です。手に入れた人は誰でも、契約分の通信量を使えてしまいます。スクリーンショットの共有、グループへの投稿、Issueの作成、構成の送付の前に、URL全体を削除してください。

## テンプレートの振り分け方 {#how-the-templates-route-traffic}

ひとことで言えば、中国本土向けの通信は直接接続、それ以外はプロキシ経由です。ルールは上から順に照合され、最初に一致したものが使われます。

1. ローカルとプライベートネットワークのアドレスは直接接続します。
2. Appleのプッシュ通知には専用のグループがあり、経路を自動で切り替えられます。GitHubと、テンプレートに載っている海外サービスは、テンプレートの選択に従います。
3. 広告とプライバシーのリストに一致したものは拒否します。
4. 中国本土のサイトとIPは直接接続します。
5. 残りはすべて`PROXY-Gate`へ送られ、プロキシを経由します。

目標は、中国本土向けの通信を**できるだけ**直接接続にすることで、毎回必ずそうなるわけではありません。中国本土の新しいサイトは、ルールのリストに載るまでプロキシを経由することがあります。

テンプレートの背後には、公開者の見積もりで約20万件のルールがあります。ルールが多いほど正確になるわけではありません。どのルールに一致したかは、Clashの記録に実際に表示される内容で判断してください。

## プロキシグループの選び方 {#choosing-policy-groups}

- `PROXY-Gate`：専用のグループがない通信はここから出ます。`DIRECT`にするとその通信がすべて直接接続になるので、「つながらないときに切り替えるスイッチ」とは考えないでください。
- `Apple Push`：プッシュ通知を`PROXY-Gate`とは別に扱います。プロキシと`DIRECT`を自動で選びますが、プッシュ通知の問題にはテストに現れないものもあります。
- `US-Auto`や`SG-Auto`などの地域別Autoグループ：その地域のノードを定期的にテストし、自動で1つ選びます。特定のサーバには固定されません。テンプレートが認識できる地域名がノード名に入っていないと、ここには表示されません。
- `Global-Manual`、または2事業者版の`Primary-Manual`と`Backup-Manual`：同じノードを使い続けたいときは、ここで選びます。2事業者版の地域別Fallbackグループは、地域グループを上から順に見て、1つが使えなくなると次に使えるものへ切り替えます。
- サービス別テンプレートのYouTube、Netflix、GPT、Telegramなどのグループは、それぞれ独立しています。GPTを`US-Auto`、Netflixを`SG-Auto`にしておけば、あとで`PROXY-Gate`を変えても影響しません。サービスを1つのノードに固定するには、`PROXY-Gate → Global-Manual`でそのノードを選んでから、サービスを`PROXY-Gate`にします。

## DNS、WebRTC、自前のVPSノード {#dns-webrtc-and-self-hosted-vps-nodes}

テンプレートの公開者が8つの事業者でテストしたところ、DNSやWebRTCのリークは見られず、プロキシグループもすべて動作しました。ただし、これは公開者のデバイス、ネットワーク、ノード、テスト方法での結果で、**ほかの環境でも同じになる保証はありません**。ネットワーク、ノード、ブラウザ、DNSを変えたときは、必ずもう一度テストしてください。

自前のVPSでは特に注意が必要です。サーバにドメイン名を使っていると、それを名前解決するDNSも、返ってくる結果も、思いがけず変わることがあります。そうなったら、次のようにしてください。

1. コミュニティテンプレートの使用をやめ、VPS用の元のシンプルな構成で安定して接続できることを確認します。
2. とりあえず公開DNSサーバを増やす、という対処はやめましょう。サーバのドメインをどのDNSサーバが名前解決しているかを突き止め、信頼できる的確なルールを1つだけ追加します。
3. Wi-Fiとモバイル通信を別々にテストします。ノードを切り替えたあとは、DNS、WebRTC、実際の出口をもう一度確認します。
4. それでもDNSの経路がわからないときは、元の構成か、下の最小テンプレートを使い続けてください。これらのテンプレートで機密性の高い通信を扱わないでください。

テンプレートを使うことは、テンプレートが頼っているサービスを信頼することでもあります。サードパーティのDNS、GitHubとclash.mdのルールセット、CDNにあるプロキシグループのアイコンです。正確なアドレスは、読み込む前にYAMLを開いて確認してください。

## 自分で管理するなら最小テンプレート {#prefer-a-minimal-template-when-you-maintain-it-yourself}

地域別のグループも、サービス別の経路も、約20万件のリモートルールも要らないなら、この小さなテンプレートのほうが読みやすく、問題も調べやすく、更新も楽です。

```yaml
# 基本設定
mode: rule
log-level: warning
ipv6: true
unified-delay: true
tcp-concurrent: true

# 選んだノードとFake-IPのマッピングを記憶
profile:
  store-selected: true
  store-fake-ip: true

# DNS：Fake-IPを使用。ローカルネットワークと.localの名前は除く
dns:
  enable: true
  ipv6: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  use-hosts: true
  fake-ip-filter:
    - "+.lan"
    - "+.local"

# ノードソース：プロキシ事業者のサブスクリプションURL、
# または完全なmihomo構成へのリンク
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
  # ふだんの入口：自分でノードを選ぶか、AUTOに任せます。
  - name: PROXY
    type: select
    proxies:
      - AUTO
      - DIRECT
    use:
      - provider-a
      - provider-b
      - provider-c

  # ノードを定期的にテストし、レイテンシが最も低いものを選びます。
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
  # プライベートネットワークは直接接続し、それ以外はPROXYへ。
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR6,fc00::/7,DIRECT,no-resolve
  - MATCH,PROXY
```

## 自分用に調整する {#adapt-it-deliberately}

- 3つの例のURLを、信頼できるサブスクリプションURLか、完全なmihomo構成へのリンクに置き換えます。3つも要らなければ、余分なものを削除し、2つの`use`リストからもその名前を消します。
- ノードソースには、それぞれ別の名前と`path`を付けます。同じにすると互いに上書きされます。接頭辞は任意ですが、同名のノードを見分けるのに役立ちます。
- `type: http`はそのままにします。`file`に変えないでください。
- `lazy: true`の場合、読み込み直後にすべてのノードがテストされるわけではありません。正常な動作です。
- ヘルスチェックは実際にリクエストを送ります。例のアドレスにつながらないときは、使っているネットワークとノードから安定してアクセスできる、小さなファイルか`generate_204`のアドレスに替えてください。
- 独自のDNSは必要なときだけ追加します。DNSサービス側からは、どのサイトの名前を調べたかが見えます。信頼できて、今のネットワークで使えるものを選んでください。
- 自動選択には`url-test`、`fallback`、`load-balance`を使います。`relay`はもう使えません。
- ふだんのログは`warning`で十分です。問題を調べる間だけ`info`に切り替え、終わったら戻します。
- `allow-lan`、ローカルポート、リスナー、外部コントローラ、証明書の検証を省く設定を、ほかの構成からコピーしないでください。デバイスが攻撃されやすくなります。[セキュリティ境界](/ja/guide/config/security)をご覧ください。

## 書かなくてよいもの：TUNとコントローラ {#why-tun-and-controllers-are-absent-from-the-minimal-template}

仮想ネットワークインターフェース、経路、DNSハイジャック、ファイルのパス、キャッシュはクライアントが管理します。そのため最小テンプレートには、mixedポート、`allow-lan`、外部コントローラ、TUNのデバイス名、厳密なプロセスモード、ジオデータの独自ダウンロードURLが入っていません。追加する必要もありません。

プロセス名、パス、UIDによる振り分けはMacでのみ動作します。iPhone、iPad、Apple TVでは、ドメイン、IP、ポート、ネットワーク種別のルールを使ってください。

## 保存前のチェック {#check-before-saving}

- YAMLが正しく、問題なく読み込める。ノードとグループの名前が、ルールに書いたものと完全に一致している。
- リストの最後に、`MATCH,PROXY`のような残りすべてを受けるルールがある。
- 公開リポジトリ、スクリーンショット、Issueに、本物のサブスクリプションURLやパスワードが含まれていない。
- iPhone、iPad、Apple TVで、プロセスのルールに頼っていない。

さらに詳しく設定したいときは、[全フィールドのリファレンス](/ja/guide/config/)をご覧ください。
