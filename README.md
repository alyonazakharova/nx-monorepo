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

## Create the first admin and log in

With MongoDB running and `.env` configured, run this from the repository root in a separate terminal. The command writes directly to the database selected by `MONGO_URI` and does not require the API to be running.

```sh
npm run create-admin
```

Enter a lowercase email and a password when prompted. The password is hidden. Use 6–100 characters with uppercase and lowercase letters, a digit, and a symbol from `@$!%*?&`. An existing account with the same email will be left unchanged.

With the API and frontend running, open [the login page](http://localhost:4200/login). Enter the email in **Логин** and the password in **Пароль**, then click **Войти**.

Only signed-in administrators can create additional admins through `POST /users`.
