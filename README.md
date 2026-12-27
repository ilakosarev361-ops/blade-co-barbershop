# Blade & Co.

Демонстрационный сайт вымышленного барбершопа в Казани. Сайт работает без сборки и серверной части. Откройте site/index.html или запустите из корня проекта `python -m http.server 8080 --directory site`.

Для смены названия замените Blade & Co. в site/index.html, включая разметку заголовка.

## Фотографии

Снимки иллюстративные. [Лицензия Unsplash](https://unsplash.com/license). Люди на фотографиях не связаны с демобрендом.

- 21.webp — [Andrea Donato](https://unsplash.com/photos/MNu0n-3BIKs)
- 12.webp — [dwi rina](https://unsplash.com/photos/sjjvyTFsnW8)
- 18.webp — [Nathon Oski](https://unsplash.com/photos/EW_rqoSdDes)
- 19.webp — [Allef Vinicius](https://unsplash.com/photos/IvQeAVeJULw)
- 26.webp — [Joshua Lawrence](https://unsplash.com/photos/dU6eE_j2My8)
- 37.webp — [Salah Regouane](https://unsplash.com/photos/8HkPnJhC5Ic)
- 28.webp — [Land O'Lakes, Inc.](https://unsplash.com/photos/UnSFmJCCrW0)
- 30.webp — [Obi](https://unsplash.com/photos/-sRVfY0f2d8)
- 39.webp — [Mr Shave](https://unsplash.com/photos/4k60yfGy7fU)
- 46.webp — [Megan Bagshaw](https://unsplash.com/photos/YmaaUNbHHtw)
- 42.webp — [Michael DeMoya](https://unsplash.com/photos/Q82AM6BWBPM)
- 34.webp — [Ahmad Ebadi](https://unsplash.com/photos/zAsMbiVW5-M)
- 45.webp — [Salah Regouane](https://unsplash.com/photos/MRCdF3qUbp0)
- tools-mobile.webp — уменьшенный вариант снимка Andrea Donato (21.webp).

## Обновление

[Посмотреть сайт](https://ilakosarev361-ops.github.io/blade-co-barbershop/) · [Статус публикации](https://github.com/ilakosarev361-ops/blade-co-barbershop/actions)

В site/index.html находятся тексты, в site/style.css — оформление. Массивы services, team и looks в site/app.js задают услуги, мастеров и галерею. Название в HTML записано через `&amp;`. Форма показывает итог визита только в браузере. Время указано для Казани, доступны следующие 21 день начиная с завтра.

Проверьте страницу локально и отправьте изменения из ветки main.

```sh
node --check site/app.js
git add site
git diff --cached --check
git commit -m "Обновить услуги и стоимость"
git push origin main
```

GitHub Actions публикует только папку site. Для работы на другом компьютере нужен вход в GitHub с правом записи. Если публикация завершилась ошибкой, откройте журнал Publish barbershop в Actions. Чтобы отменить изменение, создайте обратный коммит через `git revert SHA` и отправьте его обычным push.
