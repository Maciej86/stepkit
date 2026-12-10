# Sprawdzanie w przeglądarce

Czytasz ten plik na etapie **testy** każdego modułu, po próbach nadużyć (`abuse.md`), zanim poprosisz użytkownika
o przeklikanie `TESTS.md`.

## Gdy masz narzędzia Playwright

(Narzędzia o nazwach `browser_navigate`, `browser_click`, `browser_snapshot` itp., zwykle z przedrostkiem
`mcp__…playwright…`.)

1. Upewnij się, że działają baza i aplikacja: `npm run db`, `npm run dev` (w tle). Adresy: aplikacja
   `http://localhost:5173` (albo `FRONTEND_PORT` z `.env`), makiety `http://localhost:5174`.
2. Uruchom `npm run e2e:accounts` (zakłada brakujące konta testowe). Logujesz się **tylko** na konta
   `e2e.*@claude.local` (`CONVENTIONS.md`, „Konta i dane w E2E”), hasłem `E2E_PASSWORD` odczytanym z `.env`. Nie
   logujesz się na prawdziwe konta użytkownika i nie prosisz o jego hasło. Dla **każdej roli** z `TESTS.md` (przy
   dostępie nadawanym: konta `full` i `none`, przy wielu firmach: także firma B) przejdź jej scenariusze krok po
   kroku: logowanie, kliknięcia, wypełnianie formularzy (także błędnymi danymi), sprawdzenie komunikatów.
   Gdy moduł zależy od nadanego dostępu, a aplikacja ma już ekran nadawania uprawnień: sprawdź na koncie
   `e2e.wariant@claude.local` co najmniej jeden wariant mieszany (ten moduł z jednym innym i ten inny bez tego
   modułu), nadając go przez ekran administratora, nie w bazie.
3. Po każdym ekranie modułu: `browser_snapshot` albo zrzut ekranu i `browser_console_messages`. Każdy błąd w konsoli
   to usterka do naprawy.
4. Porównaj z makietą tego modułu (`http://localhost:5174`): układ i teksty mają się zgadzać, chyba że `QUESTIONS.md`
   mówi inaczej.
   Gdy `COLOR_SCHEME_TOGGLE` w `shared/src/theme.ts` jest włączony: przełącz motyw przyciskiem w nagłówku i zrób zrzuty
   ekranów modułu także w ciemnym motywie. Nieczytelny tekst albo zlewające się kolory to usterka.
5. Usterka: napraw ją (najpierw test, który ją pokazuje), `npm run check`, i przejdź scenariusz od nowa.
6. Dopiero gdy wszystko przechodzi: `npm run test:e2e`, a potem prośba do użytkownika:
   „Sprawdziłem moduł w przeglądarce dla ról: … Teraz Ty: otwórz http://localhost:5173 i przejdź listę z
   docs/modules/<module>/TESTS.md. Napisz »działa« albo opisz, co jest nie tak.”

Dane testowe, które dodałeś w przeglądarce, opisz użytkownikowi (np. „dodałem klienta »Test Kowalski«”) albo usuń.

## Gdy ich nie ma albo przeglądarka się nie uruchamia

Playwright jest wymagany. Gdy narzędzia są, ale przeglądarka się nie uruchamia (np. `Chromium distribution 'chrome'
is not found` albo `Browser "chrome-for-testing" is not installed`, także nagle, gdy wcześniej działało), postępuj jak przy ich braku i napraw instalację według `install-windows.md` w skillu start (część 4,
„Sprawdzenie Playwright”). **Nie zastępuj klikania własnymi skryptami bez okna** (np. Playwright z projektu) i nie
pisz, że sprawdziłeś coś w przeglądarce, gdy przeglądarka się nie uruchomiła. To samo dotyczy zrzutów makiet
(`mockups.md`, `appearance.md`).

Gdy narzędzi nie ma, zatrzymaj etap testów i powiedz:

> „Żeby sprawdzić moduł w przeglądarce, potrzebuję dodatku Playwright. Wpisz w Claude Code:
> `/plugin install playwright@claude-plugins-official`, potem zamknij i otwórz Claude Code i wpisz `/stepkit:dalej`.”

Zapisz w `docs/STATUS.md` etap `testy (czeka na Playwright)`. Nie oznaczaj modułu jako zrobionego.
