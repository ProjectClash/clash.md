// Пример модуля Clash 3: скрипт панели
// Читает счетчик и время, которые сохранил скрипт по расписанию, и показывает их в панелях модуля.
const count = $persistentStore.read("clash-example.count");
const last = $persistentStore.read("clash-example.last");

$done({
  title: "Напоминание",
  content: count ? "Запусков: " + count + "\nПоследний: " + last : "Запусков еще не было",
});
