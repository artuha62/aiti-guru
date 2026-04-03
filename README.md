https://aiti-guru-nine.vercel.app/

SPA-приложение для управления каталогом товаров(Страницы логина и каталога).

Технологии:

- React 19 + TypeScript
- Vite
- Zustand
- TanStack Query
- Axios
- React Hook Form + Zod
- React Router 7
- SCSS Modules
- Vitest

API:

Используется публичный API [DummyJSON](https://dummyjson.com):
- POST /auth/login - авторизация
- GET /products - список товаров
- GET /products/search?q= - поиск
- GET /products?limit=&skip=&sortBy=&order= - список товаров с сортировкой
- POST /products/add - добавление товара

Установка и запуск:

```bash
# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev

# Сборка для продакшена
npm run build

# Запуск тестов
npx vitest
```

Приложение откроется на http://localhost:5173

Использование:

1. Авторизация
При входе используйте тестовые данные DummyJSON:

- Логин: emilys
- Пароль: emilyspass

В режиме разработки (npm run dev) поля заполняются автоматически.

Чекбокс «Запомнить данные» сохраняет токен в localStorage, иначе — в sessionStorage.

2. Каталог товаров
После авторизации открывается страница каталога:

- **Поиск** - ввод с debounce, синхронизация с URL (`?search=`)
- **Сортировка** - клик по заголовку колонки открывает меню (↑ по возрастанию, ↓ по убыванию, очистить), состояние в URL (`?sortBy=price&order=asc`)
- **Пагинация** - MUI-стиль с "..."
- **Добавить товар** - модальное окно с валидацией

3. Выход
Кнопка «Выйти» в шапке очищает токен и редиректит на /login.

Архитектура (FSD):
```
src/
├── app/           # Точка входа, роутер, глобальные стили
├── pages/         # Страницы (LoginPage, CatalogPage)
├── widgets/       # Композитные блоки (LoginCard, ProductsCatalog, AddProductModal)
├── features/      # Фичи (auth, add-product, search-products, sort-products)
├── entities/      # Бизнес-сущности (product)
├── shared/        # UI-kit, хуки, утилиты, API-клиент
└── assets/        # Иконки, шрифты
```
Тестирование:

Покрыто unit-тестами (Vitest + jsdom):
- useAuthStore - авторизация, сохранение токена, logout
- paramsToFilters - парсинг URL параметров в объект фильтров
- getVisiblePages - алгоритм отображения страниц с многоточием

```bash
npx vitest        # watch mode
npx vitest run    # single run
```

Особенности реализации:

- **Optimistic UI** - при смене страницы/поиска/сортировки старые данные остаются видимыми (placeholderData), таблица становится полупрозрачной
- **URL-синхронизация** - все фильтры (search, page, sortBy, order) хранятся в URL
- **Защищённые роуты** - без токена редирект на /login
- **Toast-уведомления** - при добавлении товара
