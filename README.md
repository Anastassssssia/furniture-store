# 🛋️ Інтернет-магазин меблів

Це інтернет-магазин меблів, побудований на **React + Redux Toolkit** з підтримкою маршрутизації(React Router). Додаток надає можливість користувачам переглядати товари за категоріями, шукати необхідні позиції, переглядати деталі товарів та додавати їх у кошик. Проєкт реалізує базовий функціонал e-commerce застосунку та може бути використаний як стартова точка для розробки комерційних онлайн-магазинів.

## 🚀 Features
- 🔎 Пошук товарів за назвою  
- 📂 Категорії з динамічним завантаженням  
- 🛒 Кошик з підрахунком кількості та вартості  
- ⭐ Відгуки та рейтинг для товарів
- 📸 Галерея зображень товару  
- 📱 Адаптивний дизайн


## 🛠️ Tech Stack
- ⚛️ **React 18** — для побудови інтерфейсу
- 🔄 **Redux Toolkit** — для управління станом
- 🛣 **React Router DOM** — для маршрутизації сторінок
- 🎨 **SCSS** — для стилізації компонентів
- 🎠 **React Slick** — для слайдеру
- 📦 **JSON** — тестові дані для імітації бекенду

## 📂 Project Structure
```
furniture-store/
├── public/        # статичні файли
├── screenshots/   # скріншоти для README
├── src/           # основний код програми
│   ├── assets/        # статичні ресурси: зображення, іконки, медіа
│   ├── components/    # UI-компоненти
│   ├── pages/         # сторінки
│   ├── store/         # Redux slices
│   ├── utils/         # допоміжні функції 
│   ├── App.js         # головний компонент
│   └── index.js       # ініціалізація React
└── package.json       # залежності та налаштування проєкту
```

## ⚙️ Installation

```bash
# Клонування репозиторію
git clone https://github.com/Anastassssssia/furniture-store.git

# Перехід у директорію проєкту
cd furniture-store

# Встановлення залежностей
npm install

# Запуск у режимі розробки
npm start
```

## 📸 Preview

| Сторінка          | Web версія | Mobile версія |
|:-----------------:|:----------:|:-------------:|
| Головна сторінка  | <img src="./screenshots/web-home.png" width="500" height="400"/> | <img src="./screenshots/mobile-home.png" height="400"/> |
| Сторінка товару   | <img src="./screenshots/web-product.png" width="600" height="400"/> | <img src="./screenshots/mobile-product.png" height="400"/> |
| Сторінка категорії| <img src="./screenshots/web-category.png" width="600" height="400"/> | <img src="./screenshots/mobile-category.png" height="400"/> |
| Кошик             | <img src="./screenshots/web-cart.png" width="600" height="400"/> | <img src="./screenshots/mobile-cart.png" height="400"/> |
