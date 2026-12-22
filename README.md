# Traxx360

This Nx workspace contains a React frontend in `apps/ui` and a NestJS API in `apps/api`. The API stores data in MongoDB.

## Run locally

Install Node.js 22.12+ with npm and start Docker with Compose v2. Run all commands from the repository root.

1. Install dependencies and create your local configuration. Skip the copy if you already have a `.env` file.

   ```sh
   npm ci
   cp .env.example .env
   ```

2. Start MongoDB and the API.

   ```sh
   docker compose -f docker-compose.local.yml up -d
   npx nx serve @project/api
   ```

3. In a second terminal, start the frontend.

   ```sh
   npx nx dev @project/ui
   ```

Open [the app](http://localhost:4200) or [the Swagger API docs](http://localhost:8080/swagger). To send email, replace the example mail settings in `.env` with working SMTP credentials.

Press Ctrl+C in both terminals to stop the apps. Run `docker compose -f docker-compose.local.yml down` to stop MongoDB and keep its data.

## Create the first user and log in

A fresh database has no default account. With the API running, create a local administrator once.

1. Open [Swagger](http://localhost:8080/swagger), expand **POST /users**, and click **Try it out**.
2. Replace the example values below with your lowercase email and a unique local password. Use 6–100 characters with uppercase and lowercase letters, a digit, and a symbol from `@$!%*?&`.

   ```json
   {
     "username": "dev@example.com",
     "password": "ChangeMe42!"
   }
   ```

3. Click **Execute**. A **201** response confirms creation.
4. Open [the login page](http://localhost:4200/login). Enter the same email in **Логин** and password in **Пароль**, then click **Войти**.

**Local development only.** Anyone who can reach `POST /users` can create an administrator, even after the first account exists. Keep the API private.
