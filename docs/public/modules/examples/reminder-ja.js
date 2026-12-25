// Clashモジュールの例3：時刻を決めて実行するスクリプト
// 実行するたびに回数と時刻を保存し、通知を送り、ログを1行書きます。
const count = Number($persistentStore.read("clash-example.count") || 0) + 1;
const time = new Date().toLocaleString("ja-JP", { hour12: false });

$persistentStore.write(String(count), "clash-example.count");
$persistentStore.write(time, "clash-example.last");
$notification.post("リマインダー", "", count + "回目の実行：" + time);
console.log(count + "回目の実行");
$done();
