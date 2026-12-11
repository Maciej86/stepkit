# Co nowego w stepkit

Najnowsza wersja na górze. Aktualizacja pluginu w Claude Code: `/plugin marketplace update stepkit`, potem
`/reload-plugins`. Gdy przy wersji jest „Projekt wymaga aktualizacji: tak”, przy następnym `/stepkit:dalej` Claude sam
powie, co trzeba przenieść do Twojego projektu, i zrobi to po Twojej zgodzie.

## 1.1.5

- Gdy po testach albo w poprawkach zmienia się sposób działania aplikacji (obliczenia, płatności, statusy,
  uprawnienia, baza), Claude proponuje jeszcze raz przejrzeć kod tych zmian, zanim pójdą dalej. Przy zmianach
  wyglądu, takich jak kolor czy tekst, nie pyta.

Projekt wymaga aktualizacji: nie

## 1.1.4

- Claude zakłada w lokalnej bazie konta testowe z adresami `@claude.local`, po jednym na każdą rolę (przy dostępie
  do wybranych modułów: konto ze wszystkimi i konto bez żadnego, przy wielu firmach: także konta drugiej firmy),
  i loguje się na nie, gdy sam sprawdza aplikację w przeglądarce. Jednemu z nich, „Claude test wariant”, nadaje
  różne uprawnienia przez ekran administratora, żeby sprawdzić, kto co widzi. Mówi Ci o nich, gdy powstaną. Nie
  usuwaj ich i nie zmieniaj. Na serwerze ich nie ma.

Projekt wymaga aktualizacji: tak

## 1.1.3

- Na koniec modułu Claude uprzedza, że następna rozmowa zacznie się od odłożonych poprawek, i wymienia je.
- Po poprawkach Claude od razu zaczyna następny moduł w tej samej rozmowie, bez drugiego `/clear`.

Projekt wymaga aktualizacji: nie

## 1.1.2

- Aplikacja zainstalowana na telefonie zawsze zaczyna od logowania i po wylogowaniu wraca do logowania, a nie na
  stronę dla odwiedzających.

Projekt wymaga aktualizacji: tak

## 1.1.1

- Zgłoszenie dotyczące gotowego dodatku (np. logowania PIN-em) korzysta z zasad stepkit, zamiast ustalać wszystko
  od nowa.
- Projekt dostaje plik z zasadami aplikacji na telefonie.

Projekt wymaga aktualizacji: tak

## 1.1.0

Najpierw wydana jako 1.0.3; to nowa możliwość, więc numer 1.1.0.

- Nowy dodatek w wywiadzie: aplikacja na ekranie telefonu. Otwierasz ją z ikony jak zwykłą aplikację, a przy
  codziennym używaniu nie musisz się logować.
- Drugi dodatek: logowanie 6-cyfrowym PIN-em w aplikacji na telefonie. PIN działa tylko na Twoim telefonie,
  po 5 błędnych próbach się blokuje, a zmiana hasła odbiera dostęp wszystkim telefonom. Listę telefonów z dostępem
  widzisz w ustawieniach konta.

Projekt wymaga aktualizacji: nie

## 1.0.2

- Projekt prowadzi spis tego, co już w nim jest: wspólnych elementów ekranu (do czego służą i jak ich użyć), adresów
  aplikacji (kto ma do nich dostęp, co przyjmują i co zwracają) i ról (kto to, co widzi i co może w każdej części).
  Claude uzupełnia go na koniec każdego modułu i czyta przed makietą i opisem następnego, więc nie buduje drugi raz
  tego, co już działa. Test pilnuje, żeby spis zgadzał się z kodem.
- Przy publikacji Claude pomaga ustawić darmowe czuwanie z zewnątrz: gdy aplikacja przestanie odpowiadać, dostajesz
  e-mail.
- Nowa lista zmian (ten plik).

Projekt wymaga aktualizacji: tak

## 1.0.1

- Logowanie odpowiada tak samo szybko przy istniejącym i nieistniejącym koncie, więc po czasie odpowiedzi nie da się
  sprawdzić, kto ma konto.
- W częstych pytaniach: czym stepkit różni się od zwykłej rozmowy z Claude i jak działa w skrócie.

Projekt wymaga aktualizacji: nie

## 1.0.0

- Publiczny start. Wersje 0.1.x były wersjami testowymi; ich historia jest w git.

Projekt wymaga aktualizacji: nie
