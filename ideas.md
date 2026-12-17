# Ideas

Things to build in Testing Ground, later.

## Gym progress dashboard
- Get full history from Hevy: Profile → Settings → Export & Import Data → Export (workout data CSV).
- After each workout, paste Hevy's share text to add it.
- Charts the free plan lacks: weight per exercise, weekly volume, personal records, muscle groups.
- Repo is public: decide whether workout notes should be shown.

## My own workout logger
- Web app that runs a session: exercises, sets, rest timer.
- Can't sync back into Hevy (Hevy allows only one Strong CSV import, ever).

## Password "black box" page
- Content encrypted in the browser (Web Crypto, AES), unlocked by a password.
- Only the encrypted version is ever pushed to the public repo.
- Use a long password (a short sentence), not one used anywhere else.

## Realtime chat
- Firestore collection of messages + a live listener on the page.
- Needs: sign-in (Google or anonymous), rules (length, rate limit, delete own only), load last 50 messages.
- End-to-end encryption is a separate, harder project.

## Firebase
- Project: `testing-ground-imjhd` (Jakarta, free Spark plan).
- Rules live in `firestore.rules` (paste into Firebase → Firestore → Rules → Publish after changes).
- Guests read only; only imam2715@gmail.com writes. Sheets named `private-*` are owner-only.
