# Pokyny pro AI agenty (Claude Code, Codex, Copilot, Cursor…)

Tady je mapa repozitáře, postup a kdy je hotovo. Pravidla pro obsah, ukázky, obrázky a drill jsou jen v [CONTRIBUTING.md](CONTRIBUTING.md) a jsou závazná. Nové obecné pravidlo zapiš tam, a jen na jedno místo.

## Co je tohle za projekt

Statický web bez buildu (čisté HTML/CSS/JS, funguje z disku i na GitHub Pages). Rozcestník předmětů → u každého **příručka** (výklad, penzum, otázky ke zkoušce, kartičky, slovníček) a **drill** (náhodně generované otázky). Princip: **engine = jak to funguje, předmět = co se učí.**

```
index.html, subject.html      rozcestník, okno předmětu (příručka + drill)
engine/                       společný kód
  components.html             živé ukázky komponent; generuje se, neupravuj ručně
  check.html?p=<id>           automatická kontrola předmětu
subjects/registry.js          seznam předmětů na rozcestníku
subjects/<id>/                subject.js, guide.html, guide.js, questions.js, glossary.js
templates/new-subject/        šablona předmětu
tools/new_subject.py          založí předmět ze šablony a zapíše ho do registru
tools/build_components.py     vygeneruje engine/components.html
tools/pdf_to_text.py          převede PDF z materials/<id>/ na text
tools/ui_sweep.js             projede posuvníky a volby v příručce a vypíše vizuální chyby
materials/<id>/               podklady uživatele; git je ignoruje, nikdy je necommituj
```

## Vždy platí

- **Jazyk:** kód, soubory, identifikátory a komentáře anglicky, obsah a dokumentace česky. Kotvy a klíče témat v drillu česky bez diakritiky.
- **Rozsah:** měň jen předmět nebo funkci, o kterou jde. Když uživatel chce jen posoudit nebo vysvětlit, neměň nic.
- **Engine** neměň kvůli jednomu předmětu. Obecné doplnění (značka, typ bloku, druh obrázku) do něj patří. Uživateli řekni, kterých dalších předmětů se změna týká.
- **Neměň po zveřejnění** kotvy, id předmětu ani klíče úložiště. Uživatelé by přišli o odkazy a pokrok. Nové kotvy přidávat můžeš.
- **Fakta** ber z podkladů. O zkoušce netvrď nic, co v nich nestojí.
- **Git:** necommituj a nepushuj, pokud o to uživatel výslovně nepožádá. Po každé várce úprav mu dej hotové příkazy `git add` a `git commit` pro všechny změněné soubory, rozdělené podle toho, co patří k sobě. Engine vždy zvlášť. Podoba zpráv: CONTRIBUTING → Git.

## Co číst

| Úkol | V CONTRIBUTING.md | Dál |
|---|---|---|
| malá oprava | jen oddíl, kterého se týká | v souborech předmětu vyhledej konkrétní místo |
| nová kapitola nebo ukázka | Konvence obsahu, Výklad a interaktivní ukázky, Příručka | příslušná část `engine/components.html` |
| otázky do drillu | Otázky do drillu | `engine/drill-api.js` |
| nový předmět | celé | `templates/new-subject/` (všech 5 souborů), `engine/drill-api.js` |
| změna enginu | Vzhled a režimy, Změny v enginu | hlavičkový komentář souboru, `tools/build_components.py` |

- Každou práci ukonči oddílem **Kontrola před odevzdáním**.
- Popis komponent je v hlavičkách souborů: `content.js` (vzorce, kód, obrázky, schémata), `plot.js` (grafy, teorie řízení), `lti.js` (živé regulační grafy, kreslení), `phase.js` (stavové portréty), `sim.js` (simulace, 3D).
- Jako vzor prohledávej `subjects/bpc-rr2/` nebo `subjects/mpc-mid/` (kapitoly, ukázky) a `subjects/mpc-aup/` (penzum, okruhy).
- Celé nečti `engine/vendor/`, `engine/components.html` ani `guide.html`, `guide.js` a `questions.js` hotových předmětů. Mají stovky kB, hledej v nich (grep). Vnitřek enginu čti, jen když ho měníš.

## Nový předmět

1. **Zeptej se najednou na to, co chybí:**
   - kód, název a id složky (malá písmena, číslice, pomlčky),
   - forma zkoušky, body, minimum a co je o rozsahu známo (`exam.scope`),
   - kde jsou podklady, co pokrýt, do jaké hloubky a co je penzum,
   - jestli chce zatím jen kostru (CONTRIBUTING → Rozpracovaný předmět; pak odpadají kroky 3–5),
   - jestli chce vlastní barvy.
2. **Založ ho:** `python tools/new_subject.py <id> "<KÓD>" "<Název>"` a vyplň `subject.js`. Co nevíš jistě, vynech.
3. **Převeď podklady:** `python tools/pdf_to_text.py <id>` uloží text do `materials/<id>/text/` se značkami stran. Potřebuje `pdftotext` nebo `pip install pypdf`. Dál pracuj s textem, PDF otevírej jen kvůli obrázkům. Strany „bez textu (sken?)“ uživateli vyjmenuj a zeptej se, jestli je číst.
   Podklady mohou být volně i v podsložkách. Projdi všechno a nepřesouvej to. Začni souborem `poznamky.md` (priority uživatele), pokud tam je, a otázkami ke zkoušce.
4. **Navrhni osnovu a nech ji schválit**, než začneš psát obsah: kapitoly, jejich kotvy, co je penzum a které podklady ke které kapitole patří. Ulož ji do `materials/<id>/plan.md`.
5. **Piš po kapitolách:** příručka, data v `guide.js`, slovníček, drill. U velkého předmětu jedna kapitola = jedna konverzace. Po dokončení ji v `plan.md` odškrtni a zapiš, co zbývá, ať další agent naváže.
6. **Ověř a shrň**, co vzniklo a co má uživatel zkontrolovat věcně.

## Hotovo

- [ ] Prošla **Kontrola před odevzdáním** z CONTRIBUTING.md, u malé úpravy ta její část, které se týká.
- [ ] Co ověřit nešlo (třeba Safari nebo dotyk na telefonu), je uživateli řečené.
- [ ] U kostry: panel ukazuje „Úvod“, drill hlásí, že otázky zatím nejsou, a zdroje říkají, že obsah není zpracovaný.
- [ ] Uživatel má příkazy ke commitu a není v nich nic z `materials/`, PDF ani cizí obrázky.
