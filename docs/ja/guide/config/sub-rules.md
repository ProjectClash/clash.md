---
title: サブルール
---

# サブルール

サブルールは、条件に一致したときに実行するルールの一覧に名前を付けます。この例ではUDPの
通信を`UDP-Traffic`に送り、ポート443は拒否し、それ以外のUDPは直接接続にしています。
ほかの通信は`Proxy`を使います。`Proxy`は定義済みのノードかグループである必要があります。

```yaml
rules:
  - SUB-RULE,(NETWORK,UDP),UDP-Traffic
  - MATCH,Proxy
sub-rules:
  UDP-Traffic:
    - DST-PORT,443,REJECT
    - MATCH,DIRECT
```

`SUB-RULE,(condition),sub-rule-name`の形で書き、括弧も含めます。名前は`sub-rules`の
キーと一致している必要があります。一覧の中のルールは順に評価されるので、残りの通信を
明示して扱うために`MATCH`を追加してください。サブルールの循環参照は作らないでください。

## プラットフォームごとの動きと項目の状態

プロセスの識別情報の制限は[ルーティングルール](./rules)と同じです。iOS/tvOSでは、
アプリの識別をプロセスの識別情報に頼らないでください。

<ConfigFieldMatrix lang="ja" category="sub-rules" />

参考：[mihomo](https://wiki.metacubex.one/config/sub-rule/)。
