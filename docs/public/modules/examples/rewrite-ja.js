// Clashモジュールの例2：レスポンススクリプト
// テストページの id="status" の行を、argument で渡されたテキストに置き換えます。
const text = typeof $argument === "string" && $argument.trim() ? $argument.trim() : "書き換え済み";
const body = $response.body;

if (typeof body !== "string") {
  // requires-body=true がないと、本文を受け取れません。
  console.log("本文がありません。requires-body を確認してください");
  $done({});
} else {
  const safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const changed = body.replace(/(<p id="status">)[\s\S]*?(<\/p>)/, (_, open, close) => open + safe + close);
  console.log(changed === body ? "書き換える行が見つかりません" : "書き換え済み " + $request.url);
  $done({ body: changed });
}
