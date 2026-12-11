# Wzory dokumentów

Czytasz ten plik, gdy tworzysz albo zmieniasz dokument w `docs/`. Dokumenty są po polsku, nazwy plików po angielsku.
Decyzje, których użytkownik nie podjął, oznaczaj **[decyzja AI]**.

## Pliki w `docs/` i ich zasady

| Plik | Co w nim jest | Kto pisze i kiedy | Kto czyta i kiedy | Zasady |
|---|---|---|---|---|
| `STATUS.md` | stan prac: kroki startu, moduły z etapem, następny krok, ostatnie decyzje | `/stepkit:start` (krok 8), `/stepkit:dalej` po każdym etapie | każda rozmowa jako pierwszy; strona „Postęp” w makietach | stały format (niżej), maks. ok. 60 linii |
| `FIXES.md` | poprawki ustalone i odłożone na po bieżącym module (błąd, zmiana, porządki) | zgłoszenie w trakcie modułu (`changes.md`), przegląd, użytkownik | każda rozmowa `/stepkit:dalej` i `/stepkit:zglos` na starcie | otwarte (`czeka`) robisz przed następnym modułem; zrobione zostają ze statusem `zrobione <data>` |
| `IDEAS.md` | pomysły „na kiedyś”, nieustalone | start (dodatki niewybrane), zgłoszenie „na końcu” | `/stepkit:zglos`; `/stepkit:dalej` dopiero, gdy wszystkie moduły są zrobione | nic tu nie jest decyzją; ustalona poprawka idzie do `FIXES.md`, nie tutaj |
| `OVERVIEW.md` | opis aplikacji z wywiadu | `/stepkit:start` (krok 5) | makieta i spec ogólny | zmienia się tylko przy zmianie ustaleń z wywiadu |
| `SPEC-GENERAL.md` | plan całej aplikacji: części, nawigacja, dane, moduły i kolejność, biblioteki | `/stepkit:start` (krok 7); moduły dopisują wyjątki i biblioteki | każda rozmowa `/stepkit:dalej` | archiwum starszych decyzji ze `STATUS.md` |
| `ROLES.md` | role: kto to, ekran startowy, menu, zakres danych, co może i czego nie w każdym module | `/stepkit:start` (krok 7); zamknięcie modułu; zmiana uprawnień ze zgłoszenia | makieta i spec nowego modułu | jedna sekcja na rolę z `ROLES`; tylko stan bieżący, bez historii; pilnuje `docs.test.ts` |
| `API.md` | trasy: publiczne, każdego modułu (kto, dane, odpowiedź, błędy), strony z dostępem | `/stepkit:start` (krok 7: publiczne i strony); zamknięcie modułu; zgłoszenie, które zmienia trasę | spec nowego modułu | tylko stan bieżący; pilnuje `docs.test.ts` |
| `COMPONENTS.md` | wspólne klocki z `common/` i funkcje pomocnicze: do czego, główne parametry, przykład | szablon; zamknięcie modułu; zgłoszenie, które zmienia klocek | makieta i spec nowego modułu; przegląd „Używam ponownie” w planie | pełne typy są w pliku klocka; pilnuje `docs.test.ts` |
| `DESIGN.md` | księga wyglądu: kolory, czcionki, wzorce ekranów | moduł Wygląd | makieta i implementacja każdego ekranu | zmiana wyglądu tylko tu, potem w kodzie |
| `CONVENTIONS.md`, `conventions/` | zasady kodu i wzorce dziedzin (kopia ze stepkit) | start i aktualizacja stepkit | spec, plan, implementacja, przegląd | projekt ich nie zmienia; wyjątki w `SPEC-GENERAL.md` |
| `modules/<module>/QUESTIONS.md` | pytania makiety i odpowiedzi | etapy makieta i pytania | spec modułu | jedno pytanie = propozycje a/b i odpowiedź |
| `modules/<module>/SPEC.md` (`SPEC-<n>.md`) | ustalenia modułu (części) | etap spec; zmiany ustaleń później | plan, implementacja, przegląd | zmiana ustaleń zawsze dopisana tutaj |
| `modules/<module>/PLAN.md` (`PLAN-<n>.md`) | kroki z testami | etap plan; odhaczanie w implementacji | implementacja | krok 0 szkielet testów, „Używam ponownie” i „Wydzielam”, odchylenia jako „Uwaga” |
| `modules/<module>/TESTS.md` (`TESTS-<n>.md`) | scenariusze do sprawdzenia w przeglądarce, próby nadużyć | etap plan i testy | test w przeglądarce, użytkownik | po polsku, z punktu widzenia osoby z danej roli |

## `docs/STATUS.md`

Czyta go każda rozmowa i strona „Postęp” w makietach. **Trzymaj się dokładnie tego formatu** (nagłówki, kolejność
kolumn, wartości statusów), bo strona „Postęp” go odczytuje. Maks. ok. 60 linii: starsze „Ostatnie decyzje” przenoś do
`SPEC-GENERAL.md`.

```markdown
# Stan projektu: Sklep z zamówieniami

**Wersja stepkit:** 1.1.5

**Następny krok:** Moduł Logowanie, implementacja: krok 3 z 7 (formularz logowania).

## Start aplikacji

- [x] 1. Sprawdzenie komputera
- [x] 2. Szkielet i repo
- [x] 3. Opis
- [x] 4. Wywiad
- [x] 5. Podsumowanie
- [x] 6. Makieta ogólna
- [x] 7. Spec ogólny
- [x] 8. Plik stanu

## Moduły

| # | Moduł | Folder | Status | Etap | Zależy od |
|---|---|---|---|---|---|
| 1 | Wygląd | appearance | zrobiony | zamknięcie | — |
| 2 | Logowanie | login | w toku | implementacja (krok 3/7) | appearance |
| 3 | Zamówienia | orders | czeka | makieta | login |
| 4 | E-mail | email | czeka | makieta | login |
| 5 | Klienci | customers | czeka | makieta | login, orders |
| 6 | Publikacja | deploy | czeka | makieta | appearance, login, orders, email, customers |

## Ostatnie decyzje

- 2026-11-12: Klient z zamówieniami trafia do archiwum zamiast usunięcia (moduł Klienci, pytanie 3).
```

- **Wersja stepkit:** wersja, z której powstał albo do której zaktualizowano projekt (`upgrades.md`). Zmienia ją tylko
  aktualizacja projektu.
- **Status:** `zrobiony`, `w toku`, `wstrzymany`, `czeka`. W toku najwyżej jeden moduł.
- **Etap:** `makieta`, `pytania`, `spec`, `plan`, `implementacja`, `testy`, `zamknięcie`; w nawiasie dopisek, gdzie
  wrócić, np. `implementacja (krok 3/7)`. Wstrzymany moduł: etap, w którym przerwano, np. `spec (wstrzymany 2026-11-12)`.
- **Zależy od:** foldery modułów po przecinku albo `—`.
- Po publikacji dopisz sekcję `## Wgraj nową wersję` z procedurą z `deploy-ovh.md`.

## `docs/OVERVIEW.md`

Wzór w `../../start/references/interview.md` (krok 5).

## `docs/SPEC-GENERAL.md`

```markdown
# Spec ogólny: <nazwa>

**Data:** … · **Status:** zaakceptowany przez użytkownika …

## 1. Cel
Co aplikacja robi i po czym poznamy, że działa (2–4 zdania).

## 2. Słownik
| Pojęcie | Znaczenie |

## 3. Części aplikacji
Strona / konto / panel: które są i po co.

## 4. Role i uprawnienia
W `docs/ROLES.md`.

## 5. Nawigacja
Pozycje każdej części (nazwa, folder, kto widzi).

### Dostęp do stron i API
W `docs/API.md` (sekcje „Publiczne” i „Strony”, potem trasy modułów).

## 6. Dane
### Tabele (zarys)
| Tabela | Najważniejsze kolumny |
### Relacje
| Rodzic | Dziecko (kolumna) | Przy usunięciu rodzica | Dlaczego |
### Archiwum
Co trafia do archiwum, kto przywraca, czy można usunąć na stałe.
### Historia zmian
Włączona: tak/nie. Zakres. Kto widzi.

## 7. Moduły i kolejność
| # | Moduł | Folder | Zależy od | Wzorce | Dlaczego w tej kolejności |
|---|---|---|---|---|---|
| 2 | Logowanie | login | appearance | login | … |
| 9 | Magazyn | warehouse | login, products | documents, warehouse | … |
Kolumna „Wzorce”: pliki z `code-conventions.md` („Wzorce dziedzin”), które moduł czyta na każdym etapie.

## 8. Zasady wspólne
Wzorce opcjonalne (wiele firm, dostęp nadawany), dodatki wybrane dla wszystkich ekranów (np. filtry na listach,
wersja na telefon), wyjątki od `code-conventions.md` i od wzorców startowych w `DESIGN.md` (np. „bez dymków po
akcjach”).

### Biblioteki
Biblioteki spoza szablonu, które weszły do projektu (`code-conventions.md`, „Biblioteki”).
| Biblioteka | Do czego | Moduł | Zgoda |
|---|---|---|---|
| `@mantine/schedule` | kalendarz zespołu | absences | lista zatwierdzona |

## 9. Ostatnie decyzje (archiwum)
```

## `docs/ROLES.md`, `docs/API.md`, `docs/COMPONENTS.md`

Spis tego, co już jest w aplikacji, dla następnych modułów. Szablon ma te pliki z wypełnionym początkiem.

- **Tworzy** `/stepkit:start` (krok 7): `ROLES.md` z wywiadu (sekcje ról bez wierszy modułów), w `API.md` sekcje
  „Publiczne” (trasy z „Dostępu” w `OVERVIEW.md` i z szablonu) i „Strony” (strony każdej części i kto ma do nich
  dostęp). `COMPONENTS.md` zostaje z szablonu.
- **Uzupełnia zamknięcie modułu** (i zgłoszenie, które zmienia klocek, trasę albo uprawnienia, przed zapisem): nowe
  i zmienione klocki z `common/` (także wydzielone z innych modułów), sekcja modułu w `API.md` (tabela „API” z jego
  `SPEC.md`, poprawiona do stanu z kodu), wiersz modułu w każdej roli, która ma do niego dostęp, w `ROLES.md` (brak wiersza = brak
  dostępu), nowe strony w „Strony”. Potem `npm run check`.
- **Czyta** nowy moduł przed makietą (`ROLES.md`, `COMPONENTS.md`) i przed specem (wszystkie trzy). Plan zaczyna
  przegląd „Używam ponownie” od `COMPONENTS.md`, potem sprawdza kod. W innych rozmowach czytasz je tylko w razie
  potrzeby.
- **Tylko stan bieżący:** bez dat, „od wersji…”, „dawniej…”. Historia jest w git i w `SPEC.md` modułów.
- `docs.test.ts` porównuje je z kodem, gdy żaden moduł nie jest `w toku` ani `wstrzymany` (czyli przy zamknięciu
  i między modułami): każdy plik z `frontend/src/common/` ma wiersz w `COMPONENTS.md`; każda trasa modułu
  podpiętego przez `mountModule` ma wiersz w `API.md` i odwrotnie (poza sekcją „Publiczne”); każda rola z `ROLES` ma
  sekcję z ekranem startowym z `ROLE_HOME`.

```markdown
# Role

## Kierownik (`manager`)

**Kto to:** prowadzi zespół w jednym oddziale.
**Ekran startowy:** `/admin` · **Menu:** Pulpit, Zamówienia, Zespół
**Zakres danych:** tylko swojego zespołu (`team_id` z konta), nigdy innych oddziałów.

| Moduł | Może | Nie może |
|---|---|---|
| Zamówienia | przeglądać i zatwierdzać zamówienia zespołu | usuwać; zatwierdzać własnych |
| Zespół | zmieniać grafik | dodawać i archiwizować osób (to administrator) |
```

„Zakres danych”: wszystkie, własne, zespołu, firmy albo inaczej, słowami. Z niego biorą się testy 404 dla cudzych
rekordów i próby nadużyć.

```markdown
# API

## Publiczne
| Metoda | Adres | Dane | Odpowiedź | Dlaczego publiczna |
|---|---|---|---|---|
| POST | `/api/auth/login` | `loginSchema` | `{ user }` | logowanie; limit prób |

## Zamówienia (`orders`)
| Metoda | Adres | Kto | Dane (schemat z `shared`) | Odpowiedź | Błędy |
|---|---|---|---|---|---|
| GET | `/api/orders` | admin, sales | `listQuerySchema` | `{ items, total, page, pageSize }` | 400 zła kolumna |
| GET | `/api/orders/:id` | admin, sales (własne) | — | `Order` | 404 brak albo cudze |
| DELETE | `/api/orders/:id` | admin | — | 204 | 404, 409 ma faktury |

## Strony
| Adres | Kto | Uwagi |
|---|---|---|
| `/`, `/cennik` | każdy | strona dla odwiedzających |
| `/admin/orders` | admin, sales | |
```

Metoda i adres dokładnie jak w kodzie (`/api/<klucz z mountModule><ścieżka trasy>`, np. `:id`), bo test porównuje je
znak po znaku.

```markdown
# Wspólne klocki

| Klocek | Plik | Do czego | Główne parametry | Przykład |
|---|---|---|---|---|
| `SideDrawer` | `common/SideDrawer.tsx` | szuflada z prawej na podgląd rekordu | `opened`, `onClose`, `title`, `children` | `<SideDrawer opened={!!id} onClose={close} title={t('orders.preview')}>…` |

## Pomocnicze
| Funkcja | Plik | Do czego | Przykład |
```

Tylko główne parametry (pełne typy są w pliku), jeden przykład użycia. Hooki i funkcje z `core/`, `shared/src/`
i backendu (`db/`, `middleware/`) wpisujesz w „Pomocnicze”, gdy przydadzą się innym modułom.

## `docs/modules/<module>/QUESTIONS.md`

```markdown
# Pytania: <moduł>

## 1. <pytanie>
- a) …
- b) … **(polecam: <dlaczego>)**

**Odpowiedź (<data>):** b
```

## `docs/modules/<module>/SPEC.md`

```markdown
# Spec: <moduł>

**Data:** … · **Status:** zaakceptowany …
**Podstawa:** `QUESTIONS.md`, `SPEC-GENERAL.md`

## Cel
## Ekrany
Każdy ekran: co widać, kto widzi (rola), akcje, pusta lista, błędy.
### Pola formularzy
Z pytania „Zasady pól” w makiecie; z tej tabeli powstaje schemat zod i testy wartości granicznych.
| Formularz | Pole | Wymagane | Min–maks | Format (przykład) | Pole z `fields.ts` |
|---|---|---|---|---|---|
| Klient | Nazwa | tak | 1–150 znaków | — | `text(150)` |
| Klient | Kod pocztowy | tak | — | 00-000 (64-300) | `postalCode` |
| Klient | NIP | nie | — | 10 cyfr z sumą kontrolną | `optionalField(nip)` |
## Dane
Nowe tabele i kolumny (migracje), relacje z regułą przy usunięciu, archiwum, wpisy historii zmian.
## API
| Metoda i adres | Kto | Dane wejściowe (schemat) | Odpowiedź | Błędy |
Wartości liczone przez serwer (nie brane z żądania): …
## Powiązania
| Z modułem | Co ten moduł pokazuje stamtąd / co tamten pokazuje stąd | Funkcja | Pola widoczne dla roli |
|---|---|---|---|
| absences | zadanie przypisane osobie na urlopie ma znacznik „nieobecny 12–16.11” | `getAbsences(userIds, from, to)` | tylko daty, bez rodzaju i powodu |
| dashboard | boks „Moje zadania na dziś” | `countTodayTasks(userId)` | liczba |
## Teksty
Plik `shared/locales/pl/<module>.json`: najważniejsze klucze.
## Części (tylko duży moduł, `SKILL.md` „Duży moduł dzielisz na części”)
| # | Część | Zakres | Dlaczego osobno |
|---|---|---|---|
| 1 | Przyjęcie i wydanie | dokument przyjęcia, dokument wydania, zmiana stanu | bez tego moduł nie działa; sama część 1 jest już używalna |
| 2 | Inwentaryzacja i wydruk | spis z natury, różnice, wydruk dokumentu | rzadsze czynności, mogą dojść później |
Każda część: `SPEC-<n>.md`, `PLAN-<n>.md`, `TESTS-<n>.md` (wzory jak niżej). Ten plik zostaje specem ogólnym modułu.
## Poza zakresem
```

## `docs/modules/<module>/PLAN.md`

Kroki małe, każdy kończy się czymś do sprawdzenia. Odhaczaj `- [x]` po `npm run check`. **Krok 0 to zawsze szkielet
testów z wymagań:** pliki testów modułu z `it.todo('…')` po jednym na każde wymaganie ze specu: każda trasa z tabeli
API (sukces, złe dane → 400, cudze dane → 404, reguły z „Zasad serwera”), każde pole z „Pól formularzy” (wartości
graniczne), każda reguła z plików z kolumny „Wzorce” (np. limit logowań → 429), każdy scenariusz z `TESTS.md`
(w `e2e/<module>.spec.ts`). Kolejne kroki zamieniają `it.todo` na prawdziwe testy. Ochronę tras (401, 403) sprawdza
sam `routeProtection.test.ts`; w module zostaje po jednym teście 401 i 403 w pliku tras. Przy zamknięciu modułu
test zasad nie przepuści żadnego `it.todo` w jego folderach.

**Kod w folderze zrobionego modułu.** Gdy nowy moduł dopisuje funkcje do modułu `zrobionego` (np. Faktury do
`clients.service.ts`), szkielet ich testów nie może leżeć w folderze tamtego modułu, bo test zasad nie przepuszcza
`it.todo` w zrobionym module. Kładziesz go w `__tests__` nowego modułu, w pliku z dopiskiem `.todo`, np.
`backend/src/modules/invoices/__tests__/clients.todo.test.ts`. W pierwszej linii pliku zapisujesz miejsce docelowe:
`// Docelowo: backend/src/modules/clients/__tests__/billing.service.test.ts`. Krok, który pisze te funkcje, pisze
prawdziwe testy od razu w pliku docelowym i usuwa z pliku `.todo` załatwione `it.todo`; pusty plik `.todo` usuwasz.
Plik `.todo` leży w folderze nowego modułu, więc przy jego zamknięciu test zasad złapie każdy zapomniany szkielet.
Konfliktu nie omijasz przez `rule-ok`, pominięcie szkieletu ani chwilową zmianę statusu modułu.

**Przed krokami: przegląd istniejących rozwiązań.** Przejrzyj zrobione moduły (`frontend/src/modules/`
razem z ich `components/`, `backend/src/modules/`, `common/`, `core/`, `shared/src/`, makiety w `mockups/src/modules/`) pod kątem tego, czego nowy moduł potrzebuje (lista
z filtrami, okno potwierdzenia, pusty stan, stronicowanie, obsługa powtórzonej nazwy…), szukając po tym, co kod robi,
nie po nazwie („Wspólne zamiast kopii” w `code-conventions.md`). Wynik w sekcjach „Używam ponownie” i „Wydzielam”.
Wydzielenie to pierwszy krok po szkielecie testów: przeniesienie z parametrami, test, podmiana we wszystkich
modułach, które mają kopię (nie odkładasz jej na później i nie pytasz o nią użytkownika), `npm run check`.

Nazwy klocków we wzorze to przykład z wymyślonego projektu. W „Używam ponownie” wpisujesz tylko to, co naprawdę jest
w Twoim projekcie (szablon ma w `common/` m.in. `InfoCard`, `DateText`, `DateField`, `ButtonIcon`, `PageSection`).

```markdown
# Plan: <moduł>

**Używam ponownie:** `InfoCard`, `DateText` (common, z szablonu), `useListParams` (core, wydzielony w module Klienci) | brak
**Wydzielam:** okno „Ukryj” z Kategorii produktów → `common/ConfirmModal` (parametry: tytuł, przycisk, `danger`) | brak

- [ ] 0. Szkielet testów: `it.todo` dla każdego wymagania ze specu (lista w krokach niżej); testy funkcji dopisywanych
  do zrobionych modułów w `orders/__tests__/*.todo.test.ts` (miejsce docelowe w pierwszej linii) → `npm run check`
- [ ] 1. Wydzielenie `ConfirmModal` do `common/` i `mockups/src/common/` + test, podmiana we wszystkich kopiach
  (Kategorie produktów, …) → `npm run check`
- [ ] 2. Migracja `003_orders.sql` + test: … → `npm run migrate`, `npm run check`
- [ ] 3. Schemat `shared/src/schemas/orders.ts` + testy
- [ ] 4. Trasa `GET /api/orders` + testy (dane, 401, 403)
- [ ] 5. Podgląd zamówienia z prawej. Porównane z: `ClientDrawer` (clients) → wspólna rama `common/SideDrawer`
  w obu miejscach, treść w `children`, `ClientDrawer` podmieniony → `npm run check`
- [ ] …
- [ ] N. Test e2e `e2e/orders.spec.ts` ze scenariuszy `TESTS.md`
```

## `docs/modules/<module>/TESTS.md`

Scenariusze „kliknij i sprawdź” dla użytkownika, po jednym bloku na rolę. Z nich powstaje `e2e/<module>.spec.ts`.

```markdown
# Testy: <moduł>

Przed testem: `npm run db`, `npm run dev`, otwórz http://localhost:5173.

## Jako administrator
1. Zaloguj się jako … → widzisz …
2. Kliknij „Dodaj zamówienie”, zostaw puste pole „Klient”, kliknij „Zapisz” → pod polem napis „To pole jest wymagane.”
3. …

## Jako użytkownik
1. …

## Próby nadużyć
(uzupełniane na etapie testy według `abuse.md`)
- Pracownik otwiera cudzy wniosek przez adres → 404: przeszła
- Dwa zatwierdzenia naraz → jeden numer: naprawiona (blokada licznika)
```
