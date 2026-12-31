# 5MinMindfulness

A meditation made for you, based on how you feel today.

**5MinMindfulness** creates personalized **5-minute** guided meditations from a quick emotional check-in.

## Status

| Phase | Status |
| --- | --- |
| Phase 1 — Mobile UI | Complete |
| Phase 2 — Auth + Database | Implemented in code, including guest-account hardening |
| Phase 3A — Script generation | Implemented in code (OpenAI via Edge Function) |
| Phase 3B — Narration | Implemented in code (ElevenLabs via Edge Function) |
| Phase 4A — Daily reminders | Implemented in code (local notifications only) |
| MVP integration | `release/mvp-integration` combines Phase 4A, EAS development-build config, and compatible guest hardening |

Hosted Supabase, a real iPhone pass, and App Store Connect remain unverified on this branch. Do not treat this README as a device sign-off.

## Project layout

```
docs/                 Plans, setup guides, generation specs
mobile/               Expo SDK 57 + TypeScript + Expo Router app
supabase/             SQL migrations, Edge Functions, RLS tests
```

## Meditation duration

Single source of truth: `mobile/src/constants/meditation.ts`

| Setting | Value |
| --- | --- |
| Target duration | 300 seconds (5 minutes) |
| Acceptable range | 285–315 seconds |

## Launch locally

1. Configure Supabase — see `docs/PHASE2_SUPABASE_SETUP.md`
2. Create `mobile/.env` from `mobile/.env.example`
3. Apply migrations in `supabase/migrations/`
4. Install and start:

```bash
cd mobile
npm install
npx expo start
```

Daily reminders and the development client need a native iOS development build. After `eas.json` and `expo-dev-client` are present:

```bash
npx eas build --platform ios --profile development
npx expo start --dev-client
```

Typecheck and local unit checks:

```bash
cd mobile
npx tsc --noEmit
npm run test:validation
npm run test:script
npm run test:audio
npm run test:reminders
npm run test:auth
```

The live Phase 2 scripts (`test:phase2`, `test:accounts`) need `mobile/.env` and talk to the hosted project. They are not part of the local unit checks.

## Implemented highlights

- Anonymous auth on “Create My Meditation”, with single-flight guest session creation
- Email OTP, Google OAuth, and Apple sign-in, including guest identity linking
- Guest upgrades keep the same user id when Manual linking is enabled; a conflicting account does not merge guest data
- `daily_checkins` persistence with RLS
- Profile preferences, display name, and `user_preferences.reminder_local_time`
- Personalized script generation and ElevenLabs narration
- Local daily reminder at the time the user chooses; the iOS remote push entitlement is removed
- Account deletion via `supabase/functions/delete-account`
- EAS project id, `mobile/eas.json`, and `expo-dev-client` for development builds
- iOS `ITSAppUsesNonExemptEncryption` set to `false`

## Next step

Validate the hosted database, including `reminder_local_time`, then make a new iOS development build and verify check-in, narration, playback, and reminders on a real iPhone. Do not submit to TestFlight until that device pass is done.
