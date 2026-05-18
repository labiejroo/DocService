# DockerTest — React + NestJS na Dockerze

Prosta aplikacja demonstrująca:
- **Frontend**: React (Vite) serwowany przez nginx
- **Backend**: NestJS + TypeORM + PostgreSQL
- **Docker Compose**: jedną komendą uruchamia wszystko lokalnie

## Produkcja

**https://frontend-production-b183.up.railway.app**

Hostowane na [Railway](https://railway.app): frontend + backend + PostgreSQL jako osobne serwisy.

---

## Struktura projektu

```
DockerTest/
├── docker-compose.yml       # Orkiestracja kontenerów
├── README.md
├── backend/
│   ├── Dockerfile           # Obraz backendu
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── main.ts          # Punkt startowy NestJS
│       ├── app.module.ts
│       ├── app.controller.ts  # Endpoint GET /data
│       └── app.service.ts     # Mockowe dane JSON
└── frontend/
    ├── Dockerfile           # Obraz frontendu (multi-stage)
    ├── nginx.conf           # Konfiguracja nginx + proxy do backendu
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        └── App.jsx          # Przycisk + wyświetlanie danych
```

---

## Wymagania

Potrzebujesz tylko **Docker Desktop** — instaluje i Docker Engine, i Docker Compose.

1. Pobierz Docker Desktop: https://www.docker.com/products/docker-desktop/
2. Zainstaluj i uruchom (po instalacji ikona wieloryba pojawi się w zasobniku systemowym)
3. Poczekaj aż Docker Desktop pokaże status **"Engine running"**

> Nie musisz instalować Node.js, npm, ani niczego innego — Docker wszystko pobierze sam.

---

## Jak uruchomić

### 1. Otwórz terminal w folderze projektu

W Windows Explorer wejdź do folderu `DockerTest`, kliknij prawym przyciskiem myszy na puste miejsce i wybierz **"Otwórz w terminalu"** (lub PowerShell).

Możesz też otworzyć PowerShell/CMD i wpisać:
```powershell
cd C:\ścieżka\do\DockerTest
```

### 2. Uruchom aplikację jedną komendą

```powershell
docker compose up --build
```

Co się dzieje krok po kroku:
- Docker pobiera bazowe obrazy (node:20-alpine, nginx:alpine) — **tylko przy pierwszym uruchomieniu**, potem są w cache
- Buduje obraz backendu: instaluje zależności NestJS, kompiluje TypeScript
- Buduje obraz frontendu: instaluje zależności React, buduje statyczne pliki, pakuje do nginx
- Uruchamia oba kontenery

Poczekaj aż zobaczysz w logach:
```
dockertest-backend  | Backend działa na http://localhost:3000
dockertest-frontend  | ...start worker process...
```

### 3. Otwórz aplikację

Wejdź w przeglądarce na: **http://localhost**

Kliknij przycisk **"Pobierz i wyświetl"** — frontend odpyta backend i wyświetli tabelę użytkowników.

---

## Jak zatrzymać aplikację

W terminalu gdzie działa Docker Compose naciśnij:
```
Ctrl + C
```

Lub w osobnym terminalu:
```powershell
docker compose down
```

---

## Jak uruchomić ponownie (bez przebudowania)

Jeśli **nie zmieniałeś kodu**:
```powershell
docker compose up
```

Jeśli **zmieniałeś kod** i chcesz zobaczyć zmiany:
```powershell
docker compose up --build
```

---

## Jak działa komunikacja między kontenerami

```
Przeglądarka
    │
    │  http://localhost/api/data
    ▼
┌─────────────────────────────┐
│  frontend (nginx, port 80)  │
│                             │
│  /api/* → proxy do backendu │
└──────────────┬──────────────┘
               │  http://backend:3000/data
               │  (wewnętrzna sieć Dockera)
               ▼
┌─────────────────────────────┐
│  backend (NestJS, port 3000)│
│                             │
│  GET /data → mockowy JSON   │
└─────────────────────────────┘
```

- **Nginx** odbiera żądania od przeglądarki
- Żądania do `/api/*` są przekazywane (proxy) do kontenera backendu
- Kontenery widzą się nawzajem po nazwie (`backend`) — to magia sieci Dockera
- Na zewnątrz (Twoja przeglądarka) widać tylko port 80 (frontend)

---

## Przydatne komendy

| Komenda | Co robi |
|---------|---------|
| `docker compose up --build` | Zbuduj i uruchom |
| `docker compose up -d` | Uruchom w tle (bez blokowania terminala) |
| `docker compose down` | Zatrzymaj i usuń kontenery |
| `docker compose logs backend` | Pokaż logi backendu |
| `docker compose logs frontend` | Pokaż logi frontendu |
| `docker ps` | Lista działających kontenerów |
| `docker images` | Lista zbudowanych obrazów |

---

## Co zwraca backend (mockowy JSON)

Endpoint `GET http://localhost:3000/data` zwraca:

```json
{
  "title": "Lista użytkowników",
  "generatedAt": "2026-05-13T10:00:00.000Z",
  "users": [
    { "id": 1, "name": "Anna Kowalska",   "role": "Admin",     "active": true  },
    { "id": 2, "name": "Jan Nowak",        "role": "User",      "active": true  },
    { "id": 3, "name": "Maria Wiśniewska", "role": "Moderator", "active": false },
    { "id": 4, "name": "Tomasz Dąbrowski", "role": "User",      "active": true  }
  ]
}
```

Możesz też przetestować backend bezpośrednio w przeglądarce: **http://localhost:3000/data**

---

## Rozwiązywanie problemów

**Port 80 zajęty** — coś już nasłuchuje na porcie 80 (np. IIS, inny nginx). Zmień w `docker-compose.yml`:
```yaml
ports:
  - "8080:80"   # zamiast "80:80"
```
Potem wejdź na http://localhost:8080

**Port 3000 zajęty** — zmień:
```yaml
ports:
  - "3001:3000"  # zamiast "3000:3000"
```

**Docker nie startuje** — upewnij się że Docker Desktop jest uruchomiony (ikona wieloryba w zasobniku).
