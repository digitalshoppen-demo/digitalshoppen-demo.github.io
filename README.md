# Digitalshoppen

En påhittad webbutik för att demonstrera tillgänglighet enligt WCAG 2.2. Varje exempel finns som två sidor: en med problemet och en med lösningen.

Sidan finns på https://digitalshoppen-demo.github.io/

## Sidor

Översikten `index.html` har länkar till alla sidor och ett val av färgläge: automatiskt, ljust eller mörkt. Valet sparas i webbläsaren och gäller alla sidor. Logotypen "Digitalshoppen" leder alltid hit.

Med knappen Ändra ordning kan exemplen flyttas upp och ned. Ordningen sparas i webbläsaren och styr knappen Nästa exempel på sidorna. Återställ standardordning tar tillbaka ordningen i tabellen nedan.

| Exempel | Problem | Lösning |
|---|---|---|
| Kontraster | kontraster-problem.html | kontraster-losning.html |
| Fokusordning | fokusordning-problem.html | fokusordning-losning.html |
| Dragrörelser | dragrorelser-problem.html | dragrorelser-losning.html |
| Responsivitet/Reflow | reflow-problem.html | reflow-losning.html |
| Rubriker | rubriker-problem.html | rubriker-losning.html |
| Språkdelar | sprakdelar-problem.html | sprakdelar-losning.html |
| Namn, roll, värde | namn-roll-varde-problem.html | namn-roll-varde-losning.html |

## Visa utan adressfält

Sidan kan installeras som app och öppnas då utan adressfält:

- iPhone: öppna sidan i Safari, välj Dela och sedan Lägg till på hemskärmen.
- Android: öppna sidan i Chrome, öppna menyn och välj Lägg till på startskärmen eller Installera app.
- Dator: i Chrome eller Edge, öppna menyn och välj Spara och dela och sedan Installera sida som app. F11 ger helskärm utan installation.

## Användning

Överst på varje sida står exemplets namn och om det är problemet eller lösningen. Länken längst ner till höger leder vidare:

- från problemet till lösningen för samma exempel
- från lösningen till nästa exempels problem
- från det sista exemplet tillbaka till det första

Länken "Hoppa till huvudinnehåll" är dold tills den får fokus. Första Tab på en ny sida landar på den.

Exemplet Responsivitet/Reflow är en fiktiv tillgänglighetssida för Digitalshoppen. Zooma med webbläsarens egen zoom (Ctrl och plus, eller Cmd och plus på Mac). I problemversionen har innehållet fasta bredder, så från ungefär 150 procent måste man scrolla i sidled, och vid 300 procent klipps kontaktuppgifterna. På en mobil syns felet direkt. Återställ zoomen med Ctrl och 0 innan du går vidare till nästa exempel.

## Filer

- `*.html`: en sida per exempel och version, plus översikten
- `style.css`: gemensam stil
- `app.js`: gemensam kod för de interaktiva delarna
- `assets/`: produktbilder i WebP-format
- `manifest.webmanifest` och `icons/`: appläge och ikoner
- `fonts/`: typsnittet Inter (SIL Open Font License, se `fonts/OFL.txt`)

## Källkod

Mappen `kalla/` innehåller källkoden. Kör `node kalla/build.mjs .` från repots rot för att bygga om sidorna. Bilderna i `assets/` påverkas inte.

## Bilder och typsnitt

- Bakgrundsbilden i exemplet Kontraster är "House covered with snow near mountain" av Simon Berger på Unsplash, fri att använda under Unsplash-licensen. Den hämtas direkt från Unsplash när sidan visas, så den kräver internetuppkoppling.
- Laptopbilden i exemplet Rubriker är "Macbook pro on white table" av Giorgio Trovato på Unsplash, fri att använda under Unsplash-licensen. Inget märke syns i bilden. Den hämtas också direkt från Unsplash.
- Livsmedelsbilderna i varukorgen i exemplet Fokusordning (mjölk, bröd, tomater, ägg och bananer) är fria bilder från Unsplash. De hämtas också direkt från Unsplash.
- Typsnittet Inter ligger inbäddat i projektet.
- Logotypen är en cirkel i tre färger: blått, orange och turkos.
