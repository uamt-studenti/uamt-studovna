Studovna.guide={
required:[],
exam:[
 ['Spolehlivost a vzdálenost',[
  ["Jak se liší kategorie B, 1, 2, 3 a 4 podle ISO 13849-1?", "pl-kategorie", "<p>Kategorie podle ISO 13849-1 popisuje architekturu a <b>chování při poruše</b>.</p><ul><li><b>B.</b> Základní bezpečnostní zásady. Jediná porucha může vyřadit funkci.</li><li><b>1.</b> Osvědčené součásti a zásady snižují pravděpodobnost poruchy. I zde může jedna porucha stačit ke ztrátě funkce.</li><li><b>2.</b> Funkci pravidelně kontroluje test. Mezi testy může zůstat porucha skrytá.</li><li><b>3.</b> Jedna porucha funkci nevyřadí. Více nezjištěných poruch už může.</li><li><b>4.</b> Jedna porucha funkci nevyřadí. Musí se včas zjistit, nebo musí funkce odolat i hromadění nezjištěných poruch.</li></ul>", "Když se svaří hlavní kontakt jednoho ze dvou sériových stykačů, druhý může motor odpojit. Pro určení kategorie ještě zjisti, jak se závada odhalí a co se stane při další poruše."],
  ["Co vyjadřuje diagnostické pokrytí a jak se určí?", "pl-diagnostika", "<p><b>DC</b> je podíl intenzity odhalených nebezpečných poruch na intenzitě všech nebezpečných poruch. Bezpečné poruchy do jmenovatele nepatří. Při výpočtu \\(DC_{\\mathrm{avg}}\\) vážíš pokrytí prvků jejich intenzitami nebezpečných poruch.</p>", "Prvky s DC 90 % a 60 % mají intenzity v poměru 3 ku 1. Vážený průměr je (3 × 90 + 60) / 4 = 82,5 %. Jde o nízké pokrytí."],
  ["Co určuje požadovanou a dosaženou úroveň PL?", "pl-uroven", "<p><b>Požadovanou PLr</b> odvodíš z rizika. V grafu posuzuješ závažnost zranění S, četnost a dobu vystavení F a možnost vyhnutí P. <b>Dosaženou PL</b> určuje kategorie, spolehlivost kanálů \\(MTTF_d\\), diagnostika \\(DC_{\\mathrm{avg}}\\) a opatření proti společné příčině poruch CCF. Ověř také systematické poruchy a software.</p>", "Je-li požadavek PLr d a celý řetězec dosáhne PL c, požadavek nesplní. Ani relé s PL e samo o sobě výsledek nezaručí."],
  ["Co vyjadřuje SIL a co omezuje dosažitelnou úroveň?", "sil", "<p><b>SIL</b> vyjadřuje integritu bezpečnostní funkce. Pro stroje pracuje IEC 62061 s úrovněmi 1 až 3. Z rizika určíš požadavek. U návrhu ověříš nebezpečná selhání za hodinu, architekturu každého subsystému a opatření proti systematickým chybám.</p>", "Součet příspěvků \\(4 \\cdot 10^{-8}\\) za hodinu vychází v pásmu SIL 3. Pokud výstupní část připouští nejvýše SIL 2, celá funkce se nad SIL 2 nedostane."],
  ["Kdy a jak se počítá bezpečná vzdálenost?", "vzdalenost", "<p>Když člověk může po detekci pokračovat k nebezpečnému místu, musí zařízení získat čas na zastavení. Pro uvažovaný přístup podle ISO 13855:2024 použij <b>\\(S = K\\,T + D_{\\mathrm{DS}} + Z\\)</b>. K je rychlost přiblížení, T celá doba do bezpečného stavu, D<sub>DS</sub> zohledňuje dosah a Z další přídavky.</p>", "Při 1 600 mm/s a době 0,35 s urazí ruka 560 mm. S přídavky 100 a 40 mm vychází 700 mm. U jiné geometrie musíš znovu prověřit přístup přes pole i skrz něj."]
 ]],
 ['Rizika a bezpečnostní funkce',[
  ["Co obsahuje posouzení rizik a jak lze riziko odhadnout?", "posouzeni", "<p>Podle ISO 12100 nejprve <b>vymez stroj</b>, jeho účel, režimy a předvídatelné nesprávné použití. Pro jednotlivé činnosti najdi nebezpečí. Odhadni závažnost újmy a pravděpodobnost jejího vzniku, například pomocí matice nebo grafu. Rozhodni, zda je nutné riziko snížit, a po změně posouzení zopakuj.</p>", "Při odstraňování zaseknutého kusu sahá pracovník mezi válce. Popiš možnost vtažení, četnost zásahů a šanci uniknout. Po úpravě podávání ověř, zda ještě musí sahat dovnitř."],
  ["Jaké povinnosti má výrobce před uvedením stroje na trh EU?", "vyrobce", "<p>Výrobce vymezí výrobek a příslušné předpisy, posoudí rizika, zapracuje ochranná opatření a doloží splnění požadavků. Připraví <b>technickou dokumentaci a návod</b>, provede odpovídající postup posouzení shody, vystaví prohlášení a připojí označení CE.</p>", "Výrobce balicí linky musí posoudit i místo, kde podavač předává výrobek svářečce. Prohlášení obou dodavatelů nepokrývají nově vzniklé místo sevření."],
  ["Za co odpovídá provozovatel stroje v EU a v ČR?", "zamestnavatel", "<p>Zaměstnavatel musí zvolit <b>vybavení vhodné pro danou práci</b>, zajistit bezpečnou instalaci, školení, údržbu a kontroly. Směrnice 2009/104/ES stanoví minimální požadavky na používání pracovních zařízení. V ČR upravuje podmínky provozu zejména NV č. 378/2001 Sb.</p>", "Po přestěhování stroje může nová stěna omezit únikovou cestu nebo výhled při resetu. Provozovatel musí posoudit nové pracoviště, i když se konstrukce stroje nezměnila."],
  ["Jaké kategorie zastavení rozlišuje IEC 60204-1?", "zastaveni", "<p>Rozhoduje způsob zastavení a stav napájení pohonů po zastavení.</p><ul><li><b>Kategorie 0.</b> Energie se odebere okamžitě. Pohyb může dobíhat.</li><li><b>Kategorie 1.</b> Pohon řízeně zabrzdí a po zastavení se mu odebere energie.</li><li><b>Kategorie 2.</b> Pohon řízeně zabrzdí a energie mu zůstane.</li></ul>", "Vřeteno by po vypnutí dlouho dobíhalo. Jestliže pohon nejprve řízeně zabrzdí a po zastavení se mu odebere energie, jde o kategorii 1."],
  ["Z jakých prvků se skládá bezpečnostní funkce?", "retezec", "<p>U každé části popiš, jak se podílí na dosažení bezpečného stavu.</p><ul><li><b>Vstup.</b> Snímač rozpozná podnět a předá signál.</li><li><b>Logika.</b> Řídicí část vyhodnotí signály a vydá povel.</li><li><b>Výstup.</b> Akční člen zasáhne do pohonu. Ověř dobu do bezpečného stavu i podmínky nového startu.</li></ul>", "Ruka přeruší světelnou závoru, bezpečnostní relé vyhodnotí oba kanály a stykače odpojí motor. U pásu ověř dobu do úplného klidu. Po uvolnění pole má v tomto návrhu následovat reset a samostatný start."]
 ]],
 ['Kryty a ochranná opatření',[
  ["Jak funguje nouzové zastavení a jaké má meze?", "nouzove-zastaveni", "<p><b>Nouzové zastavení</b> je doplňkové opatření podle ISO 13850. Jediným úkonem člověk vyvolá zastavení kategorie 0 nebo 1. Povel zůstane aktivní do úmyslného odblokování. Odblokování nesmí samo stroj spustit. Kryty a další ochrany jsou potřebné i tam, kde člověk nestihne reagovat.</p>", "Lankový spínač podél dopravníku umožní zastavit pás z více míst. U místa vtahování je přesto potřeba zabránit přístupu k válcům."],
  ["Kdy stačí blokování krytu a kdy je nutné jištění?", "blokovani", "<p><b>Blokování</b> brání spuštění při otevřeném krytu a při otevření vyvolá zastavení. Jestliže člověk dosáhne nebezpečí dřív, než pomine, musí <b>jištění</b> udržet kryt zavřený. Pro sledování polohy a jištění osob posuď bezpečnostní funkce samostatně. Vhodný řetězec může dosáhnout až PL e nebo SIL 3.</p>", "Po vypnutí odstředivky se buben dále točí. Zámek smí uvolnit víko až po spolehlivém potvrzení bezpečného stavu."],
  ["Kdy zvolit pevný kryt, pohyblivý kryt nebo závoru?", "volba-krytu", "<p>Rozhoduje četnost přístupu, doběh a povaha nebezpečí.</p><ul><li><b>Pevný kryt.</b> Hodí se k místu s občasnou údržbou.</li><li><b>Pohyblivý kryt s blokováním.</b> Umožňuje pravidelný vstup. Při dlouhém doběhu zvaž jištění.</li><li><b>Optická závora.</b> Usnadní časté zakládání, pokud lze stroj zastavit včas. Nezadrží letící úlomky.</li></ul>", "Řemenový převod zakryješ pevným krytem. Pro obrábění s odletujícími třískami zvolíš u zakládacích dveří mechanickou bariéru i při časté obsluze."],
  ["V jakém pořadí se snižuje riziko podle ISO 12100?", "tri-kroky", "<p>Po každé změně znovu posuď scénář i případná nová nebezpečí.</p><ul><li><b>1.</b> Uprav konstrukci, aby nebezpečí zaniklo nebo se zmenšilo.</li><li><b>2.</b> Přidej kryty, ochranná zařízení a doplňková opatření.</li><li><b>3.</b> Informuj uživatele o zbytkových rizicích.</li></ul>", "U podavače nejdřív odstraň místo sevření změnou geometrie. Zbývající přístup k převodu zakryj a v návodu popiš bezpečnou údržbu včetně zajištění energií."],
  ["Jak se rozlišují snímače polohy krytu?", "snimace-krytu", "<p>ISO 14119:2024 rozlišuje pět typů. Při výběru řeš možnost obejití, montáž, prostředí a údaje pro ověření spolehlivosti.</p><ul><li><b>Typ 1 a 2.</b> Mechanické působení, u typu 2 s kódovaným protikusem.</li><li><b>Typ 3 a 4.</b> Bezkontaktní princip, u typu 4 s kódovaným protikusem.</li><li><b>Typ 5.</b> Systém chyceného klíče podmiňuje další krok uvolněním klíče.</li></ul>", "Vačka působící na mechanický spínač odpovídá typu 1. Bezkontaktní čtečka s kódovaným protikusem RFID je typ 4. Samotné kódování dveře nezamyká."]
 ]],
 ['Dokumentace a shoda',[
  ["Co patří do technické dokumentace stroje?", "spis", "<p>Výrobce uchovává <b>důkazy o shodě</b>. Patří k nim popis stroje, výkresy a schémata, posouzení rizik, použité požadavky a normy, výpočty, výsledky zkoušek, návod a příslušná prohlášení. U série doloží i zachování shody ve výrobě.</p>", "U světelné závory spoj konkrétní scénář z posouzení rizik s výpočtem vzdálenosti, zapojením a protokolem o naměřeném doběhu. Tak lze volbu umístění přezkoumat."],
  ["Kdo a kdy vydává ES prohlášení o shodě a co obsahuje?", "prohlaseni", "<p>V režimu směrnice 2006/42/ES ho vystaví výrobce nebo jeho zplnomocněný zástupce <b>před uvedením na trh nebo do provozu</b>. Uvede identifikaci výrobce, stroje a osoby pověřené sestavením dokumentace, předpisy, případné normy a údaje o oznámeném subjektu, místo, datum a oprávněného podepisujícího.</p>", "U konkrétního lisu musí být z typu a výrobního čísla jasné, na který stroj se podpis vztahuje. Prohlášení k zabudovanému pohonu samo nepokrývá lis."],
  ["Co znamená harmonizace a jak se liší normy A, B a C?", "normy", "<p>Použití harmonizované normy je zpravidla dobrovolné. Odkaz zveřejněný v Úředním věstníku EU dává za uvedených podmínek předpoklad shody v rozsahu pokrytých požadavků.</p><ul><li><b>Typ A.</b> Obecné zásady a terminologie.</li><li><b>Typ B.</b> Společné bezpečnostní aspekty nebo ochranná zařízení.</li><li><b>Typ C.</b> Požadavky pro konkrétní skupinu strojů.</li></ul>", "ISO 12100 je norma typu A. Při návrhu konkrétního lisu hledej také příslušnou normu typu C a ověř, zda její citovaná edice pokrývá daný lis a nebezpečí."],
  ["Co je stroj a kdy jde o neúplné strojní zařízení?", "stroj", "<p>V základní definici jde o sestavu spojených částí, z nichž se alespoň jedna pohybuje, s pohonem nebo určenou k jeho doplnění, pro konkrétní použití. Pohon je jiný než přímo vynaložená lidská nebo zvířecí síla. <b>Neúplné zařízení</b> samo dané použití plnit nedokáže a je určeno k zabudování.</p>", "Samostatně použitelná pila bez potřebného krytu je vadně zabezpečený stroj. Chybějící ochrana z ní automaticky neudělá neúplné zařízení."],
  ["Jak spolu souvisejí směrnice, nařízení a prohlášení ES a EU?", "predpisy", "<p><b>Směrnici</b> členský stát provede do svého práva. Směrnici 2006/42/ES v ČR provádí NV č. 176/2008 Sb. V tomto režimu se vystavuje ES prohlášení. <b>Nařízení EU</b> je přímo použitelné. Nařízení (EU) 2023/1230 se obecně použije od 20. 1. 2027 a pracuje s EU prohlášením o shodě.</p>", "Při prvním uvedení nového stroje na trh EU v prosinci 2026 vycházíš obecně ze strojní směrnice. V únoru 2027 u nového stroje už vycházíš z nařízení."]
 ]],
 ['Elektro a robotická buňka',[
  ["Co je EMC a jak se prokazuje shoda?", "emc", "<p>Elektromagnetická kompatibilita zahrnuje <b>emise i odolnost</b>. Zařízení nesmí nepřijatelně rušit okolí a musí fungovat v určeném prostředí. Urči zdroj, cestu šíření a citlivý obvod. Opatření a výsledky posouzení včetně potřebných zkoušek dolož v technické dokumentaci.</p>", "Když při rozběhu měniče vypadává snímač, prověř souběh motorového a signálového kabelu, stínění a pospojování. Účinek změny ověř při stejném rozběhu."],
  ["Na co se vztahuje LVD a jak souvisí s bezpečností stroje?", "lvd", "<p>Směrnice 2014/35/EU pokrývá s výjimkami elektrická zařízení pro <b>50 až 1 000 V AC</b> nebo <b>75 až 1 500 V DC</b>. Řeší úraz proudem, teplo a další elektrická nebezpečí. U stroje v působnosti strojní směrnice se použijí bezpečnostní cíle LVD, postup posouzení elektrických rizik se řídí strojní směrnicí.</p>", "Samostatně prodávaný napájecí zdroj může spadat pod LVD. Napájení hotového stroje ze sítě 400 V samo neznamená, že se na celý stroj samostatně vztahuje i LVD."],
  ["K čemu slouží ochranný obvod podle EN 60204-1?", "pospojovani", "<p><b>Ochranné pospojování</b> propojuje příslušné neživé části s ochrannou svorkou PE. Při poruše izolace pomáhá omezit rozdíl potenciálů a vytváří cestu poruchového proudu pro automatické odpojení. Ověř spojitost i podmínky odpojení. Funkční pospojování má jiný účel, například omezení rušení.</p>", "U dveří rozváděče s elektrickou výzbrojí je potřeba ověřit spolehlivost ochranného spojení s kostrou. Samotný pohled na kovový závěs spojitost nedokazuje."],
  ["Jak se ověřuje elektrické zařízení a co obsahuje protokol?", "zkousky", "<p>Porovnej skutečné provedení s dokumentací. Podle příslušných požadavků ověř <b>ochranný obvod, automatické odpojení a funkce</b>. Podle potřeby následují další zkoušky izolace, napětím nebo zbytkového napětí. Do protokolu patří identifikace stroje a přístrojů, podmínky, metoda, kritéria, výsledky, vyhodnocení, datum a odpovědná osoba.</p>", "U zkoušky spojitosti uveď oba měřicí body, naměřenou hodnotu a způsob vyhodnocení. Prosté „vyhovuje“ neumožní později ověřit, kterou část někdo změřil."],
  ["Jak chránit zakládání a vstup seřizovače do robotické buňky?", "robot", "<p>Rozděl přístupy podle činnosti a posuď také režim seřizování.</p><ul><li><b>Zakládací otvor.</b> Závora může chránit přístup, pokud vyhoví doběh, dosah a povaha rizika.</li><li><b>Servisní vstup.</b> U dveří řeš blokování a podle doběhu i jištění.</li><li><b>Vstup celým tělem.</b> Zajisti možnost úniku a zabraň restartu s člověkem uvnitř.</li></ul>", "Seřizovač prošel dveřmi a zůstal za robotem. Zavřený kontakt dveří ani volná závora jeho nepřítomnost nepotvrzují. Ověř, jak návrh brání spuštění zvenčí."]
 ]],
 ['Provoz a integrace',[
  ["Kdo odpovídá za provozovaný stroj a co je normová hodnota?", "kontroly", "<p>Za bezpečné používání pracoviště odpovídá <b>zaměstnavatel</b>. Udržuje zařízení, vede provozní dokumentaci a zajišťuje kontroly. Normová hodnota je konkrétní technický požadavek příslušné české technické normy. Pokud průvodní dokumentace chybí, rozsah kontroly stanoví zaměstnavatel místním provozním bezpečnostním předpisem.</p>", "Při kontrole starého oplocení změř otvor a vzdálenost k pohyblivé části. Posuzuješ, zda jím lze dosáhnout nebezpečí. Stáří oplocení ani samotná přítomnost mříže odpověď nedávají."],
  ["Jak zabezpečit starší stroj a kde končí oprava?", "uprava", "<p>Zmapuj skutečný stav a činnosti obsluhy, posuď rizika a porovnej ochrany s požadavky na provoz. Navrhni úpravy, ověř jejich účinek a aktualizuj dokumentaci i školení. Rozliš <b>obnovení původní funkce</b> od změny účelu, výkonu nebo rizik, která může založit povinnosti výrobce.</p>", "Rovnocenná náhrada vadného spínače zpravidla obnoví funkci. Přestavba ručního podávání na automatické může vytvořit nová místa sevření a vyžaduje nové posouzení."],
  ["Jak často se kontroluje stroj a co mění podstatná změna?", "zmena", "<p>Podle NV č. 378/2001 Sb. se následná kontrola provádí <b>nejméně jednou za 12 měsíců</b>, pokud zvláštní předpis, průvodní dokumentace nebo normové hodnoty nestanoví jinak. Podle nařízení 2023/1230 může nepředvídaný zásah s novým nebo zvýšeným rizikem znamenat podstatnou změnu, vyžaduje-li úpravu bezpečnostního řízení kvůli novým ochranám nebo opatření pro stabilitu či pevnost.</p>", "Po zvýšení rychlosti může být nutný nový blokovaný kryt se změnou řízení. Při podstatné změně přebírá profesionální úpravce povinnosti výrobce pro dotčený rozsah. Před návratem do provozu musí doložit shodu."],
  ["Jaké doklady patří k neúplnému zařízení a kdy smí pracovat?", "neuplne", "<p>V režimu směrnice 2006/42/ES připraví výrobce příslušnou technickou dokumentaci a předá <b>návod k montáži a prohlášení o zabudování</b>. Podle této směrnice se samotnému neúplnému zařízení CE nepřipojuje. Do provozu smí až po prokázání shody konečného stroje.</p>", "Integrátor převezme pohonnou jednotku určenou k zabudování. Podle montážních podmínek ji začlení, vyřeší přístup k pohyblivým částem a ověří bezpečnost výsledného stroje."],
  ["Kdy tvoří stroje jeden soubor a kdo za něj odpovídá?", "soubor", "<p>Posuď <b>společný účel, funkční vazby a společné řízení</b>. Jestliže stroje pracují jako jeden celek a ovlivňují navzájem svou bezpečnost, výrobce souboru posoudí i rozhraní a doloží shodu celku. Tuto roli může mít integrátor i provozovatel sestavující linku pro vlastní použití.</p>", "Podavač tlačí další kusy do zastaveného lisu. Při integraci musíš vyřešit společnou reakci na zastavení. Po výměně podavače znovu posuď, které části a ochranné funkce změna ovlivnila."]
 ]]
],
cardTopics:{
  "shoda": "Shoda a normy",
  "rizika": "Posouzení rizik",
  "funkce": "Funkce a zastavení",
  "kryty": "Kryty a vzdálenost",
  "pl": "PL a SISTEMA",
  "sil": "SIL",
  "dokumentace": "Dokumentace",
  "elektro": "Elektro a EMC",
  "provoz": "Provoz a změny",
  "software": "Bezpečnostní PLC",
  "validace": "Validace",
  "zabezpeceni": "Zabezpečení"
},
cards:[
 ['shoda',0,'Co řeší normy typu A, B a C?','A stanoví obecné zásady, B řeší průřezový aspekt nebo prostředek ochrany a C konkrétní druh strojů.'],
 ['shoda',0,'Kdy se lze opřít o předpoklad shody?','Ověř odkaz na harmonizovanou normu v Úředním věstníku EU, platná omezení a požadavky, které skutečně pokrývá.'],
 ['shoda',0,'Kdo řeší rizika na rozhraní dopravníku a balicího stroje?','U funkčně a bezpečnostně propojeného souboru je posuzuje výrobce celku. Nestačí shromáždit prohlášení dílčích strojů.'],
 ['shoda',0,'Čím se liší neúplné strojní zařízení?','Samo ještě nedokáže plnit určenou aplikaci. Je určeno k zabudování a provází ho návod k montáži a prohlášení o zabudování.'],
 ['rizika',0,'Jaký je rozdíl mezi nebezpečím a rizikem?','Nebezpečí je potenciální zdroj újmy. Riziko spojuje závažnost újmy s pravděpodobností jejího vzniku.'],
 ['rizika',0,'Čím začneš posouzení rizik?','Vymez použití, prostor a čas včetně zásahů údržby a rozumně předvídatelného nesprávného použití.'],
 ['rizika',0,'V jakém pořadí snižuješ riziko?','Nejdřív bezpečnou konstrukcí, potom technickými opatřeními a nakonec informacemi o zbytkovém riziku.'],
 ['rizika',0,'Co následuje po zavedení opatření?','Znovu posuď riziko i případná nová nebezpečí. Při nedostatečném snížení pokračuj další iterací.'],
 ['funkce',0,'Jaké tři části má řetězec ochranné funkce?','Vstup zjistí podnět, logika ho vyhodnotí a výstup ovlivní zdroj nebezpečí. Dolož i výsledný stav mechaniky.'],
 ['funkce',0,'Čím se liší zastavení kategorie 0 a 1?','U 0 se energie pohonům odebere ihned. U 1 proběhne nejdřív řízené zastavení a teprve poté odebrání energie.'],
 ['funkce',0,'Co zůstane po zastavení kategorie 2?','Po řízeném zastavení zůstává energie pro pohony dostupná. Pro nouzové zastavení se volí 0 nebo 1.'],
 ['funkce',0,'Proč kontrolovat zpětnou vazbu stykače?','Povel k vypnutí sám nedokazuje rozpojení silové cesty. Zrcadlový kontakt pomůže odhalit svaření.'],
 ['kryty',0,'Proč závora nestačí proti odletujícím třískám?','Rozpozná vstup osoby, ale materiál fyzicky nezadrží. Potřebuješ i vhodnou mechanickou ochranu.'],
 ['kryty',0,'Co přidá jištění k blokování krytu?','Drží kryt zavřený, dokud trvá nebezpečí. Samotné blokování hlídá stav krytu a podmiňuje chod stroje.'],
 ['kryty',0,'Které časy započítáš do vzdálenosti závory?','Od zachycení osoby přes snímač, logiku a výstup až do zániku nebezpečí. U souhrnného měření ověř začátek a konec, ať čas nepřičteš dvakrát.'],
 ['kryty',0,'Co znamená muting?','Řízené dočasné pozastavení ochranné funkce za stanovených podmínek, například při průjezdu palety. Musí zůstat vyloučen přístup osoby k nebezpečí.'],
 ['pl',0,'Co určuje PLr a co PL?','PLr je požadavek vycházející z rizika. PL je dosažená úroveň konkrétního návrhu. Posuzuj každou funkci zvlášť.'],
 ['pl',0,'Jak se kategorie 2 liší od kategorie 3?','Kategorie 2 spoléhá na zkoušení. U kategorie 3 nemá jednotlivá porucha způsobit ztrátu bezpečnostní funkce.'],
 ['pl',0,'Co je ve jmenovateli diagnostického pokrytí?','Intenzita všech nebezpečných poruch, odhalených i neodhalených. Do čitatele patří odhalené nebezpečné poruchy.'],
 ['pl',0,'Jak ovlivní zdvojnásobení počtu cyklů MTTF<sub>D</sub>?','Při stejném B<sub>10D</sub> se vypočtená střední doba do nebezpečné poruchy zkrátí na polovinu.'],
 ['pl',0,'Jak může jediná příčina vyřadit dva kanály?','Společné přepětí může poškodit obě větve. Při hodnocení CCF prověř například oddělení a ochranu proti vlivům prostředí.'],
 ['sil',0,'K čemu je v IEC 62061 třída Cl?','V příkladové metodě sečti Fr, Pr a Av. Teprve průsečík třídy se závažností Se v matici určí požadavek.'],
 ['sil',0,'Co znamená HFT = 1?','Jedna uvažovaná hardwarová porucha nesmí vést ke ztrátě funkce. Údaj sám neurčuje dosažený SIL.'],
 ['sil',0,'Jak se liší SFF a DC?','SFF zahrnuje i bezpečné poruchy. DC sleduje jen podíl odhalených mezi nebezpečnými poruchami.'],
 ['sil',0,'Součet PFH odpovídá SIL 3, ale jeden subsystém dovoluje nejvýše SIL 2. Co platí?','Celá sériová funkce dosáhne nejvýše SIL 2. Zbývá doložit i splnění ostatních požadavků.'],
 ['dokumentace',0,'Komu slouží technický spis a komu návod?','Spis dokládá postup výrobce při posouzení shody. Návod předává uživateli podmínky bezpečného používání.'],
 ['dokumentace',0,'Jak v dokumentaci prokážeš ochranu před sevřením?','Propoj identifikované nebezpečí s opatřením, specifikací, výpočtem, výsledkem zkoušky a případným zbytkovým rizikem.'],
 ['dokumentace',0,'Kdo přebírá odpovědnost vydáním prohlášení o shodě?','Výrobce. Prohlášení musí být přiřaditelné ke konkrétnímu výrobku, předpisům a oprávněnému podepisujícímu.'],
 ['elektro',0,'Jaké dvě stránky má EMC?','Emise popisují rušení vysílané do okolí. Odolnost říká, jak zařízení zvládá rušení zvenčí.'],
 ['elektro',0,'Proč nemá demontáž krytu přerušit ochranu sousedního dílu?','Ochranná cesta zbývajících částí musí zůstat spojitá i po odebrání dílu.'],
 ['elektro',0,'Co odliší průkazný protokol od poznámky „vyhovuje“?','Identifikace sestavy, postup, přístroje, podmínky, výsledky a jejich porovnání s kritérii.'],
 ['provoz',0,'Kdo řeší bezpečné používání stroje na pracovišti?','Zaměstnavatel musí zohlednit konkrétní podmínky, kontroly, údržbu a proškolení obsluhy.'],
 ['provoz',0,'Proč před údržbou nestačí zastavit tlačítkem?','Zůstává riziko spuštění i zbytková energie. Řeš oddělení, zajištění, uvolnění či zadržení energie a ověření stavu.'],
 ['provoz',0,'Co prověříš před zvýšením rychlosti staré linky?','Nová nebo zvýšená rizika, účinnost původních ochran, dobu zastavení, vazby na okolní zařízení a právní důsledky změny.'],
 ['software',0,'Proč sledovat dobu nesouladu dvou vstupů?','Mechanické kontakty nemusí sepnout zároveň. Delší nesoulad může znamenat závadu jednoho kanálu.'],
 ['software',0,'Co dokládá shoda Safety Signature?','Identitu bezpečnostní části projektu vůči zaznamenané verzi. Vhodnost návrhu musí být zvlášť ověřena.'],
 ['software',0,'Proč kontrolovat parametr po přenosu do PLC?','Do cíle se musí dostat správná hodnota pro konkrétní sestavu ve správných jednotkách.'],
 ['validace',0,'Co je cílem validace?','Potvrdit, že realizovaná funkce splňuje požadavky pro zamýšlené použití ve všech relevantních režimech.'],
 ['validace',0,'Co naplánuješ před funkční zkouškou?','Výchozí stav, podnět, očekávanou reakci, měřitelné kritérium a pořadí kroků.'],
 ['validace',0,'Kdy lze z analýzy vyloučit konkrétní závadu?','Při doložení příslušných podmínek vyloučení pro konkrétní konstrukci. Jedna úspěšná zkouška takovým důkazem není.'],
 ['zabezpeceni',0,'Jak se liší autentizace a autorizace?','První ověřuje identitu, druhá určuje povolené operace.'],
 ['zabezpeceni',0,'Co chrání integrita dat u bezpečnostní funkce?','Správnost a neporušenost používaných dat. Nechtěná změna meze rychlosti může změnit chování stroje.'],
 ['zabezpeceni',0,'Jak se propojí safety a security po servisním zásahu?','Zkontroluj oprávnění a záznam zásahu, ověř hodnoty a znovu prověř chování dotčených funkcí.']
]
};

/* Keep the engine's chapter links and the original exam order. */
document.addEventListener('DOMContentLoaded',()=>{
 const template=document.getElementById('exam-answer');
 let number=0;
 document.querySelectorAll('#qList > div > ol').forEach((list,group)=>{
  list.start=number+1;
  Array.from(list.children).forEach((item,index)=>{
   const [title,,answer,example]=Studovna.guide.exam[group][1][index];
   const link=item.querySelector('a');
   const entry=template.content.firstElementChild.cloneNode(true);
   entry.id='otazka-'+(++number);
   entry.querySelector('summary b').textContent=String(number).padStart(2,'0');
   entry.querySelector('summary span').textContent=title;
   entry.querySelector('.answer').innerHTML=answer;
   entry.querySelector('.sample span').textContent=example;
   link.textContent='Podrobný výklad →';
   link.setAttribute('aria-label','Podrobný výklad k otázce '+number);
   entry.lastElementChild.append(link);
   item.replaceChildren(entry);
   Studovna.typeset(entry);
  });
 });
});

{
const S=Studovna, {nv}=S;
const restart=document.getElementById('restart-demo');
const signal=document.createElement('div'), verdict=document.createElement('p');
signal.className='dia';
verdict.setAttribute('aria-live','polite');
const controls=document.createElement('div');
restart.append(controls,signal,verdict);
function sequence({mode}){
 const row={
  start:['11000001','Pohon čeká na samostatný povel start.'],
  reset:['11000111','Reset sám rozběhl pohon. Chybí povel start.'],
  clear:['11001111','Pohon se rozběhl už při uvolnění pole.']
 }[mode];
 S.wave(signal,{labelW:72,cell:26,alt:'Pořadí uvolnění pole závory, resetu, startu a pohybu',signals:[
  {name:'Volno',d:'11001111'},{name:'Reset',d:'00000100',c:2},{name:'Start',d:'00000001',c:2},{name:'Pohon',d:row[0],c:3}
 ]});
 verdict.innerHTML=S.verdict(mode==='start',mode==='start'?'Vyhovuje':'Chyba')+' '+row[1];
}
sequence(S.ui.controls(controls,[{id:'mode',label:'Kdy se pohon znovu rozběhne?',options:[
 ['start','Po stisku startu'],['reset','Po resetu'],['clear','Jakmile je pole volné']
],value:'start'}],sequence));

function graph(id,control,x,y,series,result){
 const host=document.getElementById(id);
 host.className='card';
 const canvas=document.createElement('div'), slider=document.createElement('div'), output=document.createElement('div');
 output.className='out';
 output.setAttribute('aria-live','polite');
 host.append(canvas,slider,output);
 let chart;
 function draw({value}){
  const current=series[0].fn(value);
  const spec={h:230,x,y,series,marks:[{x:value,y:current,c:1,shape:'dot',size:6}]};
  if(chart)chart.update(spec);
  else chart=S.plot(canvas,spec);
  output.innerHTML=result(value,current);
 }
 draw(S.ui.controls(slider,[{id:'value',...control}],draw));
}
graph('distance-demo',{label:'Celkový čas T',min:100,max:600,step:10,value:350,unit:'ms'},
 {label:'T [ms]',min:80,max:620},{label:'S [mm]',min:0,max:1200},
 [{label:'Požadovaná vzdálenost',fn:t=>1.6*t+140,c:1},{label:'Poloha závory',fn:()=>650,c:2,dash:'dash'}],
 (_,s)=>`Vzdálenost ${nv(s,1,{w:6})} mm<br>Rezerva ${nv(650-s,1,{sign:true,w:6})} mm`);
graph('cycles-demo',{label:'Interval spínání',min:20,max:180,step:5,value:60,unit:'s'},
 {label:'Interval [s]',min:15,max:185},{label:'Cyklů za rok',min:0,max:500000},
 [{label:'Počet cyklů za rok',fn:t=>250*8*3600/t,c:1}],
 (_,n)=>`Cyklů za rok ${nv(n,0,{w:7})}<br>MTTF<sub>D</sub> ${nv(600000/(0.1*n),1,{w:5})} let`);
}
