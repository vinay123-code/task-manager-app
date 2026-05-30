# Task Manager

Monorepo with an Express/MongoDB backend and an Expo React Native mobile app.

## MongoDB Atlas Setup

1. Create a free MongoDB Atlas account at `https://www.mongodb.com/cloud/atlas`.
2. Create a new project and a free shared cluster.
3. Create a database user with a username and password.
4. Add your current IP address in Network Access, or use `0.0.0.0/0` for development only.
5. Open the cluster connection modal, choose Drivers, and copy the MongoDB connection string.
6. Replace the username, password, cluster host, and database name in `backend/.env`.

## Environment Variables

Create `backend/.env` from `backend/.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/task-manager?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret
SMTP_USER=your_gmail_address@gmail.com
SMTP_PASS=your_gmail_app_password
```

For Gmail SMTP, use a Gmail App Password rather than your normal account password.

Create `mobile/.env` from `mobile/.env.example`:

```env
EXPO_PUBLIC_API_URL=http://localhost:5000
```

For a physical device, replace `localhost` with your computer's LAN IP address, for example `http://192.168.1.25:5000`.

## Run Locally

Install backend dependencies and start the API:

```bash
cd backend
npm install
npm run dev
```

Install mobile dependencies and start Expo:

```bash
cd mobile
npm install
npx expo start
```

## Build Android APK

From the mobile folder:

```bash
cd mobile
npx eas build -p android --profile preview
```

Make sure EAS is configured for the Expo project before running the build command.
