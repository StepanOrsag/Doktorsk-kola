# Doktorská škola – burza pomoci pro doktorandské studium

## 📖 Projektový popis

Tato webová aplikace slouží jako **burza pomoci** mezi studenty doktorských programů. Uživatelé si mohou nabízet a žádat o pomoc při výzkumu, psaní článků, připravě na obhajobu a dalších akademických úkolech. Aplikace je postavena jako moderní single‑page aplikace (SPA) pomocí **React + Vite** a **TypeScript**, s backendem ve **Spring Boot** a kontejnery Dockeru pro snadné nasazení.

## 🛠️ Technologie

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS (používá se vlastní CSS, viz `src/**/*.css`).
- **Backend:** Spring Boot 3, Java 21, PostgreSQL (Docker Compose).
- **Containerisation:** Docker & Docker Compose.
- **Testing:** Jest + React Testing Library (frontend), JUnit (backend).
- **Styling:** Responsivní design s flex‑grid, hamburger menu, badge‑barvy (FREE – zelená, PAID – jantarová, AGREEMENT – šedá).

## 🚀 Quick start – lokální vývoj

> **Poznámka:** Předpokládáme, že máte nainstalované **Node.js (>=18)**, **npm**, **Docker Desktop** a **Java 21**.

```bash
# 1. Klonujte repozitář
git clone <repo-url>
cd "Doktorská škola"

# 2. Spusťte backend a databázi (Docker Compose)
docker compose up -d --build

# 3. Nainstalujte závislosti frontendu
npm install   # (pnpm není použito, protože jde o Windows; npm je v sandboxu OK)

# 4. Spusťte vývojový server
npm run dev   # V prohlížeči otevřete http://localhost:5173
```

## 📦 Build & nasazení

```bash
# Build frontend artefaktů
npm run build

# Vytvořte a spustěte produkční Docker image
docker compose -f docker-compose.prod.yml up -d --build
```

## 🎨 UI přehled

- **Hamburger menu** pro mobilní rozlišení (< 768 px).
- **Tabulky** s responsivním rozložením, které se při šířce < 400 px nepřetékají.
- **Badge barvy**: 
  - `FREE` – zelená (`#4caf50`)
  - `PAID` – jantarová (`#ff9800`)
  - `AGREEMENT` – šedá (`#9e9e9e`).

![Ukázka UI](media_1795695471213_0945aa70.png)

## 🤝 Přispívání

1. Forkněte repozitář.
2. Vytvořte novou větev (`git checkout -b feature/xyz`).
3. Dodržujte styl kódu (ESLint, Prettier, Checkstyle pro backend).
4. Otevřete Pull Request s popisem změn.
5. Průběžně spouštějte `npm test` a `./mvnw test`.

## 📄 Licence

MIT License – viz soubor `LICENSE` v kořenovém adresáři.

---

*Projekt je ve vývoji – další funkce a vylepšení jsou vítány!*