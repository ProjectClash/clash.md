// Clashモジュールの例3：パネルのスクリプト
// スクリプトが保存した回数と時刻を読み取り、モジュールの「パネル」に表示します。
const count = $persistentStore.read("clash-example.count");
const last = $persistentStore.read("clash-example.last");

$done({
  title: "リマインダー",
  content: count ? "実行回数：" + count + "\n前回：" + last : "まだ実行されていません",
});
