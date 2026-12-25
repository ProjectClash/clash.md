// Пример модуля Clash 3: скрипт по расписанию
// При каждом запуске сохраняет счетчик и время, присылает уведомление и пишет строку в журнал.
const count = Number($persistentStore.read("clash-example.count") || 0) + 1;
const time = new Date().toLocaleString("ru-RU", { hour12: false });

$persistentStore.write(String(count), "clash-example.count");
$persistentStore.write(time, "clash-example.last");
$notification.post("Напоминание", "", "Запуск " + count + ", " + time);
console.log("Запуск " + count);
$done();
