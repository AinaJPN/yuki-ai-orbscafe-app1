<p align="center"><img src="assets/icon.png" alt="OrbsCafe icon" width="128" height="128"></p>

<h1 align="center">OrbsCafe</h1>

<p align="center">Learning event info &amp; news</p>

OrbsCafe is the companion app for OrbsCafe, a relaxed learning event that feels like a morning at a cafe. See the next event, the venue, your registration, who else is going and the latest news, all in one place.

Home
- Date and time of the next event, with a live countdown (days, hours, minutes, seconds)
- Register with one tap. The button turns purple and shows "✓ Registered", and you can cancel any time
- A bar showing how many people are going and how many seats are left
- Venue name and address, plus directions you can open with a tap
- "People going with you" shown as nickname tags with emoji. Register and you join the list
- A list of upcoming events after that

News
- Filter between notices and event reports. Unread posts get a dot, and the tab shows an unread count
- Mark everything as read in one tap
- Turn on admin mode to post and delete updates (a demo feature: posts are saved on this device only)

Settings
- Change your nickname, switch between Japanese and English, toggle admin mode, reset the demo data, or log out

To get started, just enter a nickname. Event details and attendees are sample data that recreate a Luma connection. Available in Japanese and English.

## Links

- Website: https://ainajpn.github.io/yuki-ai-orbscafe-app1/
- Privacy policy: https://ainajpn.github.io/yuki-ai-orbscafe-app1/privacy.html
- Android APK (built by GitHub Actions): https://github.com/AinaJPN/yuki-ai-orbscafe-app1/releases/latest
- Store checklist (in Japanese): [STORE_CHECKLIST.md](STORE_CHECKLIST.md)

## Run it

```bash
npm install
npx expo start          # scan the QR code with Expo Go (iPhone / Android)
npx expo start --web    # or open it in a browser
```

Built with [Expo](https://expo.dev) SDK 58 (React Native). App ID: `io.github.ainajpn.yukiaiorbscafeapp1`.

## What is in this repository

| Path | What it is |
| --- | --- |
| `App.js` | The app |
| `app.json`, `locales/` | Name (English / Japanese), app ID, icon, splash |
| `assets/` | Icon (1024×1024), Android adaptive icon, splash image, favicon |
| `store.config.json` | App Store text for [EAS Metadata](https://docs.expo.dev/eas/metadata/) (English / Japanese) |
| `store/screenshots/` | Store screenshots, taken by the *Store screenshots* workflow |
| `docs/` | Website and privacy policy (GitHub Pages) |
| `.github/workflows/android-apk.yml` | Builds an APK (`expo prebuild` → `gradlew assembleRelease`) and publishes it on Releases. Runs only when asked (a `build-apk-*` tag, or "Run workflow") |
| `.github/workflows/ios-eas.yml` | EAS Build + Submit to App Store Connect. Does nothing until the secrets are set |
| `eas.json`, `store/apple.json` | EAS and App Store Connect settings |

Made by [@AinaJPN](https://github.com/AinaJPN) with AI Chat Studio.
