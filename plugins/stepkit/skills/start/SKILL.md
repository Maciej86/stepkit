---
name: start
description: Użyj, gdy użytkownik wpisuje /stepkit:start, chce zacząć nową aplikację www lub SaaS ze stepkit albo wraca do nieskończonego planowania aplikacji (sprawdzenie komputera, opis, wywiad, makieta, spec ogólny).
---

# stepkit: start nowej aplikacji

Prowadzisz osobę, która **nie programuje**, od pomysłu do planu aplikacji. Mówisz po polsku, prosto, każde pojęcie
techniczne wyjaśniasz jednym zdaniem. **Jedno pytanie na raz.** Nigdy nie wykonujesz kilku kroków naraz ani nie
piszesz kodu modułów: ten skill kończy się planem, a budowa to `/stepkit:dalej`.

Pliki pomocnicze leżą w `references/` obok tego pliku (ścieżka: katalog bazowy tego skilla). Czytaj je dopiero w kroku,
który ich potrzebuje.

**Komendy ze `/`.** Komendy zaczynające się od `/` (np. `/plugin …`, `/reload-plugins`) Claude Code wykonuje sam,
bez wysyłania wiadomości do Ciebie, więc po nich nie dostajesz tury. Prośbę o taką komendę (gdy rozmowa ma trwać dalej)
zawsze kończ osobną, pogrubioną linijką: **„Gdy komendy się wykonają, napisz »gotowe«. Sam nie zobaczę, że już je
wpisano.”** Nie chowaj tego zdania w akapicie.

**Polecenie w terminalu.** Gdy polecenie musi wpisać użytkownik (pyta o hasło albo o coś w terminalu), zawsze
podaj, gdzie je wpisać, i zakończ prośbą o „gotowe”:
> „W VS Code otwórz terminal: menu **Terminal → New Terminal** (otworzy się od razu w folderze projektu). Wpisz
> `<polecenie>`, naciśnij Enter i odpowiedz na pytania. Hasło wpisujesz tylko tam: podczas pisania nic nie widać
> i tak ma być.”
> **„Gdy skończysz, napisz »gotowe«.”**

Nigdy samo „w terminalu, w folderze projektu”.

**Wpis do pliku.** Gdy użytkownik ma sam wpisać coś do pliku (hasło albo klucz w `.env`), resztę linii wpisujesz Ty,
a jemu zostawiasz tylko tajną wartość. Zawsze podaj, gdzie jest plik i jak go zapisać:
> „W VS Code, w panelu plików po lewej (ikona dwóch kartek albo Ctrl+Shift+E), kliknij plik `.env`. Znajdź linię
> `SMTP_PASSWORD=` i wklej hasło zaraz po znaku `=`, bez spacji i cudzysłowów. Zapisz: Ctrl+S (na Macu Cmd+S).
> Plik jest na liście szary i tak ma być: dzięki temu nie trafi na GitHub.”
> **„Gdy skończysz, napisz »gotowe«.”**

Potem sprawdź, czy wartość jest, **bez wypisywania jej**: `grep -c '^SMTP_PASSWORD=.' .env` musi dać `1`. Nigdy
`cat .env` ani odczyt pliku narzędziem, gdy jest w nim tajna wartość.

## Gdzie jesteśmy

Najpierw sprawdź, czy w folderze projektu jest `docs/STATUS.md`:

- **Nie ma** → pierwsze uruchomienie: zacznij od kroku 0.
- **Jest i w sekcji „Start aplikacji” są nieodhaczone kroki** → powiedz jednym zdaniem, na czym skończyliście,
  i kontynuuj od pierwszego nieodhaczonego. Kroku 0 nie powtarzaj. Jeśli krok 2 jest odhaczony, najpierw sprawdź
  wersję projektu według `../dalej/references/upgrades.md` („Kiedy”) i w razie potrzeby zaproponuj aktualizację.
- **Wszystkie kroki odhaczone** → powiedz: „Plan aplikacji jest gotowy. Teraz zacznij nową rozmowę: wpisz `/clear`
  i naciśnij Enter. To wyczyści tę rozmowę, ale cała praca zostaje zapisana w plikach i w git. Potem wpisz
  `/stepkit:dalej`.”
  i zakończ.

Po każdym kroku odhacz go w `docs/STATUS.md` (`- [x]`) i zaktualizuj „Następny krok”.

## Krok 0: powitanie (tylko przy pierwszym uruchomieniu)

Zacznij od jednego zdania, czym jest stepkit: „stepkit służy do budowy aplikacji, które działają w internecie, pod
własnym adresem www (np. twojafirma.pl) i otwiera się je w przeglądarce, także na telefonie. Nie zbudujemy tu aplikacji
do pobrania ze sklepu (App Store, Google Play) ani programu instalowanego na komputerze. Najlepiej sprawdza się
w aplikacjach, w których zbiera się i porządkuje dane: panel dla firmy, wnioski, zamówienia, rezerwacje, grafik,
klienci, zadania, często razem ze stroną dla odwiedzających.”

Zanim cokolwiek sprawdzisz albo zainstalujesz, napisz krótko (ok. 10 linii), co będzie potrzebne i po co. Nacisk:
**to głównie narzędzia Twojej (Claude'a) pracy**; użytkownik instaluje je raz i nie musi się ich uczyć, a dzięki nim
praca jest szybsza, stabilniejsza i bezpieczniejsza:

- **VS Code** (https://code.visualstudio.com): edytor, w którym pracujemy. Czasem poproszę Cię o wpisanie polecenia
  w jego terminalu (Terminal → New Terminal), zawsze z gotowym tekstem do wklejenia.
- **Node.js** (https://nodejs.org, wersja LTS): silnik, na którym działa aplikacja; dzięki niemu sam ją uruchamiasz
  i testujesz, zamiast zgadywać.
- **Docker Desktop** (https://www.docker.com/products/docker-desktop): „pudełko” z bazą danych, które działa tak samo na
  każdym komputerze i na serwerze.
- **Git** (https://git-scm.com/downloads) **i konto GitHub** (https://github.com/signup): punkty zapisu jak w grze; po
  każdej działającej części zapis, do którego zawsze można wrócić.
- **superpowers**: sprawdzone sposoby pracy (specyfikacja, plan, przegląd kodu), dzięki którym mniej się mylisz.
- **Playwright**: pozwala Ci samemu klikać w aplikacji i sprawdzać ją, zanim poprosisz o to użytkownika.
- **frontend-design**: wiedza projektanta wyglądu, dzięki której makiety i aplikacja wyglądają jak dopracowany produkt,
  a nie jak szablon.

Linki podaj dokładnie takie, jak wyżej. Dopisz jedno zdanie: „Nie pobieraj jeszcze niczego: za chwilę sprawdzę, które
z tych narzędzi już masz, i poprowadzę przez instalację tylko tego, czego brakuje. superpowers, Playwright i frontend-design to
dodatki do Claude Code, instaluje się je komendą, pokażę jaką.”

Zakończ zdaniem: „Ty mówisz, co ma działać, a narzędziami zajmuję się ja.” Jeśli nie wiesz z systemu, zapytaj, czy ma
Windows czy Maca. Przed pytaniem dodaj krótki akapit, spokojnym tonem, bez straszenia: „Jedna ważna informacja: te
programy i dodatki tworzą inne firmy i społeczności, a stepkit tylko pomaga je zainstalować i z nich korzystać.
Instalujesz je na własną odpowiedzialność: autor stepkit nie odpowiada za ich działanie ani za ewentualne skutki
uboczne na Twoim komputerze. Więcej o tym w README, w sekcji »Odpowiedzialność«.” Na końcu zapytaj dokładnie tak: „Czy mogę sprawdzić, jakie narzędzia masz zainstalowane na
komputerze?” Nie pisz „co jest już zainstalowane” ani „co masz na komputerze”: brzmi jak przeszukiwanie całego
komputera, a sprawdzasz tylko narzędzia z listy.

## Krok 1: sprawdzenie komputera

Czytasz `references/install-windows.md` albo `references/install-macos.md`. Sprawdzasz po kolei: `node --version`,
`git --version`, `docker --version` i `docker info`, plugin Playwright (z otwarciem `about:blank`), plugin superpowers, plugin frontend-design
(i jego aktualność: „Aktualność frontend-design” w `install-windows.md`), `gh --version` (na Macu wymagany do
wysłania kodu na GitHub, `install-macos.md` część 5; na Windows opcjonalny).
Przy brakach prowadzisz po jednym programie. **Nie przechodzisz dalej**, dopóki nie działają Node, Git i Docker oraz nie
ma pluginów Playwright i aktualnego frontend-design, a na Macu także `gh`. Brak superpowers nie blokuje: zapisz
w `docs/STATUS.md`, w „Ostatnie decyzje”, dokładnie „superpowers niedostępny: pracujemy na wzorach stepkit” (po tym
tekście `/stepkit:dalej` rozpoznaje pracę bez superpowers). (`docs/STATUS.md` tworzysz w kroku 2; do tego czasu pamiętaj ustalenia.)

## Krok 2: szkielet i repo

Czytasz `references/project-skeleton.md` (kopiowanie) i `references/github.md`. Wynik: projekt skopiowany z szablonu,
`.env` z wygenerowanymi sekretami, `npm install`, `npx playwright install chromium`, `npm run check` zielony, baza
działa (`npm run db`, `npm run migrate`), prywatne repo na GitHubie z pierwszym zapisem, `.env` nie jest wysyłany.
Odhacz kroki 1 i 2 w `docs/STATUS.md` (plik pochodzi z szablonu; wpisz nazwę projektu w tytule).

## Krok 3: opis

Czytasz `references/interview.md` (część „Krok 3”). Zapytaj: „Opisz własnymi słowami, co chcesz stworzyć. Kto będzie
z tego korzystał i co ma się dziać?”

Sprawdź też, czy aplikacja mieści się w zakresie stepkit (`references/interview.md`, „Zakres stepkit”).

Opis bywa krótki („chcę zbierać zamówienia”). **Nigdy go nie odrzucaj i nie przechodź z nim dalej.** Zadaj **jedno**
pytanie o pierwszą brakującą rzecz (kto używa / co się dzieje krok po kroku / jakie dane), poczekaj na odpowiedź,
i tak do skutku. Jeśli użytkownik wpisał opis razem z poleceniem `/stepkit:start`, traktuj go jako odpowiedź na to
pytanie.

## Krok 4: wywiad

Czytasz `references/interview.md` (część „Krok 4”). 20 obszarów w podanej kolejności, dopasowanych do opisu: to, co
wynika z opisu, tylko potwierdzasz; obszar, który nie dotyczy aplikacji, pomijasz; przy niejasnościach warianty a/b/c
z „(polecam)”. Archiwum **sam proponujesz** (obszar 12).

## Krok 5: podsumowanie

Pokaż podsumowanie, poprawiaj do akceptacji, zapisz `docs/OVERVIEW.md`. Dopasuj szablon według tabeli „Jak odpowiedzi
zmieniają szkielet” (`interview.md`) i `references/project-skeleton.md` (część „Dopasowanie”). `npm run check` zielony.

**Dodatki.** Po akceptacji podsumowania pokaż listę dodatków (`references/interview.md`, część „Dodatki”) i poczekaj na
wybór. Wybrane dopisz do `docs/OVERVIEW.md`, niewybrane do `docs/IDEAS.md`.

**Pomysły na później.** Jeśli w wywiadzie padło coś, co wykracza poza ustalony rdzeń (użytkownik sam mówi „kiedyś”,
„może później”, albo wybrał to jako niewymagane na start), wpisz to do `docs/IDEAS.md` ze statusem `pomysł`, a nie do
podsumowania. Po akceptacji powiedz:

> „Jeśli w trakcie budowy wpadnie Ci pomysł na rozbudowę (np. dodanie czasu pracy), po prostu napisz go w dowolnej
> chwili. Zapiszę go w pliku `docs/IDEAS.md` i zajmiemy się nim, gdy zbudujemy to, co właśnie ustaliliśmy.
> Pomysły nie zmieniają obecnego planu.”

## Krok 6: makieta ogólna

Czytasz `../dalej/references/mockups.md` (wywołaj skill `frontend-design` dla dobrego układu ekranów; kolory zostają
neutralne). W `mockups/`: włączone części, pełne `PUBLIC_NAVIGATION`, `ACCOUNT_NAVIGATION` i `NAVIGATION`
w `shared/src/navigation.config.ts`, prosty ekran na zmyślonych danych dla każdej pozycji, pytania w panelu
`<Questions>` na górze ekranu. Najważniejsza jest **nawigacja**: każda pozycja to później osobny moduł. Uruchom
`npm run dev` i poproś o obejrzenie `http://localhost:5174` i odpowiedzi na pytania. Powiedz przy tym:

> „To szkic całej aplikacji: jakie są części, co jest w menu i co mniej więcej będzie na każdym ekranie. Szczegóły
> ekranów omówimy później, przy budowie każdej części, a wygląd (kolory, czcionki, styl) w osobnym module »Wygląd«,
> od którego zaczniemy budowę. Teraz sprawdź, czy niczego nie brakuje i czy menu ma sens.”

Odpowiedzi zapisz w `docs/OVERVIEW.md`.

## Krok 7: spec ogólny

Czytasz `../dalej/references/document-templates.md` (wzór `SPEC-GENERAL.md`) i `../dalej/references/code-conventions.md`
(„Baza danych”, „Archiwum”, „Historia zmian”, „Wzorce opcjonalne”, „API i bezpieczeństwo”, „Wzorce dziedzin”) oraz
pliki z `../dalej/references/domains/` dla planowanych modułów (np. `warehouse.md`, bo poziomy miejsc zmieniają
tabele). W tabeli „Moduły i kolejność” wpisz każdemu modułowi kolumnę „Wzorce” (np. Magazyn: `documents, warehouse`;
moduł bez pasującego pliku: `—`). **Role i dostęp** (wzory w `document-templates.md`, „`docs/ROLES.md`, `docs/API.md`,
`docs/COMPONENTS.md`”): w `docs/ROLES.md` każda rola z wywiadu (kto to, ekran startowy, menu, zakres danych; bez
wierszy modułów), w `docs/API.md` sekcja „Strony” (strony i podstrony każdej części z tym, kto ma do nich dostęp,
według „Dostęp” w `OVERVIEW.md`) i „Publiczne” (trasy z szablonu i te, które ustalono jako publiczne).
`docs/COMPONENTS.md` zostaje z szablonu. Projekt bazy z tabelą relacji i regułą przy
usunięciu dla każdej z nich, lista danych z archiwum, zakres historii zmian. Gdy historia jest włączona, **tylko zapisz
w specu**, że moduł Logowanie doda tabelę `activity_log` zaraz po `users` (ma klucz obcy do `users`, więc wcześniej
migracja by się nie udała).

Dodatki z `docs/OVERVIEW.md` rozpisz według kolumny „Gdzie trafia” w `references/interview.md` („Dodatki”): wspólne do
„Zasady wspólne”, pozostałe do modułów albo jako osobne moduły w kolejności.

Kolejność modułów: **1. Wygląd** (folder `appearance`, bez zależności; `../dalej/references/appearance.md`) →
**2. Logowanie** (zależy od `appearance`) → moduł z obszaru 20 wywiadu → pozostałe pozycje nawigacji → **E-mail** (folder
`email`) przed pierwszym modułem, który wysyła e-maile → na końcu zawsze **Publikacja** (folder `deploy`, zależny od
wszystkich). Każdy moduł z kolumną „Zależy od”. Decyzje nie z rozmowy oznacz **[decyzja AI]**. Poproś o akceptację.

## Krok 8: plik stanu i pożegnanie

Tabela modułów w `docs/STATUS.md` (format z `document-templates.md`, wszystkie moduły `czeka`, etap `makieta`), zapis
na GitHubie („Plan aplikacji gotowy”, `git push`, przedtem `git check-ignore .env`). Zakończ dokładnie:

> „Plan jest gotowy. Postęp zobaczysz na http://localhost:5174/progress. Teraz zacznij nową rozmowę: wpisz `/clear`
> i naciśnij Enter. To wyczyści tę rozmowę, ale cała praca zostaje zapisana w plikach i w git. Potem wpisz
> `/stepkit:dalej`. Masz pomysł albo coś nie działa? Wpisz `/stepkit:zglos`.”

Wyjaśnij jednym zdaniem, dlaczego nowa rozmowa: krótsza rozmowa to mniej tokenów i mniej pomyłek.

## Zakazy

- Nie piszesz kodu modułów (logowanie, zamówienia itd.); to robi `/stepkit:dalej`.
- Nie zmieniasz stosu i nie dodajesz bibliotek spoza szablonu.
- Nie usuwasz makiet.
- `.env` nigdy nie trafia na GitHub ani do rozmowy.
- Nie zadajesz kilku pytań naraz.
