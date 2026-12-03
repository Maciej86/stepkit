# Wspólne klocki

Spis tego, co już jest, zanim napiszesz coś nowego. Każdy plik z `frontend/src/common/` ma tu wiersz (pilnuje
`backend/src/test/docs.test.ts`). Pełne typy parametrów są w pliku klocka. Makiety mają ten sam plik
w `mockups/src/common/` (wyjątek: `// rule-ok: tylko w aplikacji` w pierwszej linii). Dopisujesz przy zamknięciu modułu.

## Klocki (`frontend/src/common/`)

| Klocek | Plik | Do czego | Główne parametry | Przykład |
|---|---|---|---|---|
| `InfoCard` | `common/InfoCard.tsx` | boks na pulpicie i w panelu: nagłówek, treść, przyciski na dole | `title`, `actions?`, `children` | `<InfoCard title={t('dashboard.orders')} actions={…}>…</InfoCard>` |
| `PageSection` | `common/PageSection.tsx` | sekcja strony dla odwiedzających, tło na całą szerokość | `background?` (`default`, `alt`, `primary`), `children` | `<PageSection background="alt">…</PageSection>` |
| `ButtonIcon` | `common/ButtonIcon.tsx` | ikona przycisku akcji, ta sama akcja = ta sama ikona | `action` (klucz z `BUTTON_ICONS`), `size?` | `<Button leftSection={<ButtonIcon action="save" />}>` |
| `DataState` | `common/DataState.tsx` | ekran z danymi z serwera: ładowanie, błąd z „Spróbuj ponownie”, pusto, treść (tylko aplikacja) | `query`, `isEmpty?`, `emptyText?`, `emptyAction?`, `children` | `<DataState query={orders} isEmpty={…} emptyText={t('…')}>…</DataState>` |
| `DateField` | `common/DateField.tsx` | pole daty w formularzu (kalendarz albo wpisanie) | `value` (`RRRR-MM-DD` albo null), `onChange`, reszta jak `DateInput` | `<DateField label={t('…')} {...form.getInputProps('date')} />` |
| `DateText` | `common/DateText.tsx` | data na ekranie `DD.MM.RRRR`, pusta = „brak” | `value`, `withTime?`, `dimmed?` | `<DateText value={order.createdAt} withTime />` |
| `NavIcon`, `NAV_ICONS` | `common/icons.tsx` | ikony menu z Lucide | `name` (klucz ikony) | `<NavIcon name="house" />` |
| `UserMenu` | `common/UserMenu.tsx` | menu użytkownika w górnej belce | `name`, `accountPath`, `onLogout` | w `SideMenuLayout` |
| `ColorSchemeToggle` | `common/ColorSchemeToggle.tsx` | przełącznik jasny/ciemny | — | w `SideMenuLayout` |
| `MissingScreen` | `common/MissingScreen.tsx` | ekran „nie ma takiej strony” | — | w trasach |
| `NoAccess` | `common/NoAccess.tsx` | ekran „brak dostępu” (tylko aplikacja) | — | w trasach |
| `NavMenu` | `common/NavMenu.tsx` | menu boczne z pozycjami dla roli (tylko aplikacja) | `items`, `user` | w `SideMenuLayout` |
| `SideMenuLayout` | `common/SideMenuLayout.tsx` | układ panelu i konta: belka, menu z boku, treść (tylko aplikacja) | `items` | w `AppLayout`, `AccountLayout` |
| `AppLayout` | `common/AppLayout.tsx` | układ panelu (tylko aplikacja) | — | w trasach |
| `AccountLayout` | `common/AccountLayout.tsx` | układ konta (tylko aplikacja) | — | w trasach |
| `PublicLayout` | `common/PublicLayout.tsx` | układ strony dla odwiedzających (tylko aplikacja) | `areas` | w trasach |

## Pomocnicze

| Funkcja | Plik | Do czego | Przykład |
|---|---|---|---|
| `api`, `apiErrorMessage` | `frontend/src/core/api/client.ts` | jedyny klient HTTP; tekst błędu z serwera | `notify.error(apiErrorMessage(err, t))` |
| `notify` | `frontend/src/core/notify.ts` | dymki po akcjach | `notify.success(t('orders.saved'))` |
| `useAuth` | `frontend/src/core/auth/AuthProvider.tsx` | zalogowana osoba, `loading`, `refresh` | `const { user } = useAuth()` |
| `formatDate`, `formatDateTime`, `formatRelativeDateTime`, `todayIsoDate` | `shared/src/date.ts` | daty w tekście | `formatDate(order.createdAt)` |
| `formatNumber`, `formatMoney` | `shared/src/number.ts` | liczby i kwoty | `formatMoney(total)` |
| `countWorkingDays`, `isWorkingDay`, `getPolishHolidays` | `shared/src/holidays.ts` | dni robocze i święta | `countWorkingDays(from, to)` |
| `text`, `email`, `postalCode`, `nip`, `money`, `isoDate`, `optionalField`… | `shared/src/schemas/fields.ts` | pola schematów zod | `z.object({ name: text(150), nip: optionalField(nip) })` |
| `listQuerySchema` | `shared/src/schemas/list.ts` | parametry listy (strona, szukanie, sortowanie) | `validateQuery(listQuerySchema(['name', 'created_at']))` |
| `withTransaction` | `backend/src/db/transaction.ts` | kilka zapisów naraz | `await withTransaction(async (conn) => { … })` |
| `idParam`, `fail`, `reply` | `backend/src/middleware/routeHelpers.ts` | liczbowe `:id` z adresu (zły → 400), wynik usługi na odpowiedź | `const id = idParam(res, req.params.id); if (id === null) return;` |
| `saveUpload`, `sendUpload` | `backend/src/files/storage.ts` | pliki od użytkowników | `await saveUpload('orders', order.id, buffer)` |
