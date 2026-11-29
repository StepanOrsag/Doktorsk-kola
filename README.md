# Doktorská škola – burza pomoci pro doktorandské studium

## 📖 Projektový popis

Tato webová aplikace slouží jako **burza pomoci** mezi studenty doktorských programů. Uživatelé si mohou nabízet a žádat o pomoc při výzkumu, psaní článků, připravě na obhajobu a dalších akademických úkolech. Aplikace je postavena jako moderní single‑page aplikace (SPA) pomocí **React + Vite** a **TypeScript**, s backendem ve **Spring Boot** a kontejnery Dockeru pro snadné nasazení.

## 🛠️ Technologie

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS (používá se vlastní CSS, viz `src/**/*.css`).
- **Backend:** Spring Boot 3, Java 21, PostgreSQL (Docker Compose).
- **Containerisation:** Docker & Docker Compose.
- **Testing:** Jest + React Testing Library (frontend), JUnit (backend).

## 🚀 Quick start – lokální vývoj

> **Poznámka:** Předpokládáme, že máte nainstalované **Node.js (>=18)**, **npm**, **Docker Desktop** a **Java 21**.

```bash
# 1. Klonujte repozitář
git clone <repo-url>
cd "Doktorská škola"

# 2. Spusťte backend a databázi (Docker Compose)
docker compose up -d --build

# 3. Nainstalujte závislosti frontendu
npm install   #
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

*Projekt je ve vývoji*