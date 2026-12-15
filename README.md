# Products App

Aplicación móvil de catálogo de productos construida con **Expo SDK 58**, **Expo Router** y **TypeScript**, siguiendo una arquitectura por capas (*core / presentation / app*).

> Proyecto del curso de React Native. Estado actual: **autenticación** (login y registro con persistencia del token en SecureStore), **listado y edición de productos** con paginación infinita, **cámara propia** con marca de agua, **galería local** de fotos e **subida de imágenes** de producto al servidor.
> Incluye además el setup del **asistente de IA** que mantiene el código (pi + OpenCode Zen) → [🤖 Asistente de IA](#-asistente-de-ia-pi--opencode-zen).

---

## 📸 Capturas

**Login** (iOS y Android):

![Pantalla de login en iOS y Android](objetivo.png)

**Listado de productos, edición y formulario** (Android e iOS):

![Listado de productos y formulario de edición en Android e iOS](objetivo(1).png)

---

## ✨ Funcionalidades

| Área | Qué hace |
| --- | --- |
| **Autenticación** | Login y registro (`/auth/login`, `/auth/register`), validación de sesión (`/auth/check-status`) y token guardado en SecureStore. |
| **Productos** | Listado paginado (10 por página, scroll infinito, *pull to refresh*), detalle y edición, y alta de nuevos productos desde el botón `+`. |
| **Formulario** | Validación con `react-hook-form` + `zod`: título, slug, descripción, precio, stock, tallas (`XS`–`XXL`) y género (`Kid`, `Men`, `Women`). |
| **Imágenes de producto** | Las fotos tomadas o importadas se suben a `POST /files/product`; el servidor devuelve el nombre del fichero que se guarda en `images`. También se pueden quitar imágenes existentes. |
| **Cámara** | Vista previa con `expo-camera`: disparo, cambio de cámara, flash/linterna, proporciones `1:1`, `3:4`, `9:16` y `Full`, recorte a la proporción elegida y confirmación/descarte de la foto. |
| **Marca de agua** | Cada foto lleva el texto `camera-app <fecha>` en la esquina inferior derecha, dibujado con `@shopify/react-native-skia`. |
| **Galería** | Cuadrícula de fotos guardadas en la carpeta privada de la app, visor con zoom, borrado, compartir (hoja nativa) e importación desde el rollo del móvil. |

---

## ⚙️ Esta aplicación se ejecuta con Bun

Este proyecto es un proyecto **Bun**. El único lockfile es `bun.lock`.

| Acción | Comando |
| --- | --- |
| Instalar dependencias | `bun install` |
| Ejecutar un script | `bun run start` |
| Ejecutar un binario suelto | `bunx expo-doctor` |
| Instalar una dependencia de Expo | `bunx expo install <pkg>` |
| EAS CLI | `bunx eas-cli build` |

Reglas:

- Todos los comandos del proyecto se ejecutan con `bun` (scripts) o `bunx` (binarios sueltos).
- No generes ni modifiques lockfiles distintos de `bun.lock`.
- Bun (v1.3.11) está instalado en `/home/pedro/.bun/bin/bun`. Si no está en el PATH:
  ```bash
  export BUN_INSTALL="$HOME/.bun"
  export PATH="$BUN_INSTALL/bin:$PATH"
  ```
- Node.js 20 LTS o superior solo es necesario como runtime alternativo; la gestión de dependencias y de binarios se hace con Bun.

---

## ⚠️ Antes de arrancar: configura el `.env`

El repositorio **no** incluye el archivo `.env` (está en `.gitignore`). Debes crearlo a partir de la plantilla:

```bash
cp .env.template .env
```

`.env.template` contiene las variables con valores de ejemplo:

```bash
EXPO_PUBLIC_STAGE=dev

EXPO_PUBLIC_API_URL=http://192.168.11.104:3000/api
EXPO_PUBLIC_API_URL_IOS=http://localhost:3000/api
EXPO_PUBLIC_API_URL_ANDROID=http://192.168.1.104:3000/api
```

**Actualiza las direcciones IP / URLs** de `.env` a las de tu entorno:

- `EXPO_PUBLIC_API_URL_IOS` → `http://localhost:3000/api` funciona en el **simulador de iOS**.
- `EXPO_PUBLIC_API_URL_ANDROID` → **cambia `192.168.1.104` por la IP local de tu máquina** (la del router, no la de Docker/VirtualBox). Consíguela con:

  ```bash
  hostname -I | awk '{print $1}'      # Linux
  ipconfig getifaddr en0             # macOS
  ```

  Ejemplo: `EXPO_PUBLIC_API_URL_ANDROID=http://192.168.1.57:3000/api`

- En **dispositivo físico** (Android o iOS) usa siempre la IP de tu máquina en la red local, no `localhost`.
- `EXPO_PUBLIC_API_URL` es el valor por defecto; `..._IOS` y `..._ANDROID` sobrescriben según plataforma.
- Tras cambiar `.env`, **reinicia el dev server** (`bun run start`) para que se apliquen los valores.

> El `.env` local nunca se sube al repositorio; cuando actualices IPs para tu máquina, edita **solo** `.env`, no `.env.template` (la plantilla se mantiene con valores genéricos para el resto del equipo).

---

## Stack

| Tecnología | Versión | Uso |
| --- | --- | --- |
| Expo | `~58.1.0` | Runtime y toolchain |
| Expo Router | `~58.0.33` | Navegación con file-based routing |
| React Native | `0.88.1` | Runtime móvil |
| React | `19.3.0` | UI |
| TypeScript | `~6.0.3` | Tipado estricto (`strict: true`) |
| Zustand | `^5.1.0` | Estado global (auth) |
| TanStack React Query | `^5.108.4` | Caché y paginación infinita de productos |
| Axios | `^1.21.1` | Cliente HTTP + interceptores |
| react-hook-form + zod | `^7.92.0` / `^4.6.7` | Formularios y validación |
| expo-secure-store | `~58.0.3` | Persistencia del token en el dispositivo |
| expo-camera | `~58.0.14` | Vista previa y captura de fotos |
| expo-image-picker | `~58.0.10` | Importar fotos del rollo del móvil |
| expo-image-manipulator | `~58.0.16` | Recorte de fotos a la proporción elegida |
| expo-file-system | `~58.0.17` | Almacenamiento privado de fotos |
| expo-sharing | `~58.0.24` | Compartir fotos con la hoja nativa |
| expo-audio | `~58.0.12` | Sonido del obturador |
| @shopify/react-native-skia | `2.14.0` | Dibujo de la marca de agua sobre la foto |
| expo-symbols | `~58.0.5` | Iconos SF Symbols (iOS) / Material (Android) |
| expo-font | `~58.0.12` | Carga de las fuentes Kanit |
| Reanimated | `4.7.1` | Animaciones |
| expo-image / expo-glass-effect / expo-constants / expo-linking / expo-web-browser / @expo/ui | `~58` | UI y assets |

- Gestor de paquetes: **Bun** (existe `bun.lock`).
- React Compiler y Typed Routes habilitados (`app.json` → `experiments`).

---

## Requisitos previos

- [Bun](https://bun.sh) 1.x — **gestor de paquetes y runtime de comandos de este proyecto** (`bun install`, `bunx`)
- [Node.js](https://nodejs.org) 20 LTS o superior (solo como runtime alternativo)
- Expo Go **o** un development build (al usar librerías nativas como `expo-camera`, `@shopify/react-native-skia`, `expo-glass-effect` o Reanimated 4)
- Xcode (iOS) / Android Studio (Android) solo si vas a compilar nativo

---

## Instalación

```bash
bun install
```

> Ejecuta siempre los comandos con `bun` / `bunx`.

Crea el `.env` desde la plantilla y **actualiza las URLs/IPs** a las de tu máquina:

```bash
cp .env.template .env
```

Detalle en [Antes de arrancar](#️-antes-de-arrancar-configura-el-env).

---

## Scripts

```bash
bun run start      # Metro / dev server (equivalente a `expo start`)
bun run android    # Abre en emulador Android
bun run ios        # Abre en simulador iOS
bun run web        # Abre en navegador
bun run lint       # ESLint (expo lint)
bun test           # Tests (tests/context7.test.ts)
```

Comandos adicionales recomendados:

```bash
bunx expo-doctor            # Diagnóstico de dependencias y configuración
bunx tsc --noEmit           # Typecheck
bunx expo install <pkg>     # Instalar paquetes compatibles con el SDK
```

> ⚠️ Usa siempre `bunx expo install` en lugar de `bun add` para dependencias de Expo: resuelve las versiones compatibles con el SDK instalado.

---

## Variables de entorno

Archivo `.env` (ignorado por git), generado desde `.env.template`:

```bash
EXPO_PUBLIC_STAGE=dev

EXPO_PUBLIC_API_URL=http://192.168.11.104:3000/api
EXPO_PUBLIC_API_URL_IOS=http://localhost:3000/api
EXPO_PUBLIC_API_URL_ANDROID=http://192.168.1.104:3000/api
```

- Las variables con prefijo `EXPO_PUBLIC_` son visibles en el bundle cliente.
- `EXPO_PUBLIC_STAGE=prod` usa `EXPO_PUBLIC_API_URL` para todas las plataformas; cualquier otro valor usa `..._IOS` / `..._ANDROID`.
- `EXPO_PUBLIC_API_URL_IOS` apunta a `localhost` del simulador; en dispositivo físico usa la IP de tu máquina en la red local (`EXPO_PUBLIC_API_URL_ANDROID`).
- **Cambia la IP de ejemplo por la de tu entorno** y reinicia el dev server.

---

## Estructura del proyecto

```
.
├── app.json                     # Config Expo: plugins (router, splash, font, camera, image-picker, secure-store, audio), experiments
├── AGENTS.md                    # Instrucciones del repo para agentes de IA
├── objetivo.png / objetivo(1).png  # Capturas usadas en este README
├── .claude/settings.json        # Plugin oficial de Expo para Claude
└── src/
    ├── app/                         # Rutas (Expo Router) — cada archivo es una pantalla
    │   ├── _layout.tsx              # Layout raíz: fuentes, splash, QueryClient, ThemeProvider
    │   ├── auth/
    │   │   ├── login/index.tsx      # Pantalla de login
    │   │   └── register/index.tsx   # Pantalla de registro
    │   ├── camera/index.tsx         # Cámara: captura, proporción, confirmación
    │   ├── gallery/index.tsx        # Galería de fotos locales (visor, borrado, importación)
    │   └── (products-app)/
    │       ├── _layout.tsx          # Guard de sesión: checkStatus() + Redirect
    │       ├── (home)/index.tsx     # Listado de productos + botón `+` para crear
    │       └── product/[id].tsx     # Edición (`/product/:id`) y alta (`/product/new`)
    │
    ├── core/                        # Dominio: lógica de negocio, independiente de la UI
    │   ├── api/productsApi.ts       # Instancia de Axios compartida + interceptor de token
    │   ├── auth/
    │   │   ├── actions/auth-action.ts    # authLogin, authRegister, checkStatus
    │   │   ├── interface/iuser.interface.ts
    │   │   └── index.ts
    │   └── product/
    │       ├── actions/
    │       │   ├── get-product-action.ts              # GET /products (paginado)
    │       │   ├── get-product-by-id-actions.ts       # GET /products/:id
    │       │   ├── update-create-product-action.ts    # POST /products · PATCH /products/:id
    │       │   └── upload-product-image-action.ts     # POST /files/product
    │       ├── interface/product.interface.ts
    │       ├── utils/product-images.ts                # Conversión URL pública ↔ nombre de fichero
    │       └── index.ts
    │
    ├── helpers/                     # Adaptadores sobre APIs nativas
    │   ├── adapters/security-storage.adapter.ts  # SecureStore (setItem/getItem/deleteItem)
    │   ├── camera/
    │   │   ├── photo-crop.ts        # Recorte a la proporción elegida
    │   │   ├── photo-storage.ts     # Guardar / listar / borrar fotos en documentDirectory/photos
    │   │   ├── photo-watermark.ts   # Marca de agua con Skia
    │   │   └── photo-sharing.ts     # Compartir con expo-sharing
    │   └── index.ts
    │
    ├── presentation/                # Capa de presentación
    │   ├── auth/
    │   │   ├── components/logout-icon-button.tsx
    │   │   ├── store/useAuthStore.ts    # Store Zustand (status, token, user)
    │   │   └── index.ts
    │   ├── camera/
    │   │   ├── components/          # Botones: disparo, flash, cambiar cámara, proporción, confirmar, galería…
    │   │   ├── hooks/use-camera.ts, use-save-photo.ts
    │   │   ├── store/useCameraStore.ts  # Fotos seleccionadas para el producto en curso
    │   │   └── index.tsx
    │   ├── gallery/
    │   │   ├── components/          # PhotoGrid, PhotoViewer, ZoomablePhoto, ImportPhotosButton
    │   │   └── hooks/use-gallery.ts, use-import-photos.ts
    │   ├── product/
    │   │   ├── components/          # ProductList, ProductCard, ProductForm, ProductGallery, ChipGroup
    │   │   ├── hooks/useProducts.ts, useProductbyId.ts
    │   │   └── schemas/product-form.schema.ts
    │   └── theme/                   # Tokens, hooks y componentes Themed*
    │       ├── components/{themed-text,themed-view,themed-input,themed-input-pass,themed-button,themed-link,hint-row,external-link,camera-button}.tsx
    │       ├── constants/theme.ts   # Colors, Fonts, Spacing
    │       └── hooks/{use-theme,use-color-scheme,use-color-scheme.web}.ts
    │
    ├── utils/                       # Funciones puras sin estado
    │   ├── try-catch.ts             # tryCatch / tryCatchSync (nunca lanzan)
    │   ├── format-photo-date.ts
    │   └── hex-to-rgba.ts
    └── global.css
```

### Convenciones

- **Alias de import**: `@/` → `src/`, `@/assets/` → `assets/` (definidos en `tsconfig.json`).
- Las pantallas viven en `src/app/`; componentes, hooks y utilidades **fuera** de `src/app/`.
- Dependencias en una sola dirección: `app → presentation → core`. `core` nunca importa de `presentation`.
- Cada feature expone su API pública en `index.ts` y se importa desde el barrel (`@/presentation/product`, `@/core/auth`).
- El tema se consume siempre a través de `useTheme()` y los componentes `ThemedText` / `ThemedView`.
- Las acciones de `core/` devuelven datos planos y delegan el manejo de errores en `tryCatch` (devuelve la tupla `[data, error]`).
- Los adaptadores sobre APIs nativas viven en `src/helpers/` y exponen una API estática o funciones asíncronas.

---

## Navegación

Expo Router con file-based routing:

```ts
import { Link, router, useLocalSearchParams } from 'expo-router';

router.push('/auth/login');
router.replace('/(products-app)/(home)');
router.push({ pathname: '/(products-app)/product/[id]', params: { id: 'new' } });
```

- `src/app/_layout.tsx` es el `Stack` raíz: carga las fuentes **Kanit** (`KanitRegular`, `KanitThin`, `KanitBold`) con `expo-font`, oculta el splash cuando las fuentes están listas y envuelve la app en `QueryClientProvider` y `ThemeProvider` (claro/oscuro).
- `src/app/(products-app)/_layout.tsx` define el `Stack` del área autenticada con el header "Productos" y el botón de logout (`LogoutIconButton`).
- `src/app/(products-app)/product/[id].tsx` sirve para crear (`id = 'new'`) y editar (`id = <uuid>`) un producto.
- `src/app/camera/` y `src/app/gallery/` son pantallas a pantalla completa fuera del área de productos.
- `typedRoutes` está activado: las rutas son autocompletadas y verificadas por TypeScript.

---

## Autenticación

Flujo actual en `src/core/auth` + `src/presentation/auth/store/useAuthStore.ts`:

1. `useAuthStore.login(email, password)` → `authLogin()` → `POST /auth/login`.
2. La respuesta (`AuthResponse`) se separa en `{ user, token }`.
3. `changeStatus()` fija `status: 'authenticated' | 'unauthenticated' | 'checking'`, guarda `user` y `token` en el store y **persiste el token** en `SecureStore` con la clave `token`.
4. `checkStatus()` valida el token con `GET /auth/check-status` (cabecera `Authorization: Bearer <token>`).
5. `src/app/(products-app)/_layout.tsx` actúa de **guard**: llama a `checkStatus()` al montar, muestra `ActivityIndicator` mientras `status === 'checking'` y hace `Redirect` a `/auth/login` si la sesión no es válida.
6. `useAuthStore.logout()` limpia el estado y **borra el token** de SecureStore.

### Registro

`src/app/auth/register/index.tsx` → `authRegister(fullName, email, password)` → `POST /auth/register`. Tras el registro llama a `changeStatus()` (persiste el token) y redirige a `/(products-app)/(home)`. Si la API devuelve error, muestra una `Alert`.

### Persistencia del token (SecureStore)

`src/helpers/adapters/security-storage.adapter.ts` envuelve `expo-secure-store` con la misma tupla `[data, error]` de `tryCatch` y muestra un `Alert` ante fallos:

```ts
await SecureStorageAdapter.setItem('token', token);
const token = await SecureStorageAdapter.getItem('token');
await SecureStorageAdapter.deleteItem('token');
```

### Cliente HTTP e interceptores

`src/core/api/productsApi.ts`:

- Resuelve la `baseURL` desde el entorno: `EXPO_PUBLIC_API_URL` en `prod`, `EXPO_PUBLIC_API_URL_IOS` en iOS y `EXPO_PUBLIC_API_URL_ANDROID` en el resto.
- **Interceptor de petición**: inyecta `Authorization: Bearer <token>` leyendo el token de SecureStore en cada petición.

Pendientes (marcados con `TODO` en el código):

- **Interceptor de respuesta**: normalizar errores y cerrar sesión ante `401`.
- **Guard de sesión**: `checkStatus()` usa el token que hay en memoria del store; leerlo de SecureStore al arrancar la app.
- Validar el flujo de **register** contra la API real.
- **Logout**: falta invalidar el refresh token en el backend (si aplica).

---

## Productos

Acciones en `src/core/product/actions/` y hooks en `src/presentation/product/hooks/`:

| Operación | Endpoint | Función / hook |
| --- | --- | --- |
| Listar (paginado, 10 por página) | `GET /products?limit&offset` | `getProducts` · `useProducts` (`useInfiniteQuery`) |
| Detalle | `GET /products/:id` | `getProductById` · `useProductbyId` |
| Crear | `POST /products` | `updateCreateProduct` (`id` ausente o `'new'`) |
| Editar | `PATCH /products/:id` | `updateCreateProduct` |
| Subir imagen | `POST /files/product` (multipart) | `uploadProductImage` |

Detalles de implementación:

- Las URLs públicas de las imágenes se construyen como `${API_URL}/files/product/<nombre>`. Al guardar, `toImageName()` convierte de nuevo a nombre de fichero.
- En `handleSubmit` de `product/[id].tsx` se envía **la lista completa** de `images` (existentes menos las quitadas + fotos nuevas). Si se enviara solo lo nuevo, el `PATCH` borraría las demás.
- Al guardar, cada foto local (`file://…`) se sube primero; si una subida falla, el producto **no** se guarda.
- Precio y stock se convierten a número antes de enviarlos; `gender` vacío se omite porque la API no lo admite como `null`.

---

## Cámara y galería

### Cámara (`src/app/camera`, `presentation/camera`, `helpers/camera`)

- Pide permiso de cámara y muestra un mensaje específico si está denegado permanentemente.
- Controles: disparo, cambio de cámara frontal/trasera, linterna, proporción de la foto y acceso a la galería.
- Proporciones disponibles (`ASPECT_RATIO_OPTIONS`):

  | Clave | Proporción | Resolución de captura |
  | --- | --- | --- |
  | `1:1` | cuadrada | `3060x3060` |
  | `3:4` | retrato | `4080x3060` |
  | `9:16` | vertical | `1080x1920` |
  | `full` | pantalla completa | `4080x1888` |

- La foto se captura con calidad `0.7`, sin sonido nativo (se reproduce `sound-camera-auto.wav` con `expo-audio`), se recorta a la proporción elegida y se le añade la marca de agua `camera-app <fecha>`.
- Tras capturar, se muestra la foto para **confirmar** (se guarda) o **descartar**. Al confirmar en el flujo de producto, la foto se añade al `useCameraStore` y se devuelve a la pantalla anterior.

### Galería (`src/app/gallery`, `presentation/gallery`)

- Las fotos se guardan en `documentDirectory/photos` (privado de la app, **no** en la galería del sistema).
- Cuadrícula ordenada de la más reciente a la más antigua.
- Visor con zoom, borrado, compartir con la hoja nativa (`expo-sharing`, `image/jpeg`) y selección de la foto para el producto en curso (se añade a `useCameraStore`).
- Botón para **importar** una o varias fotos del rollo del móvil (`expo-image-picker`, calidad original). Si el permiso se deniega de forma permanente, se ofrece abrir los ajustes.

---

## Tema y estilos

`src/presentation/theme/constants/theme.ts` define:

- `Colors.light` / `Colors.dark` (`text`, `background`, `backgroundElement`, `backgroundSelected`, `textSecondary`, `primary`, `border`, `icon`, `placeholder`, `subtitle`).
  - `primary`: `#4F46E5` (claro) / `#818CF8` (oscuro).
- `Fonts` por plataforma (iOS / Android / web).
- `Spacing` (escala `half` → `six`), `BottomTabInset` y `MaxContentWidth`.

```ts
const { primary } = useTheme();

<ThemedText style={{ fontFamily: 'KanitBold', color: primary }}>Hola</ThemedText>;
```

Componentes disponibles en `src/presentation/theme`: `ThemedText`, `ThemedView`, `ThemedInput`, `ThemedInputPass`, `ThemedButton`, `ThemedLink` (con soporte `dismissTo` para hacer pop en el Stack), `CameraButton`, además de `HintRow` y `ExternalLink`.

---

## Builds y publicación (EAS)

```bash
bunx eas-cli build --profile development   # development build
bunx eas-cli build --platform ios           # build de producción
bunx eas-cli submit                         # envío a las stores
```

- Perfiles definidos en `eas.json`: `development` (development client, distribución interna), `preview` (interna) y `production` (autoincrement).
- No existen carpetas `ios/` ni `android/`: se usan **Continuous Native Generation**. Nunca las edites a mano; configura el comportamiento nativo en `app.json` y *config plugins*.
- Añadir librerías con código nativo exige un development build (`bunx expo run:ios|android` o `eas build --profile development`); Expo Go no las incluye.

---

## Buenas prácticas

- Lee la versión de `expo` en `package.json` antes de usar una API de Expo y consulta la documentación versionada: <https://docs.expo.dev/versions/v58.0.0/>. Expo introduce breaking changes en cada release; no confíes en la memoria.
- `bunx expo install <package>` para dependencias de Expo; `bunx expo install --fix` para corregir versiones incompatibles.
- Ejecuta `bun run lint` y `bunx tsc --noEmit` antes de dar por terminada una tarea.
- Evita editar `ios/` y `android/` manualmente.

---

## 🤖 Asistente de IA (pi + OpenCode Zen)

El código de este repo se desarrolla con **[pi](https://github.com/earendil-works/pi-coding-agent)** como agente y **OpenCode Zen** (`opencode-go`) como proveedor de modelos.

### Modelos

| Modelo | ID en pi | Uso |
| --- | --- | --- |
| MiniMax M3.1 Flash | `minimax-m3.1-flash` | **Modelo principal** (loop del agente): implementación de features, refactors, análisis |
| Claude Haiku 5.5 | `claude-haiku-5-5` | **Subagentes y tareas rápidas**: búsquedas, lectura de archivos, revisión visual (admite imagen) |

Ambos están disponibles en el mismo provider, por lo que se pueden alternar sin cambiar de cuenta ni de backend.

> 🧠 **Modelo usado para generar el código de este README y del proyecto:** `claude-haiku-5-5` (Claude Haiku 5.5, vía `opencode-go`).

### Configuración

La configuración vive en el directorio de agente de pi (`~/.pi/agent/`), **fuera del repositorio**:

| Archivo | Contenido |
| --- | --- |
| `~/.pi/agent/settings.json` | `defaultModel`, `defaultProvider`, `defaultThinkingLevel`, extensiones instaladas |
| `~/.pi/agent/auth.json` | Credenciales del provider `opencode-go` |
| `~/.pi/agent/models-store.json` | Catálogo de modelos del provider |

Variables de entorno que fija la sesión actual:

```bash
PI_PROVIDER=opencode-go
PI_MODEL=minimax-m3.1-flash
PI_REASONING_LEVEL=medium
```

Cambiar de modelo puntualmente:

```bash
pi --model opencode-go/claude-haiku-5-5      # subagente económico
pi --model opencode-go/minimax-m3.1-flash    # principal
pi --list-models                              # catálogo completo
```

### Extensiones instaladas

| Extensión | Para qué sirve |
| --- | --- |
| `pi-subagents` | Lanzar agentes especializados (Explore, Plan, general-purpose) y *workflows* deterministas |
| `pi-web-access` | Búsqueda web y lectura de páginas/documentación |
| `pi-mcp-adapter` | Conectar servidores MCP externos (p. ej. Context7, configurado en `.pi/mcp.json`) |
| `pi-todo-lite` | Plan de pasos visible para el usuario |
| `ask-user-question` | Preguntas de opción múltiple para decisiones ambiguas |
| `task-complete-notify` | Notificación de escritorio al terminar tareas largas |

### Reglas del repo para el agente

- `AGENTS.md` (raíz) define las convenciones: **Bun como gestor de paquetes**, Expo Router, y la obligación de consultar la documentación versionada de Expo (`https://docs.expo.dev/versions/v58.0.0/`) en lugar de fiarse de la memoria.
- `.claude/settings.json` habilita el **plugin oficial de Expo** para Claude Code.
- `.pi/agents/claude.md` define el subagente `claude` (Claude Haiku 5.5).
- Antes de dar una tarea por terminada hay que ejecutar `bun run lint` y `bunx tsc --noEmit`.

---

## Recursos

- [Documentación de Expo](https://docs.expo.dev/) · [Expo Router](https://docs.expo.dev/router/introduction) · [llms.txt de Expo](https://docs.expo.dev/llms.txt)
- [EAS Build](https://docs.expo.dev/eas/build/introduction) · [EAS Submit](https://docs.expo.dev/eas/submit/introduction)
- [Guía de TypeScript](https://docs.expo.dev/guides/typescript/) · [ESLint](https://docs.expo.dev/guides/using-eslint/)

---

## Licencia

Ver [LICENSE](./LICENSE).
