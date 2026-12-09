# Digitalshoppen

En påhittad webbutik för att demonstrera tillgänglighet enligt WCAG 2.2. Varje exempel finns som två sidor: en med problemet och en med lösningen.

Sidan finns på https://claudekladde.github.io/digitalshoppen/

## Sidor

Översikten `index.html` har länkar till alla sidor och ett val av färgläge: automatiskt, ljust eller mörkt. Valet sparas i webbläsaren och gäller alla sidor. Logotypen "Digitalshoppen" leder alltid hit.

| Exempel | Problem | Lösning |
|---|---|---|
| Kontraster | kontraster-problem.html | kontraster-losning.html |
| Responsivitet och reflow | reflow-problem.html | reflow-losning.html |
| Fokusordning | fokusordning-problem.html | fokusordning-losning.html |
| Dragrörelser | dragrorelser-problem.html | dragrorelser-losning.html |
| Etikett i namn | etikett-i-namn-problem.html | etikett-i-namn-losning.html |
| Rubriker | rubriker-problem.html | rubriker-losning.html |
| Språkdelar | sprakdelar-problem.html | sprakdelar-losning.html |
| Namn, roll, värde | namn-roll-varde-problem.html | namn-roll-varde-losning.html |

## Användning

Överst på varje sida står exemplets namn och om det är problemet eller lösningen. Länken längst ner till höger leder vidare:

- från problemet till lösningen för samma exempel
- från lösningen till nästa exempels problem
- från det sista exemplet tillbaka till det första

När en sida laddas får länken "Hoppa till huvudinnehåll" fokus.

## Filer

- `*.html`: en sida per exempel och version, plus översikten
- `style.css`: gemensam stil
- `app.js`: gemensam kod för de interaktiva delarna
- `assets/`: produktbilder i WebP-format
- `fonts/`: typsnittet Inter (SIL Open Font License, se `fonts/OFL.txt`)

## Källkod

Mappen `kalla/` innehåller källkoden. Kör `node kalla/build.mjs .` från repots rot för att bygga om sidorna. Bilderna i `assets/` påverkas inte.

## Bilder och typsnitt

- Bakgrundsbilden i exemplet Kontraster är "House covered with snow near mountain" av Simon Berger på Unsplash, fri att använda under Unsplash-licensen. Den hämtas direkt från Unsplash när sidan visas, så den kräver internetuppkoppling.
- Typsnittet Inter ligger inbäddat i projektet.
- Logotypen är en egen symbol för Digitalshoppen.
