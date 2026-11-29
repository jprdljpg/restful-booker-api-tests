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

Sprawdzenie typów TypeScript:

```bash
npm run typecheck
```

Domyślnie testy korzystają z `https://restful-booker.herokuapp.com`. Aby wskazać inny adres API, utwórz plik `.env` na podstawie `.env.example` i ustaw zmienną `API_URL`.

`.env`:

```dotenv
API_URL=https://example.com
```

Możesz też przekazać zmienną bezpośrednio w środowisku:

```bash
API_URL=https://example.com npm test
```

W PowerShell:

```powershell
$env:API_URL = "https://example.com"
npm test
```
