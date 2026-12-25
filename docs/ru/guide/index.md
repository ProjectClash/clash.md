---
title: Начало работы
description: Добавьте свою конфигурацию Clash или mihomo на iPhone, iPad, Mac или Apple TV, выберите сервер и подключитесь в первый раз.
keywords:
  - руководство Clash
  - добавить профиль Clash на iPhone
  - импорт mihomo YAML
  - проверка задержки узлов Clash
  - Clash режим «По правилам»
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: Как начать работу с Clash на платформах Apple
  description: Добавьте свою конфигурацию Clash или mihomo, выберите маршрут и нажмите «СТАРТ», чтобы подключиться.
  inLanguage: ru-RU
  supply:
    - "@type": HowToSupply
      name: Ваша конфигурация Clash или mihomo либо ссылка на профиль
  step:
    - "@type": HowToStep
      position: 1
      name: Добавьте профиль
      text: На iPhone, iPad или Mac вставьте ссылку на профиль или текст конфигурации, отсканируйте QR-код или импортируйте файл. На Apple TV введите ссылку на профиль.
      url: https://clash.md/ru/guide/#_1-add-a-profile
    - "@type": HowToStep
      position: 2
      name: Выберите маршрут
      text: Откройте «Прокси» (на Apple TV — «Узлы») и нажмите маршрут в группе прокси.
      url: https://clash.md/ru/guide/#_2-choose-a-route
    - "@type": HowToStep
      position: 3
      name: Подключитесь
      text: Вернитесь на главный экран и нажмите «СТАРТ». В первый раз устройство попросит добавить конфигурацию VPN — разрешите. На Mac кнопка в первый раз может называться «Настроить» или «Активировать». Нажмите ее и следуйте подсказкам системы.
      url: https://clash.md/ru/guide/#_3-connect
---

# Начало работы {#getting-started}

Своих серверов у Clash нет. Возьмите свою конфигурацию Clash или mihomo — и до
подключения останется три шага.

::: tip Не показывайте профили посторонним
Тот, к кому попадут ваша ссылка на профиль, файл конфигурации или резервная копия,
может получить доступ к вашим серверам. Когда просите помощи в интернете, никогда не
публикуйте настоящие ссылки, имена пользователей, пароли и ключи, а из журналов
сначала уберите личные данные.
:::

## Подключение за три шага {#connect-in-three-steps}

### 1. Добавьте профиль {#_1-add-a-profile}

- iPhone: если профиля еще нет, добавьте его прямо на главном экране. Потом
  нажимайте **Профили** внизу, затем + справа вверху.
- iPad и Mac: откройте **Профили** в боковом меню, затем нажмите + справа вверху.

Вставьте ссылку на профиль, отсканируйте QR-код или импортируйте файл — как удобнее.
На Apple TV просто введите ссылку на профиль, которая начинается с http или https.

::: details На iPhone нет вкладки «Профили»?
Значит, у вас версия 1.0.21 или более ранняя. Нажмите имя профиля слева вверху на
главном экране и добавьте профиль там.
:::

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-1a-en.webp" alt="Главный экран iPhone до подключения, вкладка «Профили» в середине нижней панели" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-1b-en.webp" alt="Страница «Профили»: справа вверху открыто меню +, в нем четыре способа добавить профиль" width="681" height="940" loading="lazy">
  <span>Нажмите «Профили» внизу</span>
  <span>Нажмите +, чтобы вставить ссылку, отсканировать код или импортировать файл</span>
</figure>

### 2. Выберите маршрут {#_2-choose-a-route}

Откройте **Прокси** (на Apple TV — **Узлы**) и нажмите маршрут в группе прокси. Чем
меньше задержка, тем быстрее отклик. Автоматические группы выбирают сами, их можно не
трогать.

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-2a-en.webp" alt="Карточка «Прокси» на главном экране iPhone до подключения" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-2b-en.webp" alt="Группа прокси на странице «Прокси», нажатие на маршрут" width="681" height="940" loading="lazy">
  <span>Нажмите «Прокси» на главном экране</span>
  <span>Нажмите маршрут в группе прокси</span>
</figure>

### 3. Подключитесь {#_3-connect}

Вернитесь на главный экран и нажмите **СТАРТ**. В первый раз устройство попросит
добавить конфигурацию VPN — разрешите. На Mac кнопка в первый раз может называться
**Настроить** или **Активировать**. Нажмите ее и следуйте подсказкам системы.

На каждый день подойдет режим **По правилам**: что идет через прокси, а что
напрямую, решает ваша конфигурация.

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-3a-en.webp" alt="Главный экран до подключения, кнопка «СТАРТ» справа вверху" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-3b-en.webp" alt="Главный экран после подключения: на кнопке «СТОП», ниже — время с момента подключения" width="681" height="940" loading="lazy">
  <span>Нажмите «СТАРТ» справа вверху</span>
  <span>После подключения видны «СТОП» и время с момента подключения</span>
</figure>

::: tip Нужно ли отдельно включать режим TUN?
Нет, достаточно подключиться. Даже если в конфигурации указано `tun.enable: false`,
подключение сохранится; чтобы остановить его, отключитесь в Clash.
[Подробнее](/ru/guide/config/inbound#tun-mode)
:::

::: info Хотите написать свою конфигурацию?
Начните с [рекомендаций и минимального шаблона](/ru/guide/config/best-practice).
Отдельные параметры ищите в [полном справочнике по конфигурации](/ru/guide/config/).
:::

## Подключились. Что дальше? {#connected-what-next}

<section class="guide-next-card" aria-labelledby="everyday-use-title-en">
  <div class="guide-next-card-heading">
    <div>
      <span>Повседневное использование</span>
      <h3 id="everyday-use-title-en">Подключились — теперь управляйте.</h3>
    </div>
    <ClashMascot pose="guide" />
  </div>
  <p>Меняйте профили, узлы и режимы, смотрите, куда на самом деле идет каждое соединение, и применяйте новые настройки сразу.</p>
  <a href="/ru/guide/everyday-use">Повседневное использование →</a>
</section>

## Руководство для вашего устройства {#continue-with-your-device}

<nav class="guide-platform-grid" aria-label="Инструкции по устройствам">
  <a href="/ru/guide/ios"><strong>iOS</strong><span>Полное руководство для iPhone и iPad</span></a>
  <a href="/ru/guide/macos"><strong>macOS</strong><span>Полное руководство для Mac</span></a>
  <a href="/ru/guide/tvos"><strong>tvOS</strong><span>Полное руководство для Apple TV</span></a>
</nav>

## Что почитать еще {#keep-exploring}

<nav class="config-topic-grid" aria-label="Другие руководства по Clash">
  <a href="/ru/guide/everyday-use"><strong>Повседневное использование</strong><span>Смена профилей и узлов, просмотр соединений</span></a>
  <a href="/ru/guide/config/best-practice"><strong>Рекомендации по конфигурации</strong><span>Начните с минимального шаблона</span></a>
  <a href="/ru/guide/config/"><strong>Справочник по конфигурации</strong><span>Как записать каждый параметр</span></a>
  <a href="/ru/guide/compatibility"><strong>Совместимость</strong><span>Перенесите свои конфигурации и узлы</span></a>
  <a href="/ru/guide/protocols"><strong>Поддерживаемые протоколы</strong><span>Поддерживается ли протокол вашего узла?</span></a>
  <a href="/ru/guide/privacy-model"><strong>Модель конфиденциальности</strong><span>Что остается на вашем устройстве</span></a>
</nav>
