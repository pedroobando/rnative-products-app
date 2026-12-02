This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Runtime: Bun

This project is a **Bun** project. The lockfile is `bun.lock` and it is the only lockfile in the repo.

- Package manager: **bun** — `bun install`, `bun add`, `bun remove`, `bun run <script>`.
- One-off binaries: **bunx** — `bunx expo-doctor`, `bunx tsc --noEmit`, `bunx eas-cli ...`.
- Do not create or modify lockfiles other than `bun.lock`.
- Bun is installed at `/home/pedro/.bun/bin/bun` (`bun` v1.3.11). If `bun` is not on PATH, source the env: `export BUN_INSTALL="$HOME/.bun"; export PATH="$BUN_INSTALL/bin:$PATH"`.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Context7 MCP (docs under demand)

This project has the **Context7 MCP server** connected. Use it instead of relying on memory for any library, framework, SDK, API, CLI or cloud service (Expo, React Native, React Query, Zustand, axios, EAS, etc.).

- Tools: `context7_resolve-library-id(libraryName, query)` and `context7_query-docs(libraryId, query, language?, version?)`.
- Workflow: resolve the library id first, pick the best match (prefer the official/primary package and the version matching `package.json`), then query the docs — one concept per query.
- Known library ids: `/expo/expo`, `/websites/expo_dev` (Expo docs, highest benchmark score), `/expo/skills`, `/expo/examples`.
- Verify the connection with `bun test` (`tests/context7.test.ts`); it hits the public Context7 API and asserts a successful search + docs fetch.
- Docs: https://context7.com/docs

## Commands

Always run everything through **bun** / **bunx**:

```bash
bun install                  # install dependencies (regenerates bun.lock)
bunx expo install <package>  # ALWAYS use instead of bun add — resolves SDK-compatible versions
bunx expo start              # start the dev server
bunx expo lint               # lint
bunx tsc --noEmit            # typecheck
bunx expo-doctor             # diagnose dependency and config issues
bunx expo install --fix      # fix incompatible package versions
bunx eas-cli <command>       # EAS CLI
bun test                     # run bun tests (e.g. tests/context7.test.ts)
```

Equivalents through the package scripts: `bun run start`, `bun run ios`, `bun run android`, `bun run web`, `bun run lint`.

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Architecture & folder layout

```
src/
├── app/          Rutas de Expo Router ÚNICAMENTE (sin lógica de negocio)
├── core/         Negocio y acceso a datos. Sin React ni UI.
│   ├── api/      Instancia HTTP compartida (productsApi)
│   ├── auth/     actions/, interface/, index.ts
│   └── product/  actions/, interface/, index.ts
├── presentation/ UI y estado de React. Depende de core.
│   ├── auth/     store/, components/, index.ts
│   ├── product/  components/, hooks/, schemas/, index.ts
│   └── theme/    components/, hooks/, constants/, index.ts
├── helpers/      Adaptadores de infraestructura (p. ej. SecureStorageAdapter)
└── utils/        Funciones puras sin estado (p. ej. tryCatch, hexToRgba)
```

- Dependencias en una sola dirección: `app → presentation → core`. `core` nunca importa de `presentation`.
- Nombres de feature en **singular**: `auth`, `product`, `theme`.
- Cada feature expone su API pública en `index.ts`. Desde `app/` y otras capas, importa siempre del barrel (`@/presentation/product`, `@/core/auth`), no de rutas internas.
- Excepción: un archivo dentro de la misma feature puede importar un hermano por ruta relativa si el barrel crearía un ciclo (p. ej. `logout-icon-button.tsx` → `store/useAuthStore`).
- `helpers/` = adaptadores de infraestructura (con dependencias nativas o estado externo). `utils/` = funciones puras.
- `core/` no importa `productsApi` desde barrels de otra feature: usa `@/core/api/productsApi`.

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run the EAS CLI with `bunx eas-cli <command>`; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `bunx expo run:ios|android` locally, or `bunx eas-cli build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
