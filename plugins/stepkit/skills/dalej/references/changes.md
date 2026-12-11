# Zgłoszenie: pomysł, zmiana albo błąd

Czytasz ten plik, gdy użytkownik zgłasza coś nowego: wpisał `/stepkit:zglos` albo w trakcie `/stepkit:dalej` mówi
„mam pomysł”, „a może dodać”, „zmień”, „to nie działa”.

## 1. Rozpoznaj rodzaj

Przeczytaj `docs/STATUS.md` (lista modułów), `docs/SPEC-GENERAL.md`, `docs/FIXES.md` i `docs/IDEAS.md`. Kod czytasz dopiero przy
błędzie albo zmianie, tylko z modułu, którego dotyczy. Potem nazwij rodzaj jednym zdaniem, np. „To zmiana w gotowym
module Pracownicy.”:

| Rodzaj | Po czym poznać |
|---|---|
| **Błąd** | coś, co miało działać, nie działa albo działa inaczej niż w specu |
| **Drobna zmiana** | jeden zrobiony moduł, bez nowego ekranu, roli, tabeli i trasy API (nowa kolumna w tabeli jest w porządku) |
| **Większa zmiana** | zrobiony moduł dostaje nowy ekran, rolę, tabelę albo trasę |
| **Nowy moduł** | czegoś takiego nie ma w liście modułów ani w `SPEC-GENERAL.md` |
| **Zmiana bieżącego** | dotyczy modułu `w toku` |
| **Już jest** | jest w liście modułów, w `FIXES.md` albo w `IDEAS.md`: powiedz gdzie i kiedy przyjdzie jego kolej |

Nie wiesz, który to rodzaj → zapytaj jednym pytaniem z propozycjami a/b.

## 2. Doprecyzuj (najwyżej 3 pytania naraz, z propozycjami a/b i *(polecam)*)

- **Najpierw zasady stepkit.** Gdy zgłoszenie pasuje do dodatku z katalogu „Dodatki”
  (`../../start/references/interview.md`) albo do pliku z `domains/` (spis „Wzorce dziedzin” w `code-conventions.md`),
  przeczytaj ten plik przed pytaniami. Nie pytaj o to, co plik już ustala (np. długość PIN-u, czas zaufania telefonu,
  praca offline), i nie proponuj wariantów sprzecznych z nim; pytasz tylko o to, co zostawia do decyzji. Po decyzji:
  dodatek do „Dodatki” w `docs/OVERVIEW.md`, plik do kolumny „Wzorce” modułów, których dotyczy, w `SPEC-GENERAL.md`.
- **Błąd:** na którym ekranie (adres albo nazwa z menu), co zrobiłeś, co się stało, czego się spodziewałeś. Poproś
  o zrzut ekranu. Na koniec: jak często się zdarza (zawsze / czasem).
- **Drobna zmiana:** który ekran i co dokładnie; gdzie ma być nowa rzecz; kto ją widzi (role). Gdy są dwa sensowne
  warianty, daj a/b.
- **Większa zmiana i nowy moduł:** kto z tego korzysta (role), co jest najważniejsze (jedno zdanie), czy pilne
  (przed resztą listy czy na koniec). Szczegóły i tak ustalisz przy makiecie, więc tu nie robisz pełnego wywiadu.
- **Zmiana bieżącego:** co zmienia się w ustaleniach i czy ma wejść teraz, czy po zamknięciu modułu.

## 3. Co robisz

- **Błąd:** naprawiasz zawsze, także w trakcie innego modułu (potem wracasz do niego). Kolejno jak „Drobna zmiana”,
  od punktu 2, bez czekania na „tak”. Gdy naprawa musi poczekać (np. potrzebuje modułu, który jest `w toku`), wiersz
  w `docs/FIXES.md` z rodzajem `błąd` i powiedz użytkownikowi, kiedy go naprawisz. Użytkownik mówi „na później”,
  „zapisz” albo „po module” → wiersz w `docs/FIXES.md` (data, `błąd`, co jednym zdaniem, moduł, `czeka`) zamiast
  naprawy; potwierdź: „Zapisałem w `docs/FIXES.md`. Naprawię to zaraz po zamknięciu <moduł>.”
- **Drobna zmiana:**
  1. Jednym zdaniem: co zmienisz i gdzie to będzie widać. Poczekaj na „tak”.
  2. Test, który nie przechodzi; kod (makieta i aplikacja, gdy zmienia się ekran; migracja, gdy baza); `npm run check`.
  3. Użytkownik sprawdza w przeglądarce; zmianę ustaleń dopisz do `SPEC.md` tego modułu. Gdy zmiana dotyczy klocka
     z `common/`, trasy albo uprawnień zrobionego modułu, popraw też `docs/COMPONENTS.md`, `docs/API.md` albo
     `docs/ROLES.md` (`document-templates.md`) i `npm run check`.
  4. Zapis „Poprawka: <co>” i `git push`. Zmiana działania → najpierw propozycja przeglądu („Ponowny przegląd kodu”
     niżej). Po publikacji przypomnij o „wgraj nową wersję”.

  Gdy jakiś moduł jest `w toku`, dopisz ją w `docs/FIXES.md` (data, rodzaj, co jednym zdaniem, moduł, `czeka`) i zrób
  zaraz po jego zamknięciu, chyba że użytkownik chce teraz. Nigdy do `IDEAS.md`: tam są tylko pomysły „na kiedyś”,
  których nikt nie ustalił. Potwierdź: „Zapisałem w `docs/FIXES.md`. Zrobię to zaraz po zamknięciu <moduł>.”
  Porządki („wydziel wspólne”, według „Wspólne zamiast kopii” w `code-conventions.md`) obejmują cały projekt: front,
  backend, `shared` i makiety, także gdy zgłoszenie wymienia tylko część.
- **Większa zmiana i nowy moduł:** zapytaj „Budujemy to zaraz po bieżącym module czy na końcu?”.
  - **Na końcu** (pomysł na później): wiersz w `docs/IDEAS.md` (data, pomysł jednym zdaniem, `pomysł`, w „Uwagi”
    odpowiedzi z kroku 2; brak pliku → utwórz go z tabelą `| Data | Pomysł | Status | Uwagi |`). Nie zmieniasz listy
    modułów, planu ani speca. Potwierdź: „Zapisałem w `docs/IDEAS.md`. Zajmiemy się tym po zbudowaniu tego, co
    ustaliliśmy.”
  - **Wcześniej** (pomysł na teraz): bieżącego modułu nie przerywasz. Zaproponuj nowy moduł zaraz za bieżącym (albo
    w miejscu, które wskazał, ale nie przed modułami, od których zależy), pokaż nową kolejność całej listy modułów
    i zapytaj: „Czy tak ustawić?”. Dopiero po „tak”: wiersz w tabeli modułów w `STATUS.md` (nazwa po polsku, folder po
    angielsku, `czeka`, etap `makieta`, „Zależy od”), przenumerowanie, w `IDEAS.md` status `zaplanowany`, wpis
    w „Ostatnie decyzje”. Większa zmiana zrobionego modułu to nowy moduł o nazwie „<moduł>: <co>”, np. „Pracownicy:
    historia umów”.
- **Zmiana bieżącego:** to zmiana ustaleń. Powiedz, co zmieni się w planie, i po „tak” zapisz w `SPEC.md` i `PLAN.md`
  modułu.

## Ponowny przegląd kodu

**Zmiana działania** to poprawka, która zmienia choć jedną z tych rzeczy:
- obliczenia, kwoty, płatności, rabaty, podatki, daty i terminy;
- warunki i statusy (kiedy coś wolno, w jakiej kolejności, co się dzieje po czym);
- uprawnienia, role, logowanie, sesje, dane innych firm;
- trasy API, walidację w `shared/`, migracje bazy, zadania w tle, wysyłkę e-maili;
- wspólny klocek z `common/` używany przez więcej niż jeden moduł.

**Zmiana wyglądu** to kolory, teksty, tłumaczenia, ikony, odstępy, układ i kolejność pól albo kolumn. Taka zmiana nie
wymaga przeglądu.

**Kiedy proponujesz.** Nie po każdej poprawce, tylko w naturalnym miejscu, gdy od ostatniego przeglądu weszła choć
jedna zmiana działania:
1. w module `w toku`: po poprawkach użytkownika z `TESTS.md`, zanim poprosisz go o ponowne przejście `TESTS.md`;
2. po ostatniej poprawce z `FIXES.md`, zanim zaczniesz następny moduł (`SKILL.md` §2);
3. w `/stepkit:zglos`: po „działa” od użytkownika, przed „wgraj nową wersję”.

Jedno zdanie z powodem: „Zmieniliśmy <co, np. sposób liczenia rat>. Polecam jeszcze raz przejrzeć kod tych zmian,
zanim pójdą dalej (kilka minut). Zrobić teraz?”. Przy pieniądzach, uprawnieniach i danych innych firm dopisz
*(polecam)*. Przy pozostałych zmianach działania tylko proponujesz. Odmowa → nie pytasz ponownie o te same zmiany.

**Zakres.** Tylko zmiany od ostatniego przeglądu: `git diff <commit „Przegląd kodu: <moduł>”>..HEAD`. Gdy takiego
commitu nie ma, od przeglądu po implementacji. Recenzent jak w `final-review.md`: świeży, bez wniosków z tej
rozmowy, z listą kontrolną z `code-conventions.md` i plików z kolumny „Wzorce” modułu. Dostaje też `SPEC.md`, bo przy
zmianie logiki ma sprawdzić, czy spec został dopisany. Poprawki z testem, `npm run check`, zapis „Przegląd kodu:
<moduł>”.

## 4. Zakończenie

- Zapisane na później albo w kolejce: „Zapisałem. Wracamy do pracy: wpisz `/clear`, a potem `/stepkit:dalej`.”
  (w trakcie `/stepkit:dalej` po prostu wracasz do bieżącego modułu).
- Naprawione albo zmienione: „Gotowe, sprawdź <gdzie>. Napisz »działa« albo opisz, co jest nie tak.”
- Nigdy nie zaczynasz budowy nowego modułu w rozmowie `/stepkit:zglos`: zacznie się sam w `/stepkit:dalej`, gdy
  przyjdzie jego kolej. Poprawki zrobione w `/stepkit:dalej` przed modułem nie kończą rozmowy (`SKILL.md` §2).
