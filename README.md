# Restful Booker API tests

Projekt testów API napisany w TypeScript z użyciem Playwright Test. Testy korzystają z wbudowanego klienta HTTP Playwright i nie wymagają instalowania przeglądarek.

## Wymagania

- Node.js 20 lub nowszy
- npm

## Instalacja i uruchomienie

```bash
npm install
npm test
```

Uruchomienie samych testów API:

```bash
npm run test:api
```

Po zakończeniu testów raport HTML znajduje się w `playwright-report/`. Można go otworzyć poleceniem:

```bash
npm run test:report
```

Sprawdzenie typów TypeScript:

```bash
npm run typecheck
```

Domyślnie testy korzystają z `https://restful-booker.herokuapp.com`. Aby wskazać inne ustawienia API, skopiuj `.env.api` jako `.env`.

`.env`:

```dotenv
API_URL=https://example.com
API_USERNAME=admin
API_PASSWORD=password123
API_INVALID_USERNAME=invalid_user
API_INVALID_PASSWORD=invalid_password
```

Możesz też przekazać zmienną bezpośrednio w środowisku:

```bash
API_URL=https://example.com API_USERNAME=admin API_PASSWORD=password123 API_INVALID_USERNAME=invalid_user API_INVALID_PASSWORD=invalid_password npm test
```

W PowerShell:

```powershell
$env:API_URL = "https://example.com"
npm test
```
