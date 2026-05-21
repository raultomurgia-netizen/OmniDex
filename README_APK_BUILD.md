# OmniDex — APK bauen ohne Installation am Geschäfts-PC

## Ziel
Du bekommst über Expo EAS einen Download-Link zu einer Android-APK.

## Was du brauchst
- Handy-Browser
- GitHub-Account: https://github.com
- Expo-Account: https://expo.dev

## Kurzanleitung

### 1) GitHub-Repo erstellen
1. Auf GitHub einloggen.
2. Neues Repository erstellen, z. B. `omnidex`.
3. Diese ZIP entpacken.
4. Den kompletten Inhalt dieses Ordners ins Repository hochladen.

Wichtig: Im Repo muss der Ordner `mobile` sichtbar sein.

### 2) Codespace öffnen
1. Im GitHub-Repo auf **Code** tippen.
2. Tab **Codespaces**.
3. **Create codespace on main**.

### 3) APK bauen
Im Codespace-Terminal diese Befehle nacheinander eingeben:

```bash
cd mobile
npm install
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

Bei `eas login` mit deinem Expo-Account einloggen.

Wenn Expo fragt:
- "Would you like to automatically create an EAS project?" -> **Y**
- "Generate a new Android Keystore?" -> **Y**
- "Commit changes?" -> falls gefragt: **Y** oder **n**, ist für den Test egal.

### 4) APK herunterladen
Am Ende zeigt Expo einen Link. Öffnen und APK herunterladen.

Auf Android ggf. erlauben:
**Einstellungen → Sicherheit → Unbekannte Apps installieren**

## Hinweis zur KI-Erkennung
Diese Version läuft erstmal im Mock-/Demo-Modus. Sie braucht keinen Server und keinen OpenAI-Key.
Echte KI-Erkennung bauen wir danach sauber über Backend + OpenAI API ein.

## App-Daten
- App-Name: OmniDex
- Android Package: com.tomurgia.omnidex
