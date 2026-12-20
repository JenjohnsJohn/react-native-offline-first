# react-native-offline-first

Replay-safe cart edits for offline mobile screens.

**Developer preview · MIT**

Add a cart edit and replay it. The quantity remains unchanged on replay. The event array is in memory. Persist it and enforce idempotency at the server before connecting a transport.

Use Node 22 and an Expo SDK 54 development client. Run npm start after installation. CI tests the model and produces an Android JavaScript bundle. A native device run is still needed.

## Check locally

```sh
npm install
npm test
npx expo export --platform android
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
