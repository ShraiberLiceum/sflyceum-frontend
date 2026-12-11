# Білоцерківський корпоративний ліцей родини Шрайбер (Frontend)

Чистий фронтенд-проєкт, створений на базі експорту сайту `sflyceum.com` зі збереженням оригінальної візуальної айдентики, кольорової палітри (`#402872`, `#00828F`, `#FA6B03`), структури меню та всіх сторінок.

## Швидкий запуск локально

```bash
npm install
npm run dev
```

## Деплой на GitHub Pages (за 2 хвилини)

У репозиторій вже додано готовий workflow `.github/workflows/deploy.yml`:

1. Створіть новий репозиторій на GitHub та завантажте туди вміст цієї папки:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SFLyceum frontend"
   git branch -M main
   git remote add origin https://github.com/<ваш-логін>/<назва-репо>.git
   git push -u origin main
   ```
2. У налаштуваннях репозиторію на GitHub перейдіть у **Settings → Pages**.
3. У полі **Build and deployment → Source** виберіть **GitHub Actions**.
4. Через ~40 секунд сайт автоматично збереться і стане доступним за посиланням `https://<ваш-логін>.github.io/<назва-репо>/`.

## Підключення майбутнього бекенду

Весь контент винесено з компонентів у шар даних (`src/data/*.json`) та обгорнуто в сервіс `src/services/api.js`:

1. Скопіюйте `.env.example` у `.env`.
2. Змініть `VITE_DATA_SOURCE=api` та вкажіть `VITE_API_BASE_URL=https://ваш-бекенд/api/v1`.
3. Методи в `lyceumApi` (`getNews`, `getStaff`, `getCertificationList`, `sendContactForm`, `searchSite`) автоматично почнуть працювати з вашим REST API без переписування інтерфейсу.
