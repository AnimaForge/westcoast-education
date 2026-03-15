# WestCoast Education

En modern kursplattform för WestCoast Education, byggd med Vanilla JavaScript och ES6-moduler.

## Funktioner

### Proof of Concept (Publik sida)
- Listning av kurser i responsivt rutnät
- Detaljerad kursvy med all information
- Användarkonto (registrering och inloggning)
- Bokningssystem med kunduppgifter
- Responsiv design för alla enheter

### Administrationsverktyg
- Lägga till nya kurser
- Lista och ta bort kurser
- Visa bokningar per kurs

## Teknikstack

- **Vanilla JavaScript** med ES6-moduler
- **JSON-Server** som REST API
- **HTML5 & CSS3** med responsiv design
- **LocalStorage** för sessionshantering

## Installation & Körning

1. Klona projektet:
```bash
git clone <repo-url>
cd westcoast-education
```

2. Installera beroenden:
```bash
npm install
```

3. Starta JSON-Server:
```bash
npm start
```

4. Öppna applikationen:
- Öppna `index.html` i webbläsaren (med Live Server eller liknande)
- JSON-Server körs på `http://localhost:3000`

## Projektstruktur

```
westcoast-education/
├── index.html          # Huvudsida - kurslista och bokning
├── admin.html          # Administrationsverktyg
├── db.json             # JSON-Server databas
├── package.json        # Projektberoenden
├── css/
│   └── style.css       # Stilmall
└── src/
    ├── app.js          # Huvudapplikation (index.html)
    ├── admin.js        # Adminlogik (admin.html)
    ├── services/
    │   ├── httpClient.js     # Generisk HTTP-klient (DRY)
    │   ├── courseService.js   # Kurs-API-tjänst
    │   ├── authService.js     # Autentiseringstjänst
    │   └── bookingService.js  # Bokningstjänst
    └── utils/
        └── dom.js      # DOM-hjälpfunktioner (DRY)
```

## Designprinciper

- **DRY** - HttpClient återanvänds av alla services. DOM-hjälpfunktioner centraliserade i utils/dom.js.
- **KISS** - Enkel arkitektur med tydlig separation: services för API, utils för DOM, app/admin för logik.
- **ES6-moduler** - Import/export genomgående.
- **Responsiv** - Fungerar på mobil, surfplatta och desktop.

## Testanvändare

- **Admin:** admin@westcoast.se / medieinstitutet
- **Student** lasse@gmail.com / 12341234
