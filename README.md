# Employee Task Service

Прототип веб-сервиса для учета задач сотрудников.
Приложение состоит из:

- backend API (Node.js + Express)
- frontend интерфейса (React)
- базы данных PostgreSQL

## Используемые технологии

Backend:
- Node.js
- Express
- PostgreSQL
- bcrypt
- jsonwebtoken
Frontend:
- React
- React Router
- Vite

## Создание базы данных

В PostgreSQL выполнить:

    CREATE DATABASE task_service;

Затем выполнить SQL из файла:

    backend/src/db/init.sql

## Настройка backend

Создать файл `.env` в папке backend:

    PORT=5000
    DB_HOST=localhost
    DB_PORT=5432
    DB_USER=postgres
    DB_PASSWORD=1
    DB_NAME=task_service
    JWT_SECRET=secret_key

## Запуск backend

    cd backend
    npm install
    npm run dev

Сервер будет доступен:

        http://localhost:5000
## Запуск frontend

    cd frontend
    npm install
    npm run dev
Frontend будет доступен:

        http://localhost:5173

