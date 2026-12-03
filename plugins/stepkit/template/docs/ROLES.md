# Role

Kto korzysta z aplikacji i co może. Jedna sekcja na każdą rolę z `ROLES` (`shared/src/constants/roles.ts`); nagłówek
z kluczem roli, ekran startowy jak w `ROLE_HOME` (pilnuje `backend/src/test/docs.test.ts`). Tworzy `/stepkit:start`
(krok 7) z wywiadu; tabelę „Moduł / Może / Nie może” uzupełnia każdy moduł przy zamknięciu.

## Administrator (`admin`)

**Kto to:** (uzupełnia `/stepkit:start`)
**Ekran startowy:** `/admin` · **Menu:** Pulpit
**Zakres danych:** wszystkie

| Moduł | Może | Nie może |
|---|---|---|

## Użytkownik (`user`)

**Kto to:** (uzupełnia `/stepkit:start`)
**Ekran startowy:** `/account` · **Menu:** Moje konto
**Zakres danych:** własne

| Moduł | Może | Nie może |
|---|---|---|
