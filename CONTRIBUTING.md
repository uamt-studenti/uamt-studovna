# Jak přidat nebo upravit předmět

Tady jsou všechna závazná pravidla, každé jen jednou. Postup pro AI agenty je v [AGENTS.md](AGENTS.md).

Když si nevíš rady, podívej se do hotového předmětu: stavbu kapitol a ukázek převezmi z `subjects/bpc-rr2/` nebo `subjects/mpc-mid/`, penzum, okruhy ke zkoušce a kartičky z `subjects/mpc-aup/`. Starší předměty nemusí splňovat všechno, co je níže. Platí pravidla, ne vzor.

Chybu nebo nápad nemusíš opravovat sám: tlačítko s bublinou a vykřičníkem (vedle ikony GitHubu) otevře na GitHubu formulář, ve kterém je už vyplněná stránka a kapitola (v drillu otázka), na kterou se zrovna díváš. Stačí vybrat, co hlásíš (chyba, oprava obsahu, nápad, ostatní), a dopsat, co je špatně – štítek se podle typu přidá sám (`.github/workflows/label-issue.yml`).

## Jazyk projektu

Kód je anglicky, obsah česky. Názvy souborů, složek, funkcí, proměnných, CSS tříd, klíčů v datech a komentáře v kódu piš **anglicky**. Česky je jen to, co čte student: texty na stránkách, otázky, slovníček a tahle dokumentace. Výjimkou jsou **kotvy** (`id` kapitol a podkapitol, např. `#pyramida`) a klíče témat v drillu – jsou vidět v adrese a odkazech, proto zůstávají česky (bez diakritiky).

## Nový předmět krok za krokem

1. **Založ předmět.** `python tools/new_subject.py <id> "<KÓD>" "<Název>"` zkopíruje `templates/new-subject/` do `subjects/<id>/`, doplní id, kód a název a zapíše předmět do registru (krok 8 pak odpadá). Ručně: zkopíruj šablonu a pokračuj podle kroků níže.
   `<id>` = krátký název složky: malá písmena, číslice, pomlčky (např. `bpc-sos`). Po zveřejnění ho neměň – podle něj se ukládá pokrok uživatelů.
2. **`subject.js`** – vyplň `id` (stejné jako složka), kód, název, popis, informace o zkoušce, štítky, případně barvy (viz níže).
3. **Osnova** – sepiš kapitoly, jejich kotvy a co je penzum, ještě než začneš psát obsah. Kotvy se po zveřejnění nemění.
4. **`guide.html`** – nastav `data-subject="<id>"` v `<html>`, hlavičku a napiš kapitoly (pravidla níže). Titulek stránky („UAMT studovna: název předmětu“) se doplní sám ze `subject.js`.
5. **`guide.js`** – penzum, otázky ke zkoušce a kartičky (data) + případné interaktivní prvky.
6. **`questions.js`** – otázky do drillu.
7. **`glossary.js`** – zkratky a pojmy.
8. **Zaregistruj předmět** – přidej `'<id>'` do `subjects/registry.js` (skript to udělá sám). Na pořadí v souboru nezáleží, rozcestník řadí předměty podle studia, ročníku, semestru a názvu ze `subject.js`.
9. **Zkontroluj** podle oddílu [Kontrola před odevzdáním](#kontrola-před-odevzdáním).
10. **Odevzdej** podle oddílu [Git](#git). Hotový předmět (`status:'done'`) přidej i do tabulky v `README.md`.

### Rozpracovaný předmět

Předmět jde na rozcestník přidat i dřív, než má obsah – třeba jen s popisem a informacemi o zkoušce. Stačí:

- `guide.html` – jen `<header id="top">` (název, popis, rámeček se zkouškou), prázdný `<nav class="sec">` a v řádku se zdroji poznámka, že obsah zatím není zpracovaný; sekce kapitol, penza, otázek a kartiček z šablony smaž,
- `guide.js` – prázdná data: `required:[]`, `exam:[]`, `cardTopics:{}`, `cards:[]`,
- `questions.js` – jen `topics({})` a `sections({})`, žádné `add(…)`,
- `glossary.js` – `Studovna.glossary={}`.

Engine to zvládne sám: levý panel ukáže jen „Úvod“, drill napíše, že otázky zatím nejsou, a slovníček se nezapne. `engine/check.html` projde (0 typů otázek). Obsah pak doplňuj postupně – kotvy nových kapitol už se nemění.

## Metadata předmětu (`subject.js`)

```js
Studovna.defineSubject({
  id:'bpc-sos', code:'BPC-SOS', name:'Název předmětu',
  status:'empty',                          // 'done' | 'wip' | 'empty'
  description:'Hlavní témata v jedné až dvou větách.',
  exam:{ scope:'topics', format:'písemná, 100 b, minimum 50 b', note:'Povolená kalkulačka.' },
  group:'control',                       // skupina, viz níže
  study:{ level:'bc', year:2, semester:'winter', kind:'required', state:true },   // nepovinné, viz níže
  tags:['regulace'],
  colors:{ acc:['#0a7d55','#2fbf8a'] },   // nepovinné
  updated:'2026-12'
});
```

- **`group`** – skupina předmětu: `'industrial-automation'` průmyslová automatizace, `'control'` řízení, `'vision'` počítačové vidění, `'measurement'` měření, `'robotics'` robotika (informatika a číslicové systémy patří pod počítačové vidění). Na dlaždici je to štítek za povinností a dá se podle ní hledat. Novou skupinu přidáš do `S.GROUPS` v `engine/core.js`.
- **`study`** – zařazení předmětu ve studiu. Každá položka je nepovinná, co nevíš, vynech:

  | Klíč | Hodnoty | Na dlaždici |
  |---|---|---|
  | `level` | `'bc'`, `'mgr'` | bakalářské / navazující magisterské studium (s ročníkem jako „Bc. 2. ročník“, „Ing. 1. ročník“ – navazující studium na FEKT končí titulem Ing.) |
  | `year` | `1`–`3` | 2. ročník |
  | `semester` | `'winter'`, `'summer'` | zimní / letní semestr |
  | `kind` | `'required'`, `'elective-required'`, `'elective'` | povinný / povinně volitelný / volitelný |
  | `state` | `true` | státnicový (zvýrazněný společnou červenou VUT) |

  Pořadí štítků na dlaždici: státnicový, stupeň a ročník (jeden štítek), povinnost, skupina, semestr a nakonec volné `tags`. Dá se podle nich hledat, i podle celého názvu stupně. `tags` jsou pro témata (regulace, databáze…), ne pro údaje ze `study` nebo `group`. Piš je malými písmeny – rozcestník každému štítku sám dá velké první písmeno. Neplatnou hodnotu ohlásí `engine/check.html`. Štítky na dlaždici zaberou nejvýš 2 řádky: moc dlouhý štítek skončí „…“, štítky, které se nevejdou, nahradí bublina „…“ a po najetí na ni (na mobilu po ťuknutí) se ukážou všechny pod sebou. Hledání na rozcestníku je najde všechny, i ty schované. Volných `tags` proto stačí pár hlavních témat.
- **Dlaždice na rozcestníku** má u všech předmětů stejnou kostru: kód, název, tlačítko, štítek rozsahu, text (pevně 7 řádků), řádek se statistikou drillu, štítky (`tags`) dole. Text = `exam.format`, `exam.note` a `description` pod sebou; co se do 7 řádků nevejde, skončí „…“. Piš je proto stručně: `format` = forma a body, `note` = jedna věc, kterou je dobré vědět (podmínky zápočtu a podobné detaily patří do příručky), `description` = jedna až dvě věty.
- **`exam.scope`** říká, co se ke zkoušce ví, a rozcestník podle toho ukáže štítek:
  - `'required'` – povinné minimum, penzum (kapitoly s penzem označ `data-req="1"` a vyplň `required` v `guide.js`);
  - `'topics'` – vyučující dal jen přibližné okruhy (sekci penza v příručce přejmenuj na „Okruhy ke zkoušce“, nebo ji vynech);
  - `'summary'` – rozsah není nijak určen, příručka je souhrn látky (sekci penza vynech, kapitoly označ `data-req="0"`).
- **`required: false`** – předmět nemá žádnou zvýrazněnou sadu (žádné penzum ani jiný smysluplný výběr): přepínač „Jen …“ v drillu, v kartičkách i v levém panelu zmizí a tečky u kapitol se nekreslí. Kapitoly pak mají `data-req="0"`. Zvýraznění nesmí znamenat „bylo v ukázkové zkoušce“.
- **`required`** (nepovinné) – název zvýrazněné sady témat (`required` v `guide.js`, kapitoly s `data-req="1"`). Výchozí je „Penzum“. Když předmět penzum nemá, ale chceš zvýraznit jiný výběr (třeba témata laboratoří), nech `exam.scope` podle skutečnosti a sadu pojmenuj tak, aby netvrdila víc, než vyučující řekli: `required: { name: 'Laboratoře', tag: 'laboratoř', dotTitle: 'téma z laboratoří' }`. `name` je nadpis a přepínač „Jen …“ v drillu i kartičkách, `tag` štítek u otázky a kartičky, `dotTitle` popisek tečky v seznamu kapitol. Slovo „penzum“ pak v příručce nepoužívej. Vzor: `subjects/mpc-pov/subject.js`.
- **`colors`** jsou nepovinné a výchozí stav (bez nich) je doporučený: červená VUT (`--acc`, hlavní zvýraznění) a modrá FEKT (`--acc2`, odkazy a tlačítka). Barva je buď jedna (`'#e4002b'`), nebo dvojice `[světlý režim, tmavý režim]`. Klíče: `acc`, `acc2`, `onAcc`, `onAcc2` (barva textu na akcentu), `bg`, `ink`, `mut`, `pan`, `pan2`, `line` (neutrální tóny). Neutrální tóny (namodrale černá v tmavém režimu) jsou společné a předmět je běžně nemění. Chceš-li předmět odlišit, nastav **oba** akcenty (`acc` i `acc2`) – jen s `acc` zůstanou tlačítka a přepínač Příručka/Drill výchozí modré – a zvol odstíny, které nemá žádný jiný předmět v `subjects/`. Když je akcent v tmavém režimu světlý, nastav k němu tmavý text (`onAcc` / `onAcc2`, např. `['#ffffff', '#10191e']`). Vzory: `subjects/mpc-aup/subject.js`, `subjects/mpc-pov/subject.js`. Ověř, že je text v obou režimech čitelný.
- **`texMacros`** (nepovinné) – vlastní makra pro vzorce, např. `{ '\\Kp': 'K_\\mathrm{p}' }`.

## Vzhled a režimy

- Celá studovna drží barvy VUT / FEKT a namodrale černé neutrální tóny z `engine/tokens.css`. Oficiální logo do repozitáře nedávej – jde o studentský projekt.
- První návštěva převezme **režim z prohlížeče** (`prefers-color-scheme`), po prvním kliknutí na přepínač platí volba návštěvníka. Přepínač (sluníčko / měsíc) a celá obrazovka jsou na rozcestníku vlevo dole, v okně předmětu a na stránce komponent dole v levém panelu. Volba režimu platí pro všechny předměty a stránky (`localStorage` klíč `studovna:theme`).
- **Výběr akcentů** v levém panelu nabízí původní barvy předmětu, společné palety a vlastní dvojici akcentů. Volba návštěvníka platí pro celou studovnu, barvy datových řad a neutrální tóny zůstávají společné. Palety a jejich zdůvodnění jsou v `engine/core.js`.
- **Přepnutí režimu nic nepřekresluje.** Grafy (`Studovna.plot`), schémata a výstupy ukázek mají barvy z CSS proměnných, takže se přebarví samy. Posluchač události `studovna:theme` piš jen pro kreslení do canvasu (`Studovna.color`); `Studovna.sim` to řeší sám a canvas mimo obrazovku překreslí, až k němu čtenář doscrolluje. Překreslování všech ukázek dlouhé příručky při kliknutí přepnutí viditelně zdržovalo.
- Tlačítko kamkoli stačí označit `data-theme-toggle` (režim) nebo `data-fs-toggle` (celá obrazovka) – ikonku a funkci doplní `engine/core.js`. Stránka bez přepínače si ho vytvoří sama vpravo dole.
- Předmět se z rozcestníku otevírá na stejné stránce (`index.html#<id>`), aby celá obrazovka vydržela návrat na výběr; `subject.html?p=<id>` funguje i samostatně.
- Levý panel (okno předmětu, stránka komponent) a vodorovná lišta (samostatná příručka) se plní ze seznamu kapitol `nav.sec` – ručně se nic nepíše.
- Typ stránky určuje `<html data-page="hub|shell|guide|drill|check|components">` – podle něj se skládá titulek.

## Konvence obsahu: vzorce, grafy, kód, obrázky, simulace

**Závazný vzor komponent je stránka [`engine/components.html`](engine/components.html)** – živé ukázky všech komponent a kód ke zkopírování. Nepiš vlastní řešení toho, co tam už je (vlastní knihovny na grafy, jiné zvýrazňování kódu, obrázky vzorců…), ať všechny předměty vypadají a fungují stejně.

| Potřebuju | Použij |
|---|---|
| vzorec | `\( … \)` v řádku, `\[ … \]` samostatně (KaTeX); jednodolarové `$` ne |
| definice, věta, příklad, upozornění | `<div class="box def" data-t="…">` (dále `theorem`, `example`, `warning`, `tip`, `note`) |
| odvození | `<details class="deriv">` + `<ol class="steps">` |
| tabulka vzorců | `<table class="formulas">` |
| kód | `<pre><code class="language-python" data-file="…">` (c, cpp, csharp, matlab, st…) |
| fotka, obrázek | `<figure class="fig">` + `<figcaption>` se zdrojem; soubory v `subjects/<id>/img/` |
| regulační smyčka, toky signálů, schéma jako v Simulinku | `Studovna.blocks` (nebo `data-blocks`): blok, součet, rozbočení + integrátor, derivace, přenos, zesílení, saturace, necitlivost, relé, skok, konstanta, osciloskop, násobení, zpoždění, ZOH, převodník A/D a D/A |
| logické signály, PLC, hodiny, třetí stav | `Studovna.wave` (nebo `data-wave`): `0`/`1`/`x`/`z`, sběrnice `=`, hodiny `p`/`n`, svislé značky `marks` |
| logická hradla | `<svg class="sch">` + `<use href="#sch-nand">` (ANSI) nebo `#sch-nand-iec` (IEC), stejné vývody; 3 a 4 vstupy `sch-and3`…, negovaný vstup `sch-neg` |
| kombinační a sekvenční logické schéma (hradla, MUX, klopné obvody) | `Studovna.logic` (nebo `data-logic`), `style: 'ansi'` / `'iec'` – stejné zadání v obou stylech ; `sim: true` = simulace řízená událostmi (klikací vstupy, zpoždění hradel `d`, Krok / Spustit / Reset, hodinový vstup `clk` s impulsem, průběhy `trace`, zastavení kmitajícího obvodu) |
| Karnaughova mapa (2–5 proměnných, smyčky, don't care) | `Studovna.kmap` (nebo `data-kmap`) |
| stavový diagram (Mooreův, Mealyho automat) | `Studovna.fsm` (nebo `data-fsm`) |
| pravdivostní, přechodová, budicí tabulka | `<table class="truth">`, `th/td class="sep"` = čára mezi vstupy a výstupy, `tr.hi` zvýraznění |
| elektrické schéma (silové, ovládací, PLC) | `<svg class="sch">` + značky `<use href="#sch-no" x y>`, třídy `sch-*` |
| měřicí zapojení (voltmetr, ampérmetr, wattmetr, osciloskop, můstky) | `<svg class="sch">` + `sch-meter`, `sch-watt`, `sch-osc`, `sch-var`; vzory na stránce komponent |
| pneumatické schéma (válce, ventily, škrcení) | `<svg class="sch">` + značky `<use href="#pn-v52" x y>` (ISO 1219-1), vedení `sch-w` |
| P&ID, mechanika, ostatní | vlastní inline SVG s třídami `dg-*` |
| Bode, Nyquist, odezva, póly/nuly, GMK | `<div class="ctrl" data-plot="…">` nebo `Studovna.ctrl` |
| živé regulační grafy v časových konstantách (Bode s obrácenou osou fáze, Nyquist, hodograf, přechodovka), tažení nul a pólů | `Studovna.lti.plot` / `<div data-lti='{…}'>`, interaktivně `Studovna.sisotool` (obojí `engine/lti.js`) |
| stavový / fázový portrét systému 2. řádu, tažení počátečního stavu, časové průběhy vedle | `Studovna.phase` / `<div data-phase='{…}'>` (`engine/phase.js`, načti za `lti.js` a `sim.js`), v drillu `phaseFig({…})` |
| student má něco nakreslit a zkontrolovat (Bode, Nyquist, přechodovka, hodograf, body) | `Studovna.sketch`, v drillu otázka `DR(…)` |
| jiný graf (průběh funkce, body, model) | `Studovna.plot` – ne ručně kreslené SVG křivky |
| čárové (amplitudové) spektrum | `Studovna.plot`, každá čára je řada o dvou bodech (vzor na stránce komponent) |
| 2D simulace, robotika v rovině, krokování algoritmů (graf, mřížka, populace, hejno, shluky) | `Studovna.sim` (stav v proměnných, `A.paint()` po kroku; čtvercový svět s `side:true` = kresba vlevo, ovládání a texty vpravo v `A.side`) |
| 3D, manipulátory, souřadné systémy | `Studovna.view3d` + `Studovna.m3` (DH), plocha z = f(x, y) přes `g.surface` (hladké obarvení, vrstevnice) |
| posuvníky a kalkulačky | `Studovna.ui.controls`, čísla ve výsledcích jako hodnotový štítek `Studovna.nv(v, d, {sign, w})` (pevný počet míst a šířka, nic neodskakuje), v plátně a SVG `Studovna.num`, jinde `Studovna.fmt`. Posuvník spojité veličiny jede **spojitě** sám (`step` je jen krok šipek na klávesnici); počet, řád nebo index dostane `int: true`, spojitá veličina s celočíselným krokem a bez jednotky `int: false` |
| vědecká kalkulačka vedle příručky a drillu | Okno předmětu používá `Studovna.calculator`. Pro číselné otázky stačí běžné `NU(…)`. Tlačítko pro přenos výsledku se zobrazí samo a odpověď zkontroluje až student. |

Když komponenta chybí, rozšiř knihovnu, ne předmět (viz [Změny v enginu](#změny-v-enginu)). Jen čistě jednorázový obrázek patří do předmětu jako SVG s třídami `dg-*`.

Typografie: desetinná čárka (ve vzorci `0{,}5`), jednotky kolmo s mezerou (`\unit{rad/s}`), osy grafů „veličina [jednotka]“, vektory `\vb{x}`, matice `\mat{A}`, imaginární jednotka `\j`. Barvy jen přes tokeny (`var(--ink)`, `var(--c1)`…`var(--c6)`), souřadné osy x/y/z = červená/zelená/modrá. Obrázky jen vlastní nebo s vhodnou licencí, vždy `alt` a zdroj.

**Řízení:** obecný přenos značíme `F(p)` s Laplaceovou proměnnou `p` (ne `G(s)`): `F(p) = Y(p)/U(p)`, frekvenční přenos `F(jω)`, póly a nuly v rovině `p`. Členy smyčky rozliš indexem – `F_R(p)` regulátor, `F_S(p)` soustava. `Studovna.ctrl.tex()` i osy grafů (Bode, Nyquist, póly a nuly) to dodrží samy; u `tf` v Pythonu a MATLABu pojmenuj proměnnou `F`.

**Časy v řízení:** časová konstanta `T` (`T₁`, `T₂`…, setrvačný člen `K/(Tp + 1)`), dopravní zpoždění `τ` (`e^(−τp)`, u dopravníku `τ = l/v`), časové konstanty regulátoru `T_I`, `T_D`. Písmeno `τ` jinak pro čas nepoužívej (doba letu, integrační proměnná → `t`, `t′`); výjimkou je jiná veličina téhož písmene v oboru (moment v robotice, trajektorie v RL).

**Elektrická schémata** kresli vždy ze sdílené knihovny, ne vlastními čarami a lokálním CSS: `<svg class="sch">`, značky `<use href="#sch-…" x y>`, třídy `sch-*`. Přehled značek, jejich kotvy, vývody a otáčení jsou na [stránce komponent](engine/components.html#schemata).
- Značky jsou svislé: horní vývod v `x, y`, spodní o 40 níž. Tranzistory, operační zesilovače, transformátor a wattmetr mají kotvu jinde, viz stránka komponent.
- Vodiče `sch-w` (PE `sch-w pe`), uzly `sch-n`, přístroje a karty PLC `sch-f`. Označení podle EN 81346 (`-KM1`, `-F2`) třídou `sch-tag` vpravo od značky, svorky `sch-note`, křížové odkazy `sch-ref`, čísla sloupců `sch-col`.
- Napájení nahoře, návrat dole, kontakty v klidovém stavu.
- Zdroje jen značkami: nezávislé `sch-vsrc`, `sch-isrc`, `sch-acsrc` (kroužek), řízené `sch-dvsrc`, `sch-disrc` (kosočtverec). Vodorovně použij varianty `-h`, aby se − a ~ nepřetočily.
- Ke každému pojmenovanému napětí (zdroj, vstup, výstup, brána) patří šipka od + k −, ke každému proudu šipka na vodiči.
- Cívka jako indukčnost je `sch-ind`, `sch-coil` je cívka relé.

**Logická hradla** jsou ve dvou sadách se stejnými vývody: ANSI/IEEE 91 (`sch-and`…) a IEC 60617 (`sch-and-iec`…). V jednom předmětu používej jednu sadu. Celé schéma kresli přes `Studovna.logic`, kde se sada volí jen přes `style`. Kotva je vlevo na ose prostředního vstupu, vstupy na *x* = 0 po 20 (2 vstupy ∓10), výstup (60, 0), povolení třístavového budiče (30, −30). Ostatní je na [stránce komponent](engine/components.html#logika).

**Pneumatická schémata** se kreslí stejně, značkami `pn-…` v `<svg class="sch">`; kotvy a vývody jsou na stránce komponent. Ventil se kreslí v klidové poloze (přípoje u čtverce s pružinou), ovladač na pravé straně se zrcadlí `transform="scale(-1 1)"`. Vývody podle ISO 5599: 1 tlak, 2 a 4 výstupy, 3 a 5 odfuky.

**Bloková schémata** (`Studovna.blocks`) kresli jako v přednáškách FEKT (např. Teorie dynamických systémů, bloková algebra):
- **Jedna osa, pravidelné rozestupy.** Hlavní větev leží na jedné výšce `y`. Mezery mezi bloky jsou stejné a musí se do nich vejít popisek signálu. Bloky jednoho schématu mají automaticky stejnou velikost, takže je stačí rozmístit na pravidelnou mřížku.
- **Text uvnitř bloků stojatě.** Názvy, přenosové funkce i parametry uvnitř bloků piš bez kurzivy.
- **Zpětná vazba pod hlavní větví,** o jeden řádek níž (typicky +80 až +90), s blokem pod některým blokem hlavní větve nebo uprostřed smyčky. Vedení jsou jen vodorovná a svislá (`via`), rozbočení je tečka (`pt`).
- **Součtový člen** je ⊗. Odečítaný vstup má černou výseč na své straně, přičítaný nic (`sign: '−'` / `'+'`). Na schématech s více vstupy z různých stran to drží přehled bez znamének u šipek.
- **Názvy signálů** (`label` hrany) jsou nad čarou uprostřed úseku, s časem nebo bez něj, ale jednotně v celém schématu: `u(t)`, `y(t)`, nebo `u`, `y`. Vstup a výstup (`io`) mají název nad svou šipkou. Šipka vstupu začíná u levého okraje, výstup končí u pravého.
- **Symetrie:** smyčka je souměrná kolem hlavní větve, levý a pravý okraj mají stejnou rezervu a nic nepřečnívá z `viewBox`.

**Obrázky a popisky** (vlastní SVG, generované diagramy, grafy i simulace):
- **Text se vejde do tvaru** s okrajem aspoň 5 px. Box nebo elipsu dimenzuj podle nejdelšího popisku (v generátoru z délky textu, např. `rx = max(84, délka·3,7 + 14)`).
- **Popisek neleží na čáře ani na šipce.** Popisky vztahů (1 : N, Start, +/−) dej vedle spojnice nebo nad ni a mezi tvary s popiskem nech 50–60 px. Vnořené rámečky po 20 px.
- **Halo.** Popisek, který musí křížit čáru nebo křivku, dostane třídu `halo` (u grafů, blokových schémat a simulací je automaticky). Na jiném pozadí než `--bg` nastav `--halo`.
- **Nic mimo `viewBox`.** Raději ho zvětši, i do záporných souřadnic. Pozor na `text-anchor="middle"` u okraje.
- **Čáry navazují.** Konce počítej z geometrie tvaru, ne od oka. Části složených symbolů se mají překrývat, ne jen dotýkat v bodě.
- **Velikost.** Písmo aspoň 11 jednotek `viewBox`. Velká schémata (P&ID, elektro, stavové diagramy) mají `min-width` a na mobilu se posouvají, nezmenšují do nečitelna.

**3D tělesa:** renderer hloubkově testuje plochy, hrany, body i osy po pixelech, průhledné plochy skládá podle hloubky. `g.box()` kreslí obrysy samo (`c`, `w`), proto přes ně nepřidávej koplanární čáry. Plochu z = f(x, y) kresli přes `g.surface`, ne z jednotlivých políček. `bias` použij jen pro záměrné překrytí (záporné hodnoty kreslí navrch).

## Výklad a interaktivní ukázky

Cíl je pochopení předmětu, ne nasprtaná zkouška.

**Výklad**
- **Vlastními slovy a na vlastních příkladech.** Vysvětluj proč a jak, nekopíruj definice ze slajdů.
- **Nic dopředu.** Pojem, značka nebo metoda se vysvětlí dřív, než ji výklad nebo ukázka použije. Když to jinak nejde, stačí jedna věta a odkaz na kapitolu, kde se vykládá. Souhrnné tabulky plné názvů patří na konec. Nový příklad začni situací (co se děje, co měříš, co hledáš) a teprve pak rovnicí.
- **Méně slov.** Hlavní myšlenka, ukázka, postup v bodech, závěr. Definice, odvození, výjimky a látka mimo osnovu do `<details>`, ať se dá stránka přečíst nahrubo.
- **Žádné ukázkové ani zkušební testy.** Nepatří sem přepsané písemky, „ukázková zkouška“, otázky opsané z písemek ani režim „zkušební test“. Oficiální okruhy, které vyučující zveřejnil, uvést smíš. O zkoušce piš jen to, co stojí v podkladech.

**Ukázky**
- **Každý algoritmus nebo postup** (prohledávání, učení, filtr, optimalizace, transformace…) dostane ukázku, kterou jde krokovat nebo měnit posuvníky.
- **Ukaž, nevysvětluj.** Myšlenka má být vidět z ukázky samotné. Když interaktivní prvek potřebuje dlouhý text, aby se dal pochopit, je nejspíš špatně udělaný. Nepřidávej další odstavec, ale předělej ukázku: uber ovládání, popiš čáry přímo v obrázku, zvol lepší výchozí stav nebo ji rozděl na dvě.
- **Jedna ukázka = jedna myšlenka.** Před ni patří jedna až dvě věty (co se do soustavy pouští a co sledovat), za ni závěr. Co myšlence neslouží (pomocné veličiny, tabulky, posuvníky, vedlejší jevy), do ukázky nepatří.
- **Stav je vidět.** Zvýrazni aktuální prvek, u kroku napiš, co se změnilo a proč, barvy vysvětli legendou a po každé změně ovládání překresli i text. Výchozí stav dává smysl ještě před prvním klepnutím.
- **Srovnání ukaž najednou.** Několik málo variant (metody, druhy šumu) dej vedle sebe do malých grafů a pod každý verdikt. Přepínačem smí být jen podmínka, za které se srovnává, ne to, co se srovnává.
- **Náhodu neproklikávej** posuvníkem „číslo pokusu“. Ukaž typický průběh a pásmo z mnoha opakování. Verdikt nesmí záviset na jednom vylosovaném šumu.
- **Animace se nespouští sama.** Spustí ji čtenář tlačítkem Spustit / Pozastavit s pevnou šířkou, ideálně je u ní i Krok. Běží, jen když je na obrazovce.
- **Jen ovládání, které něco dělá.** Prvku, který pro zvolenou metodu nemá smysl, dej v `S.ui.controls` `when: v => …`.
- **Šířka.** Simulace má vyplnit šířku. Dlouhé texty (stav, legenda) patří do HTML pod ni nebo do `A.side`, ne do plátna. Čtvercový svět (rovina, shluky, hejno) dostane `side:true`, plochá křivka svět s poměrem stran asi 2 : 1 bez pevného `h`.
- **Spojitá veličina = spojitý posuvník.** `S.ui.controls` to dělá samo. Skokový je jen počet, řád, index a bity (`int:true`). Hodnotu z posuvníku nikdy nevypisuj syrovou a nepoužívej ji jako index pole bez zaokrouhlení.

**Grafy**
- **Spojité hladce, diskrétní schody.** Posloupnost vzorků (vzorkovaný signál, diskrétní model, rekurzivní odhad) kresli jako schody: `step:true` u řady ve `Studovna.plot`. Autokorelace zůstává sloupcová.
- **Osy se přizpůsobí datům.** Průběh musí být vidět při každém nastavení: měřítko počítej z dat, krátkou špičku ořízni a popiš. Co uživatel táhne, nesmí zmizet z obrazovky.

**Čísla, která se mění s ovládáním** (`S` = `Studovna`, `L` = `Studovna.lti`)**.** Když uživatel hýbe posuvníkem, mění se jen hodnoty. Slova, jejich pořadí, zalomení i poloha čísel zůstávají. Platí pro výsledkové řádky (`.out`, `.res`, cokoli s `aria-live`):
- Každé takové číslo je hodnotový štítek `S.nv(v, d, {sign, w})` (v předmětech `nv`); řádek se přiřazuje přes `innerHTML`. Hodnoty, které nejsou číslo (binární zápis, vektor), obal `<b class="nv">…</b>`. V plátně, SVG a maticích použij `S.num` (`nf`), totéž bez štítku.
- Obojí drží stejný počet desetinných míst, českou čárku, pravé minus `−` a nikdy `−0`. Veličina, která může být kladná i záporná, dostane `sign:true`. Číslo, které mění počet cifer, dostane `w` = počet znaků nejdelší hodnoty včetně znaménka.
- Verdikt stabilní / nestabilní (a podobné „jde / nejde“) vypisuj přes `S.verdict(ok, text)`: `true` zeleně, `false` červeně, `null` oranžově (na mezi). Póly uzavřené smyčky v rovině obarvi třídou `L.poleCls(r)`.
- Žádné části věty, které se objevují a mizí podle hodnoty. Dovětek, který platí jen někdy, patří do samostatného řádku nebo pod ukázku. Chybějící hodnotu (`–`) doplň na stejnou šířku.
- Pořadí hodnot drž stejné jako v obrázku nebo vzorci. Engine výšku krátkého výsledku jen zvětšuje, ale nespoléhej na to místo pevné struktury.

## Příručka (`guide.html`)

Každá kapitola má stejnou kostru (viz šablona):

- `<section id="…" class="band" data-req="1|0">` – `data-req="1"`, když kapitola obsahuje penzum nebo jinou zvýrazněnou sadu. Studenti podle toho třídí, označ ji proto vždy;
- řádek s odznakem `<span class="req">Penzum</span>` (nebo `noreq` pro „mimo penzum“) a **zdroji**. Předmět s `required: false` má jen zdroje;
- `<h2>` jako tvrzení („ISA-88: dávkové řízení oddělí recepturu od zařízení“), ne jen název tématu;
- **Hlavní myšlenka** (`.big idea`) – jedna až dvě věty a pod nimi `<dl>` se dvěma až čtyřmi dvojicemi pojem – vysvětlení, např. Problém / Nápad / Cena;
- výklad a ukázky. Kde se to hodí, karty Z čeho se skládá / Proč / Výhody a nevýhody (`.g3 .card`). Každý seznam výhod a nevýhod označ `.pros` a `.cons`, znaménka doplní engine;
- detaily v `<details>`;
- na konci **Co si odnést** (`<ul class="take">`, 2 až 4 krátké body; nadpis doplní engine).

Mimo kapitoly:

- úvodní hlavička `<header id="top">` – v panelu se z ní sama stane položka „Úvod“;
- seznam kapitol `nav.sec` (odkazy na `id` sekcí, `class="reql"` = kapitola s penzem) se ve studovně sám přenese do levého panelu a zvýrazňuje kapitolu, ve které čtenář právě je; v samostatně otevřené příručce je to vodorovná lišta.

Pravidla:

- **Kotvy jsou API.** `id` sekcí, podnadpisů a `<details>` používají odkazy z drillu, penza i otázek ke zkoušce. Piš je ASCII bez diakritiky (`id="fyz"`), unikátní a po zveřejnění je neměň. Odkaz na `<details>` ho sám rozbalí.
- Text, který se nemá podtrhávat slovníčkem, označ `data-no-gloss`; co nemá být v hledání (Ctrl+K), označ `data-no-search`. Hledání najde všechno ostatní samo – stačí, aby nadpisy a rozbalovací bloky měly `id`.
- Styly piš jen pro to, co je opravdu specifické pro předmět (`<style>` přímo před sekcí). Barvy vždy přes proměnné (`var(--acc)`, `var(--acc2)`, `var(--pan)`…), aby fungoval světlý i tmavý režim. Starší názvy `--red` a `--sl` dál fungují.
- Široké tabulky a schémata obal do `.scroll` / `.dia`, tabulky pro mobil dej třídu `stack`.
- Interaktivní prvky (kalkulačky, klikací schémata) piš do `guide.js` předmětu, do bloku `{ … }`.
- **Příručka se oživuje po kapitolách.** Hned po otevření se vysází kapitola, kterou čtenář čte (vzorce, slovníček, grafy, simulace), a studovna se ukáže; kapitoly poblíž obrazovky a zbytek se dopočítají na pozadí, když prohlížeč nemá co dělat (`Studovna.heat`, `engine/content.js`). Vlastní kreslení do canvasu nebo měření rozměrů v `guide.js` obal do `Studovna.whenHot(prvek, () => …)`. Místo čtení se ukládá jako kapitola + posun, proto musí mít každá kapitola `id`.

## Data příručky (`guide.js`)

```js
Studovna.guide={
  required:[ ['Skupina',[['Co musí student umět','kotva'], …]], … ],
  exam:[ ['Okruh',[['Okruh zveřejněný vyučujícím','kotva'], …]], … ],
  cardTopics:{ tema:'Název tématu' },
  cards:[ ['tema', 1 /*required*/, 'Otázka', 'Odpověď'], … ]
};
```

Sekce `#penzum`, `#otazky` a `#kviz` v `guide.html` se z těchto dat vykreslí samy.

## Otázky do drillu (`questions.js`)

Vzorce a grafy fungují i v otázkách: matematika v textu otázky, možností i vysvětlení (v JS řetězci zdvojená zpětná lomítka nebo ``String.raw`…` ``), čísla do vzorců přes `texn(x)`, graf k otázce přes `{ fig: plotFig('pz', '1', '1 2 5') }`. Výjimka: pravá strana otázek „přiřaď“ je v rozbalovacím seznamu, tam matematika nejde.

```js
add(téma, penzum 0/1, váha, 'kotva', ()=>otázka)
```

- **téma** – klíč z `topics({...})`; ve studovně se témata zobrazí **v levém panelu** jako u ostatních předmětů. Drill nemá žádné vlastní ovládání: nepřidávej do stránky drillu další tlačítka, záložky, režimy ani skripty (`Studovna.load` v `questions.js`) – vše jde přes `add(...)`;
- **váha** – jak často se typ objevuje (1 málo … 5 často); drill navíc sám tlumí opakování stejného typu krátce po sobě;
- **kotva** – kam vede odkaz „Výklad v příručce“, její název doplň do `sections({...})`;
- generátor se volá pokaždé znovu – **losuj** položky, čísla i pořadí.

Stavebnice (`engine/drill-api.js`):

| Funkce | Typ otázky |
|---|---|
| `S(otázka, správně, [špatné…], vysvětlení)` | vyber jednu, vylosuje 3 špatné; `správně` může být i seznam rovnocenných odpovědí (ukáže se jedna) |
| `SA(otázka, správně, [všechny možnosti], vysvětlení, {keep:true})` | vyber jednu ze všech možností (`keep` = neměnit pořadí) |
| `M(otázka, [správné], [špatné], vysvětlení, {n:5, must:[…]})` | vyber více; s `n` ukáže jen n možností z poolů (některé správné může vynechat, `must` = vždy ukázat) |
| `TF(tvrzení, true/false, vysvětlení)`, `tfPool([[tvrzení, 1/0, vysvětlení], …])` | pravda / nepravda |
| `MT(otázka, [[levá, pravá], …], vysvětlení, [navíc])` | přiřaď |
| `OR(otázka, [položky ve správném pořadí], vysvětlení)` | seřaď |
| `NU(otázka, výsledek, tolerance, jednotka, postup)` | výpočet; běžné chyby (znaménko, radiány, dB, řád) pozná drill sám |
| `TB(otázka, [hlavička…], [[popisek, {v, tol}, …], …], postup)` | tabulka k doplnění – víc souvisejících čísel najednou (body Bodeho grafu, všechny konstanty regulátoru); text místo `{v, tol}` je zadaná buňka |
| `DR(zadání, sketch, vysvětlení)` | nakresli do grafu – `sketch` je specifikace `Studovna.sketch` (osy, zadané křivky, `target` s tolerancí a klíčovými body); hodnotí se tvar, ne přesnost na decibel; `mode:'poly'` = lomená čára z naklikaných bodů (asymptoty) |
| `cls(pool, kategorie, otázka(x), vysvětlení(p))` | zařazení do kategorií – střídá „vyber“ a „přiřaď“ |

Pomocné funkce: `mtx(matice, desetinná místa)` vysází matici (KaTeX, čísla na středu buněk, minus je jen přidané vedle a nic neposune) – použij ji v matematice: `` `…výřez F?\\[ M=${mtx(m)},\\qquad F=${mtx(f)} \\]` ``, `R(n)` náhodné celé 0…n-1, `pick`, `shuf`, `sample(pole, n)`, `uniq`, `fmt(číslo, desetinná místa)` (česká čárka), `esc` (escapování textu), `svg(vnitřek, viewBox, šířka)` pro obrázek k otázce (předává se jako `{fig: …}` v posledním parametru), `ltiFig(spec)` pro graf z `Studovna.lti` (např. Bode, ze kterého se odečítá fázová bezpečnost).

Zásady dobrých otázek:

- **Variabilita**: generátor se volá pokaždé znovu. Losuj položky, čísla i pořadí, ať jeden typ umí desítky různých zadání.
- **Přebytek možností**: u výběrových otázek dej správných i špatných možností víc, než se zobrazí, aby se opakovaná otázka nedala zapamatovat. Vynechat smíš jen správnou odpověď, která není to hlavní, na co se otázka ptá; zásadní dej do `must`.
- **Otázka si vystačí sama**: vyřeší ji i někdo, kdo obor zná, ale tenhle předmět nestudoval. Žádné „jako v přednášce“; zvláštní značení, orientaci os nebo název metody popiš v zadání, nebo ukaž na obrázku.
- **Žádné dosazovačky**: výpočet typu „správně 87 z 140, jaká je přesnost?“ nic nenaučí. Přidej další věrohodná čísla, ze kterých musí student vybrat ta správná (trénovací vs. testovací sada, obvod i plocha obalu…), a ve vysvětlení řekni, proč se ostatní nepoužijí. Vzorec do zadání nepiš, stačí postrčení (název metody, nutná konstanta).
- **Celý výpočet místo jednoho vzorce**: když spolu čísla souvisí, dej je do jedné tabulky (`TB`), ne do tří otázek na jedno dosazení. Rozpoznávací otázky (pravda / nepravda, přiřaď) dostanou menší váhu než výpočty.
- **Počet**: aspoň **100 typů otázek** na předmět (číslo ukáže `engine/check.html`), pokud je z čeho se ptát. Každá podkapitola aspoň 2–3 typy ve dvou různých druzích, okruhy ke zkoušce, penzum a laboratoře aspoň 3–5 typů. Penzum má vyšší váhu.
- **Vysvětlení** u každé otázky; drill je k učení, ne k testování. U výpočtů rozumná tolerance a v postupu celý výpočet.
- **Špatné odpovědi** jsou věrohodné, stejného druhu a ze stejného tématu jako správná.
- **Matice a masky jako matice**, ne `[−1 0 1; −2 0 2; …]` v textu: pojmenuj je (maska M, výřez F) a vysázej pod otázku přes `mtx()`.
- **V buňkách drž obsah vycentrovaný a zarovnávej znaménka** (příručka i drill). V každém sloupci, kde některý člen začíná záporným znaménkem, přidej za každý člen neviditelné `\phantom{-}`; před nezáporné členy přidej další `\phantom{-}`. Platí pro čísla, zlomky i symboly, např. `\begin{bmatrix}\phantom{-}\frac{a}{b}\phantom{-}\\-\frac{b}{c}\phantom{-}\end{bmatrix}` nebo `\begin{bmatrix}\phantom{-}\cos\alpha\phantom{-}\\-\cos\alpha\phantom{-}\end{bmatrix}`. V drillu to pro číselné matice a vektory dělá `mtx()` sama; u symbolických členů doplň `\phantom{-}` ručně.

## Slovníček (`glossary.js`)

```js
Studovna.glossary={ 'ERP':'Enterprise Resource Planning – …', … };
```

Klíč je přesný tvar v textu (rozlišují se velká písmena). Pro jiné pády přidej další klíč (`'procesní buňka'`, `'procesní buňky'`).

## Autorská práva

Do repozitáře **nedávej** skripta, slajdy ani jiné cizí materiály (PDF, kopírované texty, obrázky). Vlastní podklady si můžeš nechat ve složce `materials/` v kořeni repozitáře – git ji (i všechna PDF) ignoruje. Piš výtahy vlastními slovy a vlastní otázky; zdroje uváděj jménem. U kapitol doplněných mimo oficiální podklady to napiš do řádku se zdroji.

## Změny v enginu

Engine se má rozrůstat o to, co se hodí víc předmětům: chybějící značka do knihovny elektrotechnických značek (`SCH` v `engine/content.js`), nový typ bloku do `Studovna.blocks`, nový druh obrázku jako obecná komponenta `Studovna.<nazev>(host, spec)`. Nejdřív zkontroluj stránku komponent: nová volba u existující komponenty má přednost před novou komponentou. Nikdy sem nepatří výjimky, styly ani hacky kvůli jednomu předmětu.

- **Značka:** svisle, vývody v 0 a 40, barvy jen z `<use>`.
- **Typ bloku:** rozměr v `box()`, kreslení, případně ikona v `ICON`.
- **Nový druh obrázku** (ustálený zápis, třeba Petriho síť nebo ladder): data v objektu a `data-<nazev>` s JSON pro použití bez skriptu, barvy jen z tokenů, oba režimy, halo u popisků, popis v hlavičkovém komentáři souboru.

Ke každému doplnění patří řádek v tabulce komponent výše a ukázka na stránce komponent – ta se generuje z `tools/build_components.py` (`python tools/build_components.py`), `engine/components.html` ručně neupravuj.

- Musí fungovat pro všechny předměty – po změně spusť `engine/check.html` a projdi studovnu u každého předmětu, který má obsah (`status` `done` nebo `wip`), a porovnej, že se jeho obrázky nezměnily. Prázdné kostry kontrolovat nemusíš.
- Neměň klíče úložiště (`studovna:<id>:…`) a tvar uložených dat bez převodu starých dat – uživatelé by přišli o pokrok.
- Neměň zprávy mezi studovnou a stránkami (`studovna: 'goto' | 'open' | 'search' | 'theme' | 'toc' | 'tocActive' | 'topics' | 'topic'`, mezi rozcestníkem a předmětem `'home' | 'title' | 'fs' | 'fsState'`) bez úpravy obou stran.

## Git

- **Subject commitu** anglicky, `oblast: co` (např. `mpc-pov: fix lens diagram`), ideálně do 50 znaků, nejvýš 72. Podrobnosti do těla po prázdném řádku.
- **Změny enginu** (značka, typ bloku, komponenta) vždy v samostatném commitu `engine: …`, odděleně od obsahu předmětu.
- **Správce repozitáře** pushuje rovnou do `main`, tím se web zveřejní. **Ostatní** posílají pull request z vlastní větve; změny enginu v samostatném PR.
- V commitu nesmí být nic z `materials/`, PDF ani cizí obrázky.

## Kontrola před odevzdáním

Tyhle chyby se v hotových předmětech opravdu objevily. Nestačí, že kód vypadá správně: **otevři stránku, hýbej s ní a dívej se.** U malé úpravy projdi jen to, čeho se týká.

1. **`engine/check.html?p=<id>`** přes lokální server (`python -m http.server 8000`) musí být celé zelené. Kontroluje otázky, kotvy, vzorce, `alt` u obrázků, jazyk u kódu, metadata a popisky, které se překrývají nebo vyčnívají.
2. **`tools/ui_sweep.js`** (návod je v hlavičce) na šířce 1300 a 390 px. Najde přečnívání, změny výšky, NaN a −0, nezarovnané grafy, nevysázené vzorce a znaky mimo písmo. Nález je upozornění, podívej se na místo. Změna výšky u posuvníku je chyba vždy, u výběrového pole jen tehdy, když se tím nemění sada ovládání.
3. **Studovna `subject.html?p=<id>`** ve světlém i tmavém režimu, na počítači i mobilu. Levý panel ukazuje kapitoly (v drillu témata), hledání (Ctrl+K) je najde, odkaz „Výklad v příručce“ vede na správné místo.
4. **Rozcestník** ukazuje předmět se správným štítkem rozsahu zkoušky.
5. Zbytek žádný skript nepozná:

**Ukázky: krajní polohy a každá volba**
- [ ] **Ukázku pochopíš bez dlouhého textu.** Zakryj odstavec pod ní a zkus říct, co ukazuje.
- [ ] **Bod sedí na křivce a je vidět** v celém rozsahu. Neořezávej jeho hodnotu na hranu grafu (`Math.min(y, max)`), místo toho roztáhni osu.
- [ ] **Skok je svislý** (samostatná čára), ne šikmá spojnice dvou vzorků, a text říká, proč vznikne.
- [ ] **Výpis nesmí být v rozporu sám se sebou** (čas kratší než „nejkratší možný“) ani s obrázkem, legendou nebo barvou.
- [ ] **Graf ukazuje, co se opravdu děje.** Hodnotu, která se rychle přepíná, nekresli jako stálou.
- [ ] **Prvek s `when` dej na konec**, ať se při schování nepřeskládají ostatní. Po resetu nezůstávají stopy předchozího běhu.
- [ ] **Každý posuvník přes celý rozsah:** štítky ani text za nimi se nehýbou, výška stránky se nemění.
- [ ] **Výchozí stav ukazuje to hlavní** a příklad dokazuje, co text tvrdí. Když text slibuje, že něčím jde hýbat, musí to jít.
- [ ] **Jen posuvníky, které jsou k pochopení potřeba**, a každé písmeno na nich je vysvětlené nad ukázkou.

**Grafy vedle sebe a pod sebou**
- [ ] Rámy vedle sebe mají stejnou šířku, horní i dolní hranu. Pod sebou mají stejný levý okraj (`ml` u `Studovna.lti.LP` a `Studovna.phase`, `left` u `Studovna.plot`).
- [ ] Křivka vede přes celý graf a každá čára je v legendě.

**Obrázky**
- [ ] Každý obrázek si prohlédni zvětšený, v obou režimech a v úzkém okně: text v tvarech, nic na čarách, čáry navazují. Popisek na čáře `check.html` nepozná.

**3D**
- [ ] Otoč každou scénou dokola, shora i zdola. Nic neproblikává, neprosvítá, není uříznuté a průhlednost ani barva se nemění skokem.

**Vzorce a text**
- [ ] Horní a dolní indexy patří do vzorce, případně `<sup>`/`<sub>`. Znaky ᵀ, ₑ, ᵢ se kreslí cizím písmem. Bývají ve shrnutích, kartičkách a popiscích os.
- [ ] Značky `<sub>` a vzorce fungují jen tam, kde se text vkládá jako HTML. Do `textContent`, `<option>`, `data-*` a tvrzení v drillu `<sub>` nepiš, zobrazí se jako kód.
- [ ] Minus v matici neposouvá čísla (`\phantom{-}`) a související matice pod sebou mají zarovnané sloupce.
- [ ] Zlomky se nedotýkají zlomků na sousedním řádku.

**Mobil (360 a 390 px)**
- [ ] **Přečnívání není vidět**, protože ho `body` ořízne. Vzorec nesmí končit uprostřed. Dlouhý zlomek rozepiš na čitatele a jmenovatele, dlouhý řádek tabulky rozděl.
- [ ] **Tažení zkoušej dotykem, ne myší.** Bod se chytí napoprvé, stránka se přitom neposouvá a mimo bod se přes graf posouvat dá.
- [ ] **Při tažení nevyměňuj prvek, na kterém leží prst** (`replaceChildren`, `innerHTML`), jen mu měň atributy. Prohlížeč jinak tažení ukončí a začne posouvat stránku.
- [ ] Safari se chová jinak než Chrome. Když ho nemáš, napiš uživateli, co má na telefonu ověřit.

**Drill**
- [ ] Vylosuj každý typ aspoň desetkrát: žádná nulová zadání, dvě stejné možnosti ani „1x“.
- [ ] Zadání neprozrazuje odpověď a kreslení není jen obkreslení popisu.
- [ ] U kreslení vyzkoušej, že správná kresba projde a typická chyba (třeba obkreslené zadání) neprojde.

**Slovníček a odkazy**
- [ ] Jedna zkratka nemá dva významy (PD = regulátor i pozitivně definitní). Výjimku obal do `<span data-no-gloss>`.
- [ ] Po každé větší úpravě textu doplň nové pojmy a vyhoď ty, které už v textu nejsou.
- [ ] Každý odkaz proklikni, i ten do zavřeného `<details>`.
