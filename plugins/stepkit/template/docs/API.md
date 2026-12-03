# API

Wszystko poza sekcją „Publiczne” wymaga logowania (tak działa szablon). Trasy modułów podpiętych przez `mountModule`
pilnuje `backend/src/test/docs.test.ts`: każda trasa ma wiersz, każdy wiersz ma trasę. Sekcje modułów dopisujesz przy
zamknięciu modułu (z tabeli „API” w jego `SPEC.md`, poprawionej do stanu z kodu). Tworzy `/stepkit:start` (krok 7).

## Publiczne

| Metoda | Adres | Dane | Odpowiedź | Dlaczego publiczna |
|---|---|---|---|---|
| GET | `/api/health` | — | `{ ok: true }` | sprawdzenie, czy serwer działa (wdrożenia, czuwanie) |
| GET | `/api/health/db` | — | `{ ok: true }` albo 503 | sprawdzenie, czy działa baza (wdrożenia, czuwanie) |

## Strony

| Adres | Kto | Uwagi |
|---|---|---|
| `/` | każdy | |
