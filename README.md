# UAMT studovna

Interaktivní přehled a příprava ke zkouškám, předmět po předmětu.

## Rychlé použití

1. Na rozcestníku vyber předmět.
2. Přepínej mezi **Příručkou** a **Drillem**.
3. V levém panelu otevři kapitolu příručky nebo vyber téma k procvičování. Na telefonu panel otevřeš tlačítkem ☰.
4. Předmět nebo téma najdeš přes vyhledávání; v příručce funguje `Ctrl+K` (`⌘K` na Macu) nebo `/`.
5. Světlý/tmavý režim a celou obrazovku přepneš ikonami dole v levém panelu.

Rozcestník nabízí hledání a filtry. Pokrok v drillu, odškrtnuté penzum a pozice v příručce se ukládají jen v tomto prohlížeči.

## Přidání předmětu

Nejjednodušší je pracovat s AI agentem (Claude, Codex, Copilot apod.). Agent si má nejdřív přečíst [AGENTS.md](AGENTS.md), kde je postup, a řídit se pravidly v [CONTRIBUTING.md](CONTRIBUTING.md).

**První prompt pro agenta:**

```
Přečti si AGENTS.md a CONTRIBUTING.md a vypiš mi v bodech hlavní zásady,
podle kterých budeš předmět dělat: obsah příručky, otázky do drillu,
vzorce, grafy a schémata, kontroly a kdy je hotovo. Pak se mě zeptej
na údaje, které potřebuješ k předmětu.
```

### Postup stručně

1. Připrav kód, název a zkratku předmětu, která se použije v názvu složky a adresách (např. `mpc-aup`; malá písmena, číslice a pomlčky).
2. Založ složku ze šablony a přidej předmět do registru:

   ```
   python tools/new_subject.py <zkratka> "<KÓD>" "<Název>"
   ```

3. Dodej informace o zkoušce, podklady a priority. Než začne vznikat obsah, agent navrhne osnovu ke schválení.
4. Ověř předmět na `engine/check.html?p=<zkratka>` a projdi příručku i drill na počítači a mobilu.
5. Změny pošli jako pull request. Změny společného enginu patří do samostatného pull requestu. Správce repozitáře pushuje rovnou do `main`.

Předmět lze nejprve založit jen jako kostru a obsah doplnit později. Podrobnosti o datech, obsahu a kontrolách jsou v [CONTRIBUTING.md](CONTRIBUTING.md).

### Podklady

Nahraj slajdy, skripta a otázky do `materials/<zkratka>/` v kořeni repozitáře. Git tuto složku ignoruje – podklady do commitu nepatří. Užitečný je také `poznamky.md` s prioritami, penzem a tím, co vyučující zdůrazňoval nebo chce vynechat.

PDF agent převede příkazem `python tools/pdf_to_text.py <zkratka>` do `materials/<zkratka>/text/` a dál pracuje s textem. Velký předmět se připravuje po kapitolách podle schváleného plánu `materials/<zkratka>/plan.md`.

## Spuštění a zveřejnění

**Lokálně:** otevři `index.html` v prohlížeči; studovna funguje i přímo z disku. Automatická kontrola předmětu se spouští přes lokální server:

```
python -m http.server 8000
```

Pak otevři `http://localhost:8000/engine/check.html?p=<zkratka>`.

**GitHub Pages:** v repozitáři zapni *Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`*. Adresa bude `https://<uživatel>.github.io/<název-repozitáře>/`. [Původní studovna](https://uamt-studenti.github.io/uamt-studovna/) běží samostatně.

## Co studovna umí

### Rozcestník

- Vyhledávání předmětů podle kódu, názvu, popisu a témat.
- Vícenásobné filtry podle stavu zpracování, stupně studia, ročníku, semestru, povinnosti, státnicového zaměření a skupiny. Výchozí stav ukazuje vypracované a rozpracované předměty. Počty se přepočítávají podle ostatních filtrů; výběr se pamatuje v prohlížeči.
- Karta předmětu ukazuje rozsah zkoušky, její popis, štítky a osobní statistiku drillu.

### Příručka

- Kapitoly s hlavní myšlenkou, výkladem a rozbalovacími detaily.
- Zvýrazněné penzum nebo jiná důležitá sada témat, checklist, otázky ke zkoušce a kartičky.
- Slovníček zkratek a pojmů dostupný při čtení.
- Vzorce, obrázky, kód, grafy, elektrická schémata, simulace a 3D ukázky přes sdílené komponenty. Příklady komponent jsou na [engine/components.html](engine/components.html).
- Hledání v příručce a slovníčku přes `Ctrl+K` (`⌘K` na Macu) nebo `/`; hledání toleruje diakritiku i různé koncovky.

### Drill

Vždy zobrazuje jednu nově generovanou otázku. Podporuje výběr jedné či více odpovědí, přiřazování, řazení, pravdu/nepravdu, výpočty, doplňování tabulky a kreslení do grafu. Po odpovědi ukáže vyhodnocení, vysvětlení a odkaz na související výklad v příručce.

### Vědecká kalkulačka

Kalkulačku otevřeš v kterémkoli předmětu tlačítkem **Kalkulačka** nebo klávesami **Alt+C**. Na telefonu použij ikonu kalkulačky nahoře. Otázka zůstane viditelná a kalkulačku lze během výpočtu skrýt a znovu otevřít. Funguje i v příručce.

- Piš z klávesnice nebo použij tlačítka. Funguje desetinná čárka i tečka, `2e-5`, `2π`, závorky a mocniny. Procento dělí stem.
- **DEG** a **RAD** přepínají stupně a radiány. **2nd** nabídne další funkce včetně arkus funkcí a faktoriálu. Z klávesnice můžeš zadat také `sinh`, `cosh`, `tanh`, `round`, `floor` a `ceil`.
- **Převody** převedou celý výraz. Zadej třeba `6`, vyber **bar → Pa** a dostaneš `600000`. Šipkami **⇄** obrátíš směr. Pro sílu válce o průměru 40 mm při přetlaku 6 bar zadej `6×10^5×π×(40÷2000)^2`. Vyjde přibližně 753,98 N.
- **Enter** nebo **=** uloží výpočet do historie v otevřeném okně. **Ans** použije poslední výsledek. Klepnutím na řádek historie vrátíš výraz k úpravě.
- U číselných otázek můžeš výsledek vložit do políčka odpovědi, upravit ho a potom nechat zkontrolovat.

### Vzhled a ukládání

- Výchozí režim se převezme z prohlížeče. Sdílená paleta vychází z barev VUT a FEKT; lze přepnout režim, zvolit jednu z 12 palet nebo nastavit vlastní akcenty se samostatnými barvami pro světlý a tmavý režim.
- Rozhraní se přizpůsobuje mobilu i počítači. K dispozici je také zobrazení na celou obrazovku.
- Statistiky, checklisty, pozice v příručce, zvolené filtry a vzhled se ukládají pouze lokálně v prohlížeči uživatele; nepřenášejí se mezi zařízeními.

## Předměty

| Kód | Předmět |
|---|---|
| BPC-FY2 | Fyzika 2 |
| BPC-LOS | Logické obvody a systémy |
| BPC-NEO | Návrh elektronických obvodů |
| BPC-PPA | Prostředky průmyslové automatizace |
| BPC-RBM | Robotika a manipulátory |
| BPC-RR1 | Řízení a regulace 1 |
| BPC-RR2 | Řízení a regulace 2 |
| BPC-UIN | Umělá inteligence |
| MPC-AUP | Automatizace procesů |
| MPC-MID | Modelování a identifikace |
| MPC-POV | Počítačové vidění |
| MPC-SAB | Funkční bezpečnost v průmyslové automatizaci |
| MPC-ZPD | Sběr, analýza a zpracování dat |

Ostatní předměty na rozcestníku zatím čekají na zpracování.

## Struktura projektu

Princip: **engine = jak to funguje, subjects = co se učí.** Sdílený engine dává všem předmětům stejné chování a vzhled; předmět obsahuje jen svá data a výklad.

```
index.html                 rozcestník
subject.html               okno předmětu: příručka a drill
engine/                    společný kód a styly
  components.html          živé ukázky sdílených komponent
  check.html               automatická kontrola předmětu
  core.js                  ukládání, načítání a zprávy mezi stránkami
  guide.js, drill.js       chování příručky a drillu
  content.js, plot.js,
  sim.js                   vzorce, grafy, schémata a simulace
  calculator*.js           vědecká kalkulačka
subjects/
  registry.js              seznam předmětů v rozcestníku
  <zkratka>/               subject.js, guide.html/js, questions.js, glossary.js
templates/new-subject/     šablona nového předmětu
tools/                     pomocné skripty pro předměty, komponenty a PDF
AGENTS.md                  pracovní postup pro AI agenty
CONTRIBUTING.md            všechna pravidla pro přidávání a úpravy předmětů
```
