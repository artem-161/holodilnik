# Холодильник

Учёт продуктов дома: PWA для iPhone. Требования и этапы описаны в [SPEC.md](SPEC.md).

## Запуск

```bash
npm install
npm run dev
```

Откроется на http://localhost:5173. С телефона в той же Wi‑Fi сети: адрес `Network` из вывода команды.

- `npm run build`: production-сборка в `dist/` (с service worker)
- `npm run icons`: перерисовать иконки в `public/`

Выпуск на GitHub Pages и подключение Firebase: [ЗАПУСК.md](ЗАПУСК.md).

## Структура

- `src/store.ts`: данные и все действия с ними; копия в localStorage, при подключённом доме — синхронизация
- `src/cloud.ts`: Firebase (анонимный вход, общий дом по коду, Firestore); грузится, только если заполнен `src/firebaseConfig.ts`
- `firestore.rules`: правила доступа к данным
- `.github/workflows/deploy.yml`: сборка и публикация на GitHub Pages при пуше в `main`
- `src/data/catalog.ts`: категории и справочник продуктов с типичными сроками
- `src/lib/templates.ts`: автоподсказки (история покупок + справочник)
- `src/screens/`: экраны, `src/components/`: формы и карточки
