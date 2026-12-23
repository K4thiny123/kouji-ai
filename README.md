# KOUJI AI — Website + Android

A responsive AI chatbot website that can also be packaged as an Android app with Capacitor.

## Requirements
- Node.js 20 or newer (LTS recommended)
- An OpenAI API key with API billing/credits enabled
- Android Studio only if you want to build/install the Android app

## 1. Install and configure
1. Extract this project.
2. Open a terminal in the `kouji-ai` folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Open `.env` and replace `your_openai_api_key_here` with your own API key.
6. Keep `.env` private. Never paste the API key into `src/` or commit `.env` to GitHub.

## 2. Run locally
Run `npm run dev`.
- Website: http://localhost:5173
- API health check: http://localhost:3001/api/health

The browser calls the local Express server, and the server calls the OpenAI API. Do not expose the API key in browser code.

## 3. Build the website
Run `npm run build`. The production website files will be in `dist/`.

For deployment, host the frontend and Express server with a provider that supports Node.js. Configure `OPENAI_API_KEY` and `OPENAI_MODEL` as server environment variables. Configure the frontend host to proxy `/api` to the backend, or change the API URL in `src/App.jsx` to your backend URL and configure CORS on the server. Use HTTPS in production.

## 4. Build the Android app
1. Install Android Studio and its Android SDK.
2. In this project folder, run `npm run build`.
3. Run `npx cap add android` (only once).
4. Run `npx cap sync android`.
5. Run `npx cap open android`.
6. In Android Studio, wait for Gradle sync, choose an emulator or connect an Android phone with USB debugging enabled, then press Run.

After changing the web app, run `npm run android:sync` and rebuild from Android Studio.

### Important Android networking note
The Android app must reach your deployed HTTPS backend. For production, set the API endpoint in `src/App.jsx` to your backend URL (for example `https://api.your-domain.com/api/chat`) and add CORS handling on the server for your app/site origins. Do not use `localhost` on a physical Android phone; it refers to the phone itself. For local emulator testing, Android emulator host access is usually `10.0.2.2`, but a deployed HTTPS backend is recommended.

## Included
- Filipino-friendly KOUJI AI assistant persona
- Responsive dark glass/neon interface
- New chat button
- Loading indicator and error messages
- OpenAI Responses API integration through a private backend
- Capacitor Android project configuration

## Production checklist
This is a starter project, not a finished commercial service. Before public launch add authentication, rate limiting, per-user quotas, abuse protection, database-backed chat history, privacy policy, and monitoring. Never ship an API key in the app. API usage may incur charges; check your provider's pricing and set usage limits.
