# CreatureDex MVP

Pokédex-inspirierter, aber eigenständiger KI-Scanner für Android/iOS.

## Mobile
```bash
cd mobile
npm install
npm run start
```

Für APK via Expo EAS:
```bash
npm install -g eas-cli
npx eas login
npx eas build -p android --profile preview
```

## Backend
```bash
cd backend
cp .env.example .env
# OPENAI_API_KEY eintragen
npm install
npm run dev
```

Danach in `mobile/App.tsx` `BACKEND_URL` auf deine Backend-URL setzen.

## Rechtlicher Hinweis
Nicht als Original-Pokédex oder Pokémon-App veröffentlichen. Eigene Marke, eigene UI-Assets, kein offizielles Branding verwenden.
