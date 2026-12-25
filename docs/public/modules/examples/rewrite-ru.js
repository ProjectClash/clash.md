// Пример модуля Clash 2: скрипт для ответа
// Заменяет строку с id="status" на тестовой странице текстом из argument.
const text = typeof $argument === "string" && $argument.trim() ? $argument.trim() : "Изменено";
const body = $response.body;

if (typeof body !== "string") {
  // Без requires-body=true скрипт не получит тело ответа.
  console.log("Нет тела ответа; проверьте requires-body");
  $done({});
} else {
  const safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const changed = body.replace(/(<p id="status">)[\s\S]*?(<\/p>)/, (_, open, close) => open + safe + close);
  console.log(changed === body ? "Строка для замены не найдена" : "Изменено: " + $request.url);
  $done({ body: changed });
}
