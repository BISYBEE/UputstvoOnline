# Portal uputstava

Samostalan Node.js projekat u folderu `upustva-portal`.

## Instalacija

```powershell
cd D:\install\JavaScript\osn\upustva-portal
copy .env.example .env
npm install
```

Podesi `.env` (SQL server, javna URL adresa, SMTP).

## Pokretanje

```powershell
cd D:\install\JavaScript\osn\upustva-portal
npm start
```

Aplikacija: **http://localhost:3001**

Pri prvom pokretanju automatski se kreira baza `TestUpustva` (ako ne postoji) i tabele.

Dijagnostika baze: `npm run db`

## Funkcije

- **Pregled** — levo stablo grupa (+/−), desno uputstva po datumu
- **Grupe** — sopstvene kategorije
- **Uputstva** — upload PDF, Word, Excel
- **Pretraga** — po naslovu, opisu, fajlu, grupi
- **E-mail link** — slanje linka za preuzimanje (SMTP u `.env`)

## Javna IP

U `.env` postavi:

```env
UPU_HOST=0.0.0.0
UPU_PUBLIC_URL=http://VAŠA_JAVNA_IP:3001
```

Otvori port **3001** na firewall-u.
