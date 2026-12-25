---
title: サブルール
---

# サブルール {#sub-rules}

サブルールは、条件に一致したときに使うルールのリストに名前を付けたものです。次の例では、UDPの通信を`UDP-Traffic`に送り、ポート443は拒否、それ以外のUDPは直接接続にします。その他の通信は`Proxy`を使います。これは定義済みのノードかグループにしてください。

```yaml
rules:
  - SUB-RULE,(NETWORK,UDP),UDP-Traffic
  - MATCH,Proxy
sub-rules:
  UDP-Traffic:
    - DST-PORT,443,REJECT
    - MATCH,DIRECT
```

`SUB-RULE,(condition),sub-rule-name`の形式で、かっこも含めて書きます。名前は`sub-rules`の下のキーと一致させます。リストの中のルールは上から順に照合されます。残りの通信の扱いをはっきりさせるには`MATCH`を追加してください。サブルールどうしが循環して参照し合わないようにします。

## プラットフォーム別の動作と対応状況 {#platform-behavior-and-field-status}

プロセスの識別に関する制限は[ルーティングルール](./rules)と同じです。iOS／tvOSでは、プロセスの情報でアプリを見分ける使い方は避けてください。

<ConfigFieldMatrix lang="ja" category="sub-rules" />

参考：[mihomo](https://wiki.metacubex.one/config/sub-rule/)
