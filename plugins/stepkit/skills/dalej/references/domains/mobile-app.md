# Wzorzec: aplikacja na telefonie (PWA) i logowanie PIN-em

Czytasz razem z `code-conventions.md` i `login.md`, gdy w `docs/OVERVIEW.md` w „Dodatkach” jest „Aplikacja na ekranie
telefonu”. Część „Logowanie PIN-em” tylko przy dodatku „Logowanie PIN-em na telefonie”. W projekcie ten plik jest
w `docs/conventions/`.

## Aplikacja na ekranie telefonu

- **To nie jest tryb offline.** Dane zawsze przychodzą z serwera. Service worker obsługuje tylko otwieranie stron
  (`request.mode === 'navigate'`, ten sam adres): `fetch(request)`, a przy braku sieci `offline.html` z pamięci.
  `/api/*` i pliki aplikacji idą zwykłą drogą przeglądarki, więc po wdrożeniu nowa wersja jest od razu na telefonie.
  `install` zapamiętuje `offline.html` i jedną ikonę w pamięci z numerem wersji (`skipWaiting`), `activate` kasuje
  starsze pamięci (`clients.claim`). Numer podnosisz tylko przy zmianie `offline.html`.
- `offline.html` to samodzielna strona bez Reacta: nazwa aplikacji, „Brak połączenia z internetem”, przycisk
  „Spróbuj ponownie”, kolory z motywu (jasny i ciemny przez `prefers-color-scheme`, gdy aplikacja ma oba).
- `manifest.webmanifest`: nazwa z `OVERVIEW.md`, `lang: "pl"`, `start_url: "/login"` (przy żywej sesji ekran logowania
  sam przechodzi na ekran startowy roli), `scope: "/"`, `display: "standalone"`, kolory z `shared/src/theme.ts`.
  Ikony 192 i 512 px, osobna `maskable` z marginesem i `apple-touch-icon` 180 px, generowane jednym skryptem z logo
  albo znaku z `DESIGN.md`. W `index.html` tagi dla iPhone'a (`apple-mobile-web-app-capable`, `-title`).
- **Aplikacja ze stroną dla odwiedzających:** zainstalowana aplikacja zawsze zaczyna od logowania, nigdy od strony
  frontowej. `start_url: "/login"` (przy żywej sesji od razu ekran startowy roli). W trybie aplikacji
  (`isInstalledApp()`) wylogowanie, wygaśnięcie sesji i logo w belce prowadzą na `/login`, nie na `/`, a wejście na `/`
  albo inną stronę dla odwiedzających przekierowuje na `/login`. `scope` zostaje `"/"`, bo logowanie i panel muszą być
  w zasięgu aplikacji. W zwykłej przeglądarce strona frontowa działa bez zmian.
- Manifest i service worker **tylko w buildzie produkcyjnym** (w `npm run dev` psułyby odświeżanie zmian).
  Rejestracja po zdarzeniu `load`, gdy `import.meta.env.PROD`.
- **Sesja nie wygasa przy codziennym używaniu.** `GET /api/auth/me` wystawia nowe ciasteczko, gdy token ma ponad
  1 dzień. Telefon trzyma aplikację uśpioną w tle, więc front woła `refresh()` także na `visibilitychange` →
  `visible`, gdy od ostatniego udanego sprawdzenia minęły ≥ 4 h. Błąd sieci przy tym sprawdzeniu nie wylogowuje.
- „Zainstaluj aplikację” w „Moim koncie”, bez banerów: przycisk, gdy przeglądarka wysłała `beforeinstallprompt`
  (Android), na iPhonie instrukcja „Udostępnij → Do ekranu początkowego”, w zainstalowanej aplikacji „Korzystasz
  z zainstalowanej aplikacji”. Tryb aplikacji rozpoznaje jedna funkcja `isInstalledApp()`
  (`matchMedia('(display-mode: standalone)')` albo `navigator.standalone`).
- Caddy serwuje `sw.js`, `manifest.webmanifest` i `offline.html` z `Cache-Control: no-cache` (inaczej telefon trzyma
  stary service worker).

## Logowanie PIN-em

**PIN należy do konta, zaufanie należy do telefonu.** PIN działa tylko na zaufanym telefonie i tylko w zainstalowanej
aplikacji. Zastępuje logowanie hasłem, gdy sesji nie ma; nie jest blokadą ekranu przy żywej sesji.

- **PIN to dokładnie 6 cyfr** (`PIN_LENGTH` w `shared`, schemat `zod` `/^\d{6}$/`). Odrzucasz sześć tych samych cyfr
  i ciągi rosnące/malejące (`123456`, `654321`).
- Ustawienie, zmiana i usunięcie w „Moim koncie”, w każdej przeglądarce, także na komputerze. **Każda operacja
  wymaga obecnego hasła**; złe hasło liczy osobny limit na konto (10 na 15 minut, potem 429). PIN wpisany dwa razy,
  pole `inputMode="numeric"`. Zapis zeruje licznik i blokadę.
- Tabele: `user_pins` (`user_id` PK, `pin_hash` bcrypt, `failed_attempts`, `locked_at`, `updated_at`) i
  `trusted_devices` (`id`, `user_id`, `device_key_hash` unikalny, `label` z User-Agent, `created_at`,
  `last_used_at`). Klucze obce z `ON DELETE CASCADE`.
- **Telefon staje się zaufany** w zainstalowanej aplikacji (front wysyła `installedApp`) przy logowaniu hasłem
  **i przy `GET /api/auth/me`**. To drugie jest konieczne: na Androidzie aplikacja dzieli ciasteczka z Chrome
  i nigdy nie przechodzi przez logowanie. Klucz: 32 losowe bajty w ciasteczku `device_key` (httpOnly, `SameSite=Strict`,
  `secure` na produkcji, 90 dni), w bazie tylko SHA-256. Ciasteczko innego konta → tamten wiersz usuwasz (jeden telefon
  = jedno konto z PIN-em).
- Zaufanie wygasa 90 dni po ostatnim udanym użyciu.
- **Licznik prób jest na koncie, nie na telefonie.** Zwiększasz go jednym zapytaniem
  (`failed_attempts = LEAST(failed_attempts + 1, 5)`, `locked_at` w tym samym `UPDATE`). 5 błędów z rzędu → PIN
  zablokowany do ustawienia nowego (po zalogowaniu hasłem). Odpowiedź podaje liczbę pozostałych prób. Do tego
  `loginLimiter` na adres IP.
- Po poprawnym PIN-ie **ta sama funkcja co po haśle** (konto w archiwum, wymuszona zmiana hasła, ta sama odpowiedź).
- Trasy publiczne: `POST /api/auth/pin/login`, `GET /api/auth/pin/status` (tylko `{ pinLogin }`, bez imienia i e-maila),
  `POST /api/auth/pin/forget`. Wpisujesz je **dokładnie, nie prefiksem** `/api/auth/pin`, i nie czytają tokenu
  (telefon często ma nieważny token).
- Ekran klawiatury 6 cyfr pokazujesz tylko w zainstalowanej aplikacji, gdy sesji nie ma i `pinLogin = true`;
  pod nią „Zaloguj się hasłem” i „Zapomnij to urządzenie”. W zwykłej przeglądarce `pin/status` nie jest wołane.
- Po logowaniu hasłem w aplikacji, gdy konto nie ma PIN-u: jednorazowa podpowiedź „Ustaw PIN, żeby następnym razem
  wejść szybciej” („Przejdź do ustawień” / „Nie teraz”).
- Role z pełnymi uprawnieniami: w wywiadzie albo specu zapytaj, czy mogą mieć PIN. Gdy nie, trasy odpowiadają
  `server.pin.not_available`, a sekcja się nie pokazuje.
- „Telefony z dostępem” w „Moim koncie”: nazwa, dodany, ostatnio użyty, „Ten telefon”, „Usuń”. Tylko własne
  (warunek po `user_id` z sesji). Usunięcie telefonu i zakończenie sesji w jednej transakcji.

**Co odbiera dostęp:**

| Zdarzenie | Telefony | PIN | Sesje |
|---|---|---|---|
| zmiana lub reset hasła, archiwizacja, zmiana e-maila (loginu) | usuwane | zostaje | kończone |
| wylogowanie | zostają | zostaje | kończone |
| „Usuń” telefon | ten jeden | zostaje | wszystkie, także bieżąca (okno: „Telefon straci dostęp, a Ty zostaniesz wylogowany ze wszystkich urządzeń”) |
| „Zapomnij to urządzenie” | ten jeden | zostaje | — |

## Testy (przez trasy, w planie modułu)

1. **5 prób:** 5 błędnych PIN-ów → szósta próba z poprawnym PIN-em odrzucona; licznik wspólny dla dwóch telefonów
   jednego konta.
2. **6 cyfr:** 5 cyfr, 7 cyfr, litery, `000000` i `123456` odrzucone.
3. **PIN bez zaufanego telefonu nie działa:** poprawny PIN bez `device_key` albo z kluczem innego konta nie loguje.
4. **Zmiana hasła odbiera telefonom dostęp:** po zmianie hasła telefon z PIN-em nie wchodzi.
5. **Ustawienie PIN-u wymaga hasła:** bez hasła albo ze złym hasłem PIN się nie zapisuje.

## Sprawdzenie ręczne (po Publikacji, na telefonie użytkownika)

Android i iPhone: instalacja, start z ikony z żywą sesją, start z ikony i wylogowanie nie pokazują strony frontowej, telefon na liście „Telefony z dostępem” bez logowania
hasłem (Android), wylogowanie → klawiatura PIN-u, brak internetu → ekran offline, nowa wersja widoczna od razu
po wdrożeniu.
