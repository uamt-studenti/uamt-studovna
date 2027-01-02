/* MPC-AUP – data for the shared parts of the guide (engine/guide.js) */
Studovna.guide={
/* required: [group, [[item, anchor], …]] */
required:[
 ['Základní znalosti',[['Standardizace / destandardizace veličin','signaly'],['Standardní rozhraní průmyslových řídicích systémů','signaly'],['Pyramida řízení podniku a popis úrovní','pyramida'],['Funkce: asynchronní motor, DC motor, stykač, relé','prvky'],['Rozlišit základní typy procesů','procesy']]],
 ['P&ID diagram',[['Základní značky','pidsym'],['Formy popisu prvků (bubliny, písmenný kód)','pidcode'],['Ustálené zvyklosti kreslení','pidlines'],['Umět P&ID nakreslit','pidex']]],
 ['Liniové elektrické schéma',[['Základní značky','elex'],['Formy popisu prvků','elmark'],['Ustálené zvyklosti kreslení','elektro']]],
 ['Dávkové řízení ISA-88',[['Tři základní modely','modely'],['Začlenit entity do fyzického modelu','fyz'],['Základní typy receptur','receptury'],['Vztah procedury receptury a řízení zařízení','vazba']]],
 ['MES systémy ISA-95',[['Funkce MES','mes'],['Pilíře MOM','f12h'],['Popsat výrobní pilíř','mom']]]],
/* exam questions: [topic, [[question, anchor], …]] */
exam:[
 ['Automatizace průmyslu a management projektu',[['Analýza procesu podle zadání','procesy'],['Vytvoření PID schématu procesu','pidex'],['Vytvoření elektrického schématu','elex'],['Návrh UML diagramu řídicího SW (use-case, sekvenční, stavový, aktivit)','uml'],['Řídicí logika ve strukturovaném textu (IEC 61131-3)','uml']]],
 ['Řízení výroby MES – Standard S95',[['ERP: účel, komunikační partneři','erp'],['Spolupráce ERP a MES/MOM','erp'],['11 funkcí MES','mes'],['Co je S95, cíle, rozdíl MES a MOM','s95'],['Modely ISA-95, nakreslit hierarchii zařízení a úrovní a domén','s95'],['Z 12 funkcí vydělit 4 pilíře MOM','f12h'],['Počet toků dat, 4 kategorie informačních toků','f12h'],['Generický model činností MOM a vazba na L4','mom'],['Diagram výrobních činností – výrobní pilíř','mom'],['Objektové modely, členění, účel','obj'],['Forma výměny informací mezi L3 a L4','obj'],['XML pro výrobní data','obj'],['B2MML, podstata, výhody','obj']]],
 ['Řízení dávkových procesů – Batch',[['Základní filozofie S88','isa88'],['Proč byl navržen, přínosy','isa88'],['3 modely','modely'],['Fyzický model a vazby na ostatní','fyz'],['Řízená a sdílená zařízení','fyz'],['Procedurální model','receptury'],['3 typy / úrovně řízení','rizeni3'],['Procesní buňka, podřízené moduly a jejich řízení','rizeni3'],['Mapování vztahu řízení – zařízení','modely'],['Typy receptur','receptury'],['Co obsahuje receptura','receptury'],['Procedura receptury a odvozené typy','receptury'],['Procedura řídicí receptury × řízení zařízení','vazba'],['Režimy a stavy','stavy'],['Stavový a přechodový diagram','stavy'],['Příklad hierarchie procedury','hierarchie']]],
 ['Průmyslová inteligence',[['MI a BI','bi'],['OLTP a OLAP','bi'],['Entity pro sběr dat v BI','bi'],['Star a snowflake, fakta a dimenze, kdy kostky','bi'],['OLAP kostka a operace','bi'],['OEE, faktory','oee'],['Výpočet OEE','oee'],['Six Big Losses','oee'],['MTBF a MTTR','oee'],['TEEP','oee'],['Skorekarty a dashboardy','oee']]],
 ['PLM a Digitální továrna',[['Životní cyklus výrobku a fáze','plm'],['Funkce PLM a důvody nasazení','plm'],['Digitální továrna, pravidlo 1:10:100','plm']]],
 ['Databáze',[['DBMS, DDL, DML','db'],['ER diagram podle zadání','db'],['Úprava tabulky dle 1. a 2. NF','nf']]]],
/* flashcard topics */
cardTopics:{zaklady:'Základy',pid:'P&ID',elektro:'Elektro',isa88:'ISA-88',isa95:'MES · ISA-95',bi:'BI · OEE',plm:'PLM',db:'Databáze'},
/* flashcards: [topic, required 0/1, question, answer] */
cards:[
['zaklady',1,'Popiš pyramidu řízení výrobního podniku.','L0 proces, L1 snímače a akční členy, L2 PLC/DCS/SCADA/HMI (řízení a dohled), L3 MES/MOM (výrobní operace), L4 ERP (plánování, logistika). Nahoru tečou agregovaná data, dolů příkazy; nahoru roste časový horizont (ms → měsíce), dolů nároky na reálný čas.'],
['zaklady',1,'Jak rozlišíš spojitý, diskrétní a dávkový proces?','Spojitý: nepřetržitý tok (energie, rafinerie), jednoúčelová linka. Diskrétní: výstup v kusech (auta), víceúčelové stroje, kusovníky. Dávkový: konečné množství materiálu projde sledem kroků v konečném čase, homogenní dávka, stejné zařízení pro různé produkty (pivo, léčiva).'],
['zaklady',1,'Proč se používá 4–20 mA a ne 0–20 mA nebo 0–10 V?','Živá nula: 4 mA = 0 % rozsahu, proud pod ~3,6 mA znamená přerušený vodič nebo poruchu. Proudová smyčka nezávisí na odporu vedení a je odolná proti rušení, dvouvodičový snímač se napájí ze smyčky. Napětí 0–10 V je citlivé na úbytky a rušení.'],
['zaklady',1,'Co je standardizace a destandardizace veličiny?','Standardizace (normování): převod fyzikální veličiny na unifikovaný/normovaný rozsah (4–20 mA, 0–1, raw 0–27648). Destandardizace (škálování): zpětný převod v PLC na inženýrské jednotky: x = xmin + raw·(xmax − xmin)/rawmax. U výstupů obráceně (0–100 % → raw → mA).'],
['zaklady',1,'Princip asynchronního motoru.','Stator vytvoří točivé magnetické pole (ns = 60f/p), rotor s kotvou nakrátko se točí pomaleji (skluz), indukuje se v něm proud a vzniká moment. Levný, robustní, otáčky mění frekvenční měnič, reverzace prohozením dvou fází, velký záběrový proud.'],
['zaklady',1,'Stykač vs. relé.','Oba elektromagnetické spínače (cívka + kontakty). Stykač spíná výkonové obvody (motory) a má zhášení oblouku, hlavní kontakty 1–6 a pomocné 13-14/21-22. Relé spíná signálové proudy, galvanicky odděluje PLC, „zesiluje“ výstup.'],
['zaklady',1,'DC motor – princip, výhody a nevýhody.','Stator s magnety/buzením, rotor s komutátorem a kartáči. Otáčky ~ napětí, moment ~ proud. Snadná regulace otáček, velký záběrový moment; kartáče se opotřebují a jiskří (údržba). Reverzace změnou polarity.'],
['pid',1,'Co znamená TIC 101?','T = teplota (měřená veličina), I = indikace (pasivní funkce), C = regulace (aktivní funkce), 101 = číslo smyčky. Tedy regulátor teploty se zobrazením ve smyčce 101.'],
['pid',1,'Co znamená LSHH a PSV?','LSHH: hladina, spínač, velmi vysoko (2. mez – typicky bezpečnostní vypnutí). PSV: tlak, bezpečnostní (modifikátor S), ventil = pojistný ventil.'],
['pid',1,'Co říká tvar bubliny a čára v ní?','Tvar = čím: kruh samostatný přístroj, kruh ve čtverci sdílené zobrazení/řízení v hlavním řídicím systému (PLC, DCS, HMI), kosočtverec ve čtverci alternativní systém nebo SIS (dříve PLC), šestiúhelník počítač. Čára = kde: bez čáry v poli, plná čára velín (operátor vidí), dvojitá lokální panel, čárkovaná za panelem (nepřístupné).'],
['pid',1,'Pořadí písmen v kódu měřicího bodu.','1. písmeno veličina (+ modifikátor D, F, Q, S…), pak pasivní funkce (I, R, A, G, E), pak aktivní funkce (C, T, S, V, Y, Z), nakonec modifikátor funkce (H, L, HH…).'],
['pid',1,'Ustálené zvyklosti kreslení P&ID.','Tok zleva doprava, hlavní potrubí silně, signály čárkovaně (elektrické) nebo s // (pneumatické), každé zařízení a smyčka očíslované, stejné číslo pro celou smyčku, minimalizovat křížení, legenda značek, ruční ventily pro servis.'],
['elektro',1,'Ustálené zvyklosti kreslení elektrického schématu.','Napájení nahoře (L1–L3, +24 V), návrat dole (N, PE, 0 V), proudové dráhy svisle v číslovaných sloupcích, přístroje v klidovém stavu (bez napětí a síly), oddělit silovou a ovládací část, označení prvků (-KM1) a křížové odkazy list/sloupec.'],
['elektro',1,'Proč STOP a bezpečnostní kontakty zapojujeme jako NC?','Fail-safe: přerušený vodič nebo vypadlý kontakt způsobí zastavení, ne nekontrolovaný chod.'],
['elektro',1,'Jak se označuje stykač, relé, motor, jistič, svorkovnice?','Běžně -KM, -K, -M, -Q (-F pro pojistku a tepelné relé), -X. Podle EN 81346-2: -QA, -KF, -MA, -FC, -XD. Cívka A1-A2, hlavní kontakty 1–6, pomocné 13-14 NO, 21-22 NC, tepelné relé 95-96 NC / 97-98 NO.'],
['elektro',1,'Co je křížový odkaz?','Údaj (list/sloupec), kde jsou nakresleny ostatní části téže součástky – pod cívkou stykače seznam jeho kontaktů a u kontaktu odkaz na cívku.'],
['isa88',1,'Základní filozofie ISA-88.','Dekompozice procesu na entity uspořádané do hierarchických modelů (procesní, fyzický, procedurální), jednotná terminologie a oddělení receptury (co a v jakém pořadí, píše technolog) od logiky zařízení (jak, programuje se v PLC).'],
['isa88',1,'Proč S88 vznikl a jaké jsou přínosy?','Bez něj netransparentní programy, nízká opakovatelnost, každá změna produktu = programátor, drahé. Přínosy: modularita a opakované použití, lepší komunikace (terminologie), paralelní práce týmů, flexibilní výroba různých produktů na stejném zařízení, nižší cena.'],
['isa88',1,'Tři modely ISA-88 a jejich úrovně.','Procesní (co): proces – procesní stupeň – procesní operace – procesní akce. Fyzický (kde): podnik – závod – provozní úsek – procesní buňka – jednotka – modul zařízení – řídicí modul. Procedurální (jak): procedura – jednotková procedura – operace – fáze.'],
['isa88',1,'Zařaď: regulační smyčka teploty, napouštěcí ventil, tank s míchadlem a ohřevem, linka dvou tanků.','Modul zařízení, řídicí modul, jednotka, procesní buňka.'],
['isa88',1,'Co je řízené a co sdílené zařízení?','Řízené: zařízení, jehož část je měřena a/nebo nastavována (i ruční ventil). Sdílené (společné zdroje): využívá je víc entit – výhradně (jedna najednou, nutná alokace, např. vážicí tank) nebo sdíleně (současně, např. rozvod páry).'],
['isa88',1,'Tři typy řízení v dávkové výrobě.','Základní (regulace, logika, sekvence, interlocky, alarmy), procedurální (sled procedurálních prvků P-JP-O-F), koordinační (alokace zařízení, řešení konfliktů, sdílené zdroje, výběr procedur).'],
['isa88',1,'Jaké řízení provádí řídicí modul a modul zařízení?','Řídicí modul jen základní (+ koordinace režimů), žádné procedurální. Modul zařízení základní přes ŘM, procedurální jen fáze, koordinace svých ŘM. Jednotka a procesní buňka vše tři.'],
['isa88',1,'Čtyři typy receptur.','Obecná (podnik, bez zařízení), místní (závod, místní podmínky), hlavní (procesní buňka, nezbytná pro výrobu), řídicí (kopie hlavní pro konkrétní dávku, mění se i za běhu).'],
['isa88',1,'Co obsahuje receptura?','Hlavička, formule (vstupy, parametry, výstupy), požadavky na zařízení, procedura, další informace.'],
['isa88',1,'Vztah procedury řídicí receptury a řízení zařízení.','Receptura sama zařízení neovládá; řízení zařízení (PLC) není její součástí. Propojí se odkazem prvku receptury na prvek zařízení stejné úrovně – na úrovni procedury, jednotkové procedury, operace nebo fáze. Čím níž, tím flexibilnější a jednodušší PLC, ale složitější batch software. Rozhodování v receptuře, výkon v zařízení.'],
['isa88',1,'Režimy procedurálních prvků a entit zařízení.','Procedurální: automatický (přechody samy), poloautomatický (potvrzení přechodu operátorem), ruční (operátor volí prvky a pořadí). Entity zařízení: automatický a ruční.'],
['isa88',1,'Stavy a povely fáze.','Stavy: IDLE, RUNNING, COMPLETE, PAUSING/PAUSED, HOLDING/HELD, RESTARTING, STOPPING/STOPPED, ABORTING/ABORTED. Povely: Start, Pause, Resume, Hold, Restart, Stop, Abort, Reset. Hold jde z RUNNING, PAUSING, PAUSED, RESTARTING; Stop navíc i z HOLDING a HELD; Abort ze všech neukončených stavů kromě IDLE (i ze STOPPING); Reset jen z COMPLETE, STOPPED, ABORTED.'],
['isa95',1,'Vyjmenuj 11 funkcí MES.','Řízení a stav zdrojů, detailní plánování, dispečink, správa dokumentace, sběr dat, řízení lidských zdrojů, řízení kvality, řízení procesu, řízení údržby, sledování a genealogie výrobku, analýza výkonnosti.'],
['isa95',1,'Čtyři pilíře MOM.','Řízení operací výroby, kvality, skladování a údržby. Každý se popisuje stejným generickým modelem 8 činností.'],
['isa95',1,'Popiš výrobní pilíř MOM.','8 činností: správa definic výrobku, řízení zdrojů, detailní plánování, dispečink, řízení provádění, sběr dat, sledování výroby, analýza výkonnosti. Nahoru do L4 kapacita a informace o výrobě, z L4 definice výrobku a plán; dolů na L1–2 postupy a příkazy, zpět data.'],
['isa95',0,'Rozdíl MES a MOM.','MES je konkrétní systém zaměřený hlavně na výrobu (MESA-11). MOM je širší koncept ISA-95 pro celou úroveň L3: výroba, kvalita, sklad, údržba.'],
['isa95',0,'Co je ISA-95 a jaké má cíle?','Standard integrace podnikových a řídicích systémů (IEC 62264): společná terminologie a modely informací vyměňovaných mezi L3 a L4, nižší cena, riziko a chybovost rozhraní. 5 částí: modely a terminologie, atributy objektů, aktivity MOM, objekty MOM, transakce.'],
['isa95',0,'ERP – účel a partneři.','Integrovaný systém plánování zdrojů podniku (finance, prodej, nákup, sklad, plánování, HR). Partneři: MES/MOM, PLM, SCM, CRM, BI.'],
['isa95',0,'Čtyři kategorie informací mezi L3 a L4.','Definice výrobku (jak), kapacita výroby (co je k dispozici), plánování výroby (kdy a kolik), informace o výrobě (co se skutečně stalo).'],
['isa95',0,'Co je B2MML?','XML implementace ISA-95 (sada XSD schémat od MESA, 2001). Standardní, na dodavateli nezávislý formát výměny dat ERP ↔ MES.'],
['isa95',0,'Model hierarchie zařízení ISA-95.','Podnik – závod – oblast – pracovní centra (procesní buňka, výrobní jednotka, výrobní linka, skladovací zóna) – pracovní jednotky (jednotka, pracovní buňka, skladovací jednotka).'],
['bi',0,'OLTP vs OLAP.','OLTP: provozní transakce, mnoho krátkých zápisů, normalizovaná DB, aktuální data (ERP, MES). OLAP: analýzy, složité čtení agregací, historická data, denormalizovaná hvězda, kostky (DWH).'],
['bi',0,'Jak se vypočte OEE?','OEE = Dostupnost × Výkon × Kvalita. Dostupnost = provozní / plánovaný čas; Výkon = ideální takt × kusy / provozní čas; Kvalita = dobré / všechny kusy.'],
['bi',0,'Co je TEEP?','TEEP = OEE × Využití, kde využití = plánovaný čas výroby / kalendářní čas. Ukazuje efektivitu vůči 24/7.'],
['bi',0,'Six Big Losses.','Poruchy, seřízení a přestavby (dostupnost); malé prostoje, snížená rychlost (výkon); zmetky při rozběhu, zmetky v provozu (kvalita).'],
['bi',0,'MTBF a MTTR.','MTBF = provozní doba / počet poruch (spolehlivost). MTTR = doba oprav / počet oprav (opravitelnost). Dostupnost = MTBF / (MTBF + MTTR).'],
['bi',0,'Hvězda vs sněhová vločka, fakta a dimenze.','Fakta = měřitelné hodnoty + FK; dimenze = pohledy (čas, stroj, výrobek). Hvězda: denormalizované dimenze, rychlá. Vločka: normalizované dimenze, méně redundance, víc JOINů.'],
['bi',0,'Operace s OLAP kostkou.','Slice, dice, drill-down, roll-up, pivot, drill-through.'],
['bi',0,'Skorekarta vs dashboard.','Skorekarta: výkon vůči cílům, strategická, periodická. Dashboard: operativní stav v reálném čase.'],
['plm',0,'Fáze životního cyklu výrobku.','Koncepce, vývoj a konstrukce, příprava výroby, výroba, distribuce a prodej, užívání a servis, likvidace/recyklace.'],
['plm',0,'Pravidlo 1:10:100.','Odstranění chyby stojí 1 při plánování, 10 v přípravě/realizaci výroby, 100 v provozu. Proto digitální továrna a simulace.'],
['plm',0,'Virtuální zprovoznění – princip a přínosy.','Reálné (HiL) nebo virtuální (SiL) PLC vyměňuje I/O s virtuálním kinematickým modelem; stejný program pak běží na reálném stroji. Rychlejší náběh, levnější změny, méně prototypů, kvalitnější kód, test bezpečnosti, zaškolení obsluhy.'],
['plm',0,'Digitální dvojče.','Virtuální obraz konkrétního fyzického objektu průběžně synchronizovaný daty z provozu; monitorování, prediktivní údržba, optimalizace, what-if.'],
['db',0,'DBMS, DDL, DML.','DBMS (SŘBD): software mezi aplikacemi a daty, integrita, souběh, transakce. DDL: CREATE/ALTER/DROP. DML: SELECT/INSERT/UPDATE/DELETE.'],
['db',0,'1., 2. a 3. normální forma.','1. NF atomické hodnoty, žádné opakující se skupiny. 2. NF + žádná závislost na části složeného klíče. 3. NF + žádné tranzitivní závislosti mezi neklíčovými atributy.'],
['db',0,'ACID.','Atomicita (vše nebo nic), konzistence (z platného stavu do platného), izolace (souběžné transakce se neovlivní), trvalost (potvrzené se neztratí).'],
['db',0,'Přirozený, umělý a složený primární klíč.','Přirozený: skutečný údaj (IČO, EAN). Umělý: číslo přidělené databází (ID, UUID). Složený: jedinečná je až kombinace sloupců (číslo objednávky, číslo řádku). PK se nesmí opakovat ani chybět a neměl by se měnit.'],
['db',0,'Co udělá CASCADE, RESTRICT a SET NULL při smazání rodiče?','CASCADE smaže i závislé řádky. RESTRICT smazání odmítne, dokud závislé řádky existují. SET NULL řádky nechá, jen jim vyprázdní cizí klíč.'],
['db',0,'Čím se liší INNER JOIN a LEFT JOIN?','INNER vrátí jen řádky, které mají protějšek v obou tabulkách. LEFT vrátí všechny řádky levé tabulky a kde protějšek chybí, doplní NULL.'],
['db',0,'Tři anomálie, které odstraní normalizace.','Při změně: stejný údaj je na více řádcích a opraví se jen někde. Při vkládání: nový údaj nejde zapsat bez jiného. Při mazání: se záznamem zmizí i nesouvisející informace.'],
['db',0,'K čemu je index a co stojí?','Seřazený „rejstřík“ sloupce, obvykle B+ strom se 3 až 4 úrovněmi. Zrychlí hledání, JOIN a řazení. Zabírá místo a zpomaluje zápis, protože se musí upravit i on.']]
};

/* MPC-AUP – interactive guide widgets (pyramid, calculators, diagrams…) */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const NS='http://www.w3.org/2000/svg';

/* ---------- Pyramid ---------- */
const PYR=[
 ['L0 Technologický proces','Fyzický proces: tank, potrubí, reakce, obrábění.','Popisuje ho <a href="#pid">P&amp;ID</a>; procesní model <a href="#modely">ISA-88</a>.'],
 ['L1 Snímání a ovlivňování','Snímače a akční členy, I/O moduly. Milisekundy.','<a href="#signaly">Signály 4–20 mA, 24 V</a>, <a href="#prvky">motory, stykače, relé</a>, <a href="#elektro">elektro schéma</a>, řídicí moduly ISA-88.'],
 ['L2 Monitorování, dohled, řízení','PLC, DCS, SCADA/HMI, batch kontrolér. Sekundy až minuty.','<a href="#isa88">ISA-88</a> (fáze, procedury), <a href="#uml">UML a ST</a>, <a href="#vz">virtuální zprovoznění</a>.'],
 ['L3 Řízení výrobních operací','MES/MOM: rozvrh, dispečink, sledování, kvalita, údržba. Směny, hodiny.','<a href="#mes">11 funkcí MES</a>, <a href="#mom">pilíře MOM</a>, <a href="#oee">OEE</a>, <a href="#bi">Manufacturing Intelligence</a>.'],
 ['L4 Podnikové plánování a logistika','ERP: objednávky, plán, nákup, finance. Dny až měsíce.','<a href="#erp">ERP</a>, rozhraní <a href="#s95">ISA-95 / B2MML</a>, <a href="#bi">BI</a>; vedle stojí <a href="#plm">PLM</a>, SCM, CRM.']];
function pyr(i){$$('#pyr g').forEach(g=>g.classList.toggle('sel',+g.dataset.i===i));const p=PYR[i];$('#pyrInfo').innerHTML=`<h4>${p[0]}</h4><p>${p[1]}</p><p><b>Témata:</b> ${p[2]}</p>`}
$$('#pyr g').forEach(g=>{g.setAttribute('tabindex','0');g.setAttribute('role','button');g.addEventListener('click',()=>pyr(+g.dataset.i));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pyr(+g.dataset.i)}})});
pyr(3);

/* ---------- Scaling calculator ---------- */
function calc(){const a=+$('#cMin').value,b=+$('#cMax').value,[s0,s1,u]=$('#cSig').value.split(','),R=+$('#cRaw').value,x=+$('#cVal').value;
 if(b===a){$('#cOut').textContent='Rozsah nesmí mít nulovou šířku.';return}
 const n=(x-a)/(b-a),sig=+s0+n*(s1-s0),raw=Math.round(n*R);
 $('#cOut').innerHTML=`${Studovna.nv(+x,2)} → normováno ${Studovna.nv(n*100,1,{w:5})} % → ${Studovna.nv(sig,2,{w:6})} ${u} → raw ${Studovna.nv(raw,0,{w:5})}`;
 const r=+$('#cIn').value,v=a+r*(b-a)/R;$('#cOut2').innerHTML=`raw ${Studovna.nv(r,0,{w:5})} → ${Studovna.nv(100*r/R,1,{w:5})} % → ${Studovna.nv(v,2,{w:7})} (fyzikální jednotky)`}
['cMin','cMax','cSig','cRaw','cVal','cIn'].forEach(id=>$('#'+id).addEventListener('input',calc));calc();

/* ---------- Bubble table ---------- */
{const sv=$('#bubTable');const cols=['Samostatný','Hlavní (BPCS)','Počítač','SIS / alt.'],rows=['V poli','Velín, přístupné','Lokální panel','Za panelem'];
 let h='';cols.forEach((c,i)=>{h+=`<text x="${170+i*88}" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">${c}</text>`});
 rows.forEach((r,j)=>{const cy=65+j*55;h+=`<text x="8" y="${cy+4}" font-size="12" fill="var(--ink)" font-weight="600">${r}</text>`;
  for(let i=0;i<4;i++){const cx=170+i*88;let s='',hw=18;
   if(i===0)s=`<circle cx="${cx}" cy="${cy}" r="18" class="pf"/>`;
   if(i===1)s=`<rect x="${cx-20}" y="${cy-20}" width="40" height="40" class="pf"/><circle cx="${cx}" cy="${cy}" r="18" class="pf"/>`;
   if(i===2){s=`<polygon class="pf" points="${cx-22},${cy} ${cx-11},${cy-18} ${cx+11},${cy-18} ${cx+22},${cy} ${cx+11},${cy+18} ${cx-11},${cy+18}"/>`;hw=22}
   if(i===3){s=`<rect x="${cx-20}" y="${cy-20}" width="40" height="40" class="pf"/><polygon class="pf" points="${cx},${cy-20} ${cx+20},${cy} ${cx},${cy+20} ${cx-20},${cy}"/>`;hw=20}
   if(j===1)s+=`<line x1="${cx-hw}" y1="${cy}" x2="${cx+hw}" y2="${cy}" stroke="var(--ink)" stroke-width="1.6"/>`;
   if(j===2)s+=`<line x1="${cx-hw+1}" y1="${cy-2.5}" x2="${cx+hw-1}" y2="${cy-2.5}" stroke="var(--ink)" stroke-width="1.4"/><line x1="${cx-hw+1}" y1="${cy+2.5}" x2="${cx+hw-1}" y2="${cy+2.5}" stroke="var(--ink)" stroke-width="1.4"/>`;
   if(j===3)s+=`<line x1="${cx-hw}" y1="${cy}" x2="${cx+hw}" y2="${cy}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="4 3"/>`;
   h+=s}});sv.innerHTML=h}

/* ---------- P&ID decoder ---------- */
const L={A:['Analýza (složení, pH, vodivost)','','Alarm','',''],B:['Hořák, spalování','','volba uživatele','volba uživatele','volba uživatele'],C:['volba uživatele (často vodivost)','','','Řízení / regulace (Control)','Zavřeno (Close)'],D:['volba uživatele (často hustota)','Rozdíl, diference','','','Odchylka'],E:['Napětí','','Senzor, primární prvek (čidlo)','',''],F:['Průtok','Poměr','','',''],G:['volba uživatele','','Průhledítko, měřidlo','',''],H:['Ruční (Hand)','','','','Vysoko (High)'],I:['Proud','','Indikace (zobrazení)','',''],J:['Výkon','','Skenování','',''],K:['Čas, plán','Rychlost změny v čase','','Ovládací stanice',''],L:['Hladina (Level)','','Světlo, kontrolka','','Nízko (Low)'],M:['volba uživatele (často vlhkost)','','','','Střední'],N:['volba uživatele','','volba uživatele','volba uživatele','volba uživatele'],O:['volba uživatele','','Clona, zúžení','','Otevřeno (Open)'],P:['Tlak (Pressure)','','Bod (testovací přípojka)','',''],Q:['Množství','Integrace, součet','Integrace, součet','',''],R:['Radiace','','Záznam (Record)','','Chod (Run)'],S:['Rychlost, frekvence, otáčky','Bezpečnostní (Safety)','','Spínač (Switch)','Stop'],T:['Teplota (Temperature)','','','Převodník, vysílač (Transmit)',''],U:['Více veličin','','Multifunkce','Multifunkce',''],V:['Vibrace, mechanická analýza','','','Ventil, klapka, žaluzie',''],W:['Hmotnost, síla','','Jímka, sonda','',''],X:['Nezařazeno','osa X','Příslušenství, nezařazeno','Nezařazeno','Nezařazeno'],Y:['Událost, stav, přítomnost','osa Y','','Pomocné zařízení: relé, výpočet, převod',''],Z:['Poloha, rozměr','osa Z, bezpečnostní systém (SIS)','','Pohon, akční člen','']};
const KNOWN={TIC:'regulátor teploty se zobrazením (regulační smyčka)',LIC:'regulátor hladiny se zobrazením',TT:'převodník (vysílač) teploty, typicky 4–20 mA',LT:'převodník hladiny',FT:'převodník průtoku',TE:'teplotní čidlo (Pt100, termočlánek)',LSH:'limitní spínač vysoké hladiny',LSL:'limitní spínač nízké hladiny (ochrana čerpadla nasucho)',TSHH:'spínač velmi vysoké teploty – 2. mez, bezpečnostní vypnutí',LAH:'alarm vysoké hladiny',PSV:'pojistný (bezpečnostní) ventil',PDI:'ukazatel diferenčního tlaku (např. zanesení filtru)',FQI:'průtokoměr s počítadlem proteklého množství',XV:'on/off ventil ovládaný řídicím systémem',TV:'regulační ventil teplotní smyčky',ZSO:'koncový spínač polohy „otevřeno“',ZSC:'koncový spínač polohy „zavřeno“',SIC:'regulátor otáček se zobrazením',PI:'manometr / ukazatel tlaku'};
const ACT='CKSTVYZ',PAS='AEGIJLOPQRWBUNX';
function decode(raw){const t=raw.toUpperCase(),lt=t.replace(/[^A-Z]/g,''),num=(t.match(/\d+/)||[''])[0];if(!lt)return '<p>Zadej písmena, např. TIC 101.</p>';
 const rows=[];const v=L[lt[0]];if(!v)return '<p>Neznámé písmeno.</p>';rows.push([lt[0],'1. písmeno – měřená veličina',v[0]]);
 let i=1;if(lt.length>2&&'DFKQ'.includes(lt[1])&&L[lt[1]][1]){rows.push([lt[1],'modifikátor veličiny',L[lt[1]][1]]);i=2}
 else if(lt[1]==='S'&&lt.length>2&&'VEYZ'.includes(lt[2])){rows.push(['S','modifikátor veličiny','Bezpečnostní (Safety)']);i=2}
 let fn=false,prev='';
 for(;i<lt.length;i++){const c=lt[i],d=L[c];
  if(fn&&'HLM'.includes(c)){const two=c===prev&&'HL'.includes(c);rows.push([c,'modifikátor funkce',two?(c==='H'?'Velmi vysoko (2. mez, HH)':'Velmi nízko (2. mez, LL)'):d[4]]);prev=c;continue}
  if(fn&&prev==='S'&&'OC'.includes(c)){rows.push([c,'modifikátor funkce',d[4]]);prev=c;continue}
  if(ACT.includes(c)&&d[3]){rows.push([c,'aktivní (výstupní) funkce',d[3]]);fn=true}
  else if(d[2]){rows.push([c,'pasivní funkce (zobrazení)',d[2]]);fn=true}
  else if(d[3]){rows.push([c,'aktivní (výstupní) funkce',d[3]]);fn=true}
  else rows.push([c,'?','na této pozici neobvyklé']);prev=c}
 const k=KNOWN[lt];
 return rows.map(r=>`<div class="row"><b>${r[0]}</b><span><small style="color:var(--mut)">${r[1]}</small><br>${r[2]}</span></div>`).join('')+(num?`<div class="row"><b style="font-size:16px">${num}</b><span><small style="color:var(--mut)">číslo smyčky</small><br>všechny prvky jedné smyčky mají stejné číslo</span></div>`:'')+(k?`<p style="margin:.6em 0 0"><b>${lt} =</b> ${k}</p>`:'')}
function dec(){$('#decOut').innerHTML=decode($('#decIn').value)}
$('#decIn').addEventListener('input',dec);
$('#decEx').innerHTML=['TIC 101','LSHH','PDI','FQI','PSV','TT','LAH','XV','ZSO','TSHH'].map(x=>`<button type="button">${x}</button>`).join('');
$('#decEx').addEventListener('click',e=>{if(e.target.tagName==='BUTTON'){$('#decIn').value=e.target.textContent;dec()}});dec();
$('#letTab tbody').innerHTML=Object.keys(L).map(k=>`<tr><td><b>${k}</b></td>${L[k].map(x=>`<td>${x}</td>`).join('')}</tr>`).join('');

/* ---------- Electrical phases ---------- */
{let h='';[[110,30],[140,42],[170,54]].forEach(([x,y])=>{const mx=140+(x-140)*.5,my=Math.round(300-Math.sqrt(900-(mx-140)**2));
 h+=`<circle class="sch-n" cx="${x}" cy="${y}" r="2.6"/><line class="sch-w" x1="${x}" y1="${y}" x2="${x}" y2="152"/><use href="#sch-fuse" x="${x}" y="90"/>
 <path class="sch-w" d="M${x-4} 156 a4 4 0 0 0 8 0"/><line class="sch-w" x1="${x}" y1="178" x2="${x-11}" y2="158"/><line class="sch-w" x1="${x}" y1="178" x2="${x}" y2="200"/><path class="sch-w" d="M${x} 200 V206 H${x-4} V218 H${x} V224"/><path class="sch-w" d="M${x} 224 V248 L${mx} ${my}"/>`});
 h+=`<rect class="sch-w" x="95" y="200" width="90" height="24"/><line class="sch-w" x1="125" y1="200" x2="125" y2="224" stroke-width="1.2"/><line class="sch-w" x1="155" y1="200" x2="155" y2="224" stroke-width="1.2"/><line class="sch-w" x1="96" y1="168" x2="166" y2="168" stroke-dasharray="3 3"/>`;$('#ph').outerHTML=h}

/* ---------- ISA-88: three models ---------- */
const M3=[['Procedura','Procesní buňka','Proces','<b>Procedura</b> (strategie výroby celé dávky) běží v <b>procesní buňce</b> a vykoná celý <b>proces</b>. Příklad: Výroba jogurtu na dvou pasterizačních tancích.'],
['Jednotková procedura','Jednotka','Procesní stupeň','<b>Jednotková procedura</b> běží v jedné <b>jednotce</b> a vykoná <b>procesní stupeň</b>. Více JP může běžet paralelně v různých jednotkách. Příklad: Pasterizace v Tanku 1.'],
['Operace','Jednotka','Procesní operace','<b>Operace</b> je uspořádaná sada fází v jednotce a vykoná <b>procesní operaci</b> (chemická/fyzikální změna). V jednotce je aktivní jen jedna operace najednou.'],
['Fáze','Jednotka / modul zařízení','Procesní akce','<b>Fáze</b> je nejmenší procedurální prvek; běží v jednotce nebo v <b>modulu zařízení</b> a vykoná <b>procesní akci</b> (napouštění, ohřev). Povely posílá <b>řídicím modulům</b>, které nemají procedurální řízení, jen základní.'],
['Základní řízení','Řídicí modul','–','<b>Řídicí modul</b> (ventil, motor, snímač) je nejnižší úroveň fyzického modelu. Nemá procedurální řízení, jen <b>základní řízení</b>: drží zařízení v nastaveném stavu, hlídá blokování a provede povely, které mu pošle fáze. Odpovídající úroveň procesního modelu nemá. Nad procesní buňkou leží podnik, závod a provozní úsek – ekonomické úrovně, které dávkové řízení neřídí.']];
{const sv=$('#m3');let h='';const Y0=142,DY=60,RY=i=>Y0+i*DY;
 const box=(x,y,w,hh,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="6" fill="var(--bg)" stroke="${o.mut?'var(--mut)':'var(--ink)'}" stroke-width="1.3"${o.dash?' stroke-dasharray="5 4"':''}/>`+(t?`<text x="${x+w/2}" y="${y+hh/2+4}" text-anchor="middle" font-size="${o.fs||12}" font-weight="${o.mut?400:600}" fill="${o.mut?'var(--mut)':'var(--ink)'}">${t}</text>`:'');
 /* top of the physical model: economic levels, outside batch control */
 [['Podnik',48],['Závod',76],['Provozní úsek',104]].forEach(([t,y])=>{h+=box(210,y,140,22,t,{mut:1,dash:1,fs:11})});
 h+=`<g font-size="11" fill="var(--mut)" text-anchor="middle"><text x="90" y="80">ekonomické úrovně,</text><text x="90" y="94">dávkové řízení je neřídí</text></g>`;
 /* rows 0–3: procedure ↔ equipment → process */
 M3.slice(0,4).forEach((r,i)=>{const y=RY(i);h+=`<g class="row" data-i="${i}" tabindex="0" role="button" style="cursor:pointer">`+box(20,y,140,44,r[0])+(i===0?box(210,y,140,44,r[1]):'')+box(400,y,140,44,r[2])+`<text x="185" y="${y+27}" text-anchor="middle" font-size="16" fill="var(--red)">↔</text><text x="375" y="${y+27}" text-anchor="middle" font-size="16" fill="var(--red)">→</text></g>`});
 /* unit spans rows 1–3; the equipment module sits inside it next to the phase */
 const uy=RY(1),uh=RY(3)+44-uy;
 h+=`<g id="m3u" style="pointer-events:none"><rect x="210" y="${uy}" width="140" height="${uh}" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.3"/><text x="280" y="${uy+30}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Jednotka</text><text x="280" y="${uy+50}" text-anchor="middle" font-size="11" fill="var(--mut)">JP, operace i fáze</text><text x="280" y="${uy+64}" text-anchor="middle" font-size="11" fill="var(--mut)">běží v jedné jednotce</text></g>`;
 h+=`<g id="m3e" style="pointer-events:none">`+box(222,RY(3)+3,116,38,'Modul zařízení',{fs:11.5})+`</g>`;
 /* row 4: control module – basic control only, commanded by the phase */
 const cy=RY(4)+10;
 h+=`<g class="row" data-i="4" tabindex="0" role="button" style="cursor:pointer">`+box(20,cy,140,44,'základní řízení',{mut:1,dash:1})+box(210,cy,140,44,'Řídicí modul')+`<text x="185" y="${cy+27}" text-anchor="middle" font-size="16" fill="var(--mut)">↔</text><text x="470" y="${cy+27}" text-anchor="middle" font-size="11" fill="var(--mut)">bez procesní úrovně</text></g>`;
 h+=`<path d="M280 ${RY(3)+41} V${cy-2}" stroke="var(--ink)" stroke-width="1.4" marker-end="url(#m3a)"/><text x="288" y="${cy-9}" font-size="11" fill="var(--mut)" class="halo">povely</text>`;
 h+=`<text x="280" y="${cy+72}" text-anchor="middle" font-size="11" fill="var(--mut)">procedurální prvek + entita zařízení = procesní funkce</text>`;
 sv.insertAdjacentHTML('beforeend',`<defs><marker id="m3a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)"/></marker></defs>`+h);
 const sel=i=>{$$('#m3 .row').forEach(g=>g.classList.toggle('sel',+g.dataset.i===i));$('#m3u').classList.toggle('sel',i>0&&i<4);$('#m3e').classList.toggle('sel',i===3);$('#m3Info').innerHTML=`<h4>${M3[i][0]} ↔ ${M3[i][1]}</h4><p>${M3[i][3]}</p>`};
 $$('#m3 .row').forEach(g=>{g.addEventListener('click',()=>sel(+g.dataset.i));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sel(+g.dataset.i)}})});sel(0)}

/* ---------- Physical model game ---------- */
const LV=['Podnik','Závod','Provozní úsek','Procesní buňka','Jednotka','Modul zařízení','Řídicí modul'];
const GI=[['Nadnárodní potravinářská firma se závody v 5 zemích',0],['Mlékárna v Brně',1],['Výroba jogurtů v mlékárně (hala)',2],['Pasterizační linka se dvěma tanky, které mohou vyrábět dvě dávky souběžně',3],['Pasterizační tank včetně míchadla, ohřevu a snímačů',4],['Regulační smyčka teploty (snímač + regulátor + ventil topného média)',5],['Systém míchání (motor, převodovka, snímač otáček)',5],['Vážicí tank pro dávkování cukru',5],['Napouštěcí ventil s koncovými snímači',6],['Motor míchadla',6],['Analogový snímač hladiny',6],['Centrifuga',4],['Čisticí (CIP) stanice',4],['Výměník tepla',5],['Limitní snímač horní hladiny',6],['Cementárna v XYZ',1],['Surovinová mlýnice cementárny (mlýnice, homogenizace, výpal…)',3],['Vertikální mlýn',4],['Dopravní pás',6]];
let gOrder=[],gPos=0,gOk=0,gN=0,gAns=false;
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function gShow(){if(gPos>=gOrder.length){gOrder=shuffle([...GI.keys()]);gPos=0}const it=GI[gOrder[gPos]];gAns=false;$('#gItem').textContent=it[0];$('#gFb').textContent='';$$('#gOpts button').forEach(b=>{b.classList.remove('on');b.disabled=false})}
$('#gOpts').innerHTML=LV.map((l,i)=>`<button type="button" data-i="${i}">${l}</button>`).join('');
$('#gOpts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||gAns)return;gAns=true;const it=GI[gOrder[gPos]],i=+b.dataset.i;gN++;
 if(i===it[1]){gOk++;$('#gFb').innerHTML=`<b style="color:var(--ok)">Správně.</b> ${LV[it[1]]}.`}else{$('#gFb').innerHTML=`<b style="color:var(--red)">Ne.</b> Patří do úrovně <b>${LV[it[1]]}</b>.`}
 $$('#gOpts button')[it[1]].classList.add('on');$('#gScore').textContent=`Skóre ${gOk} / ${gN}`});
$('#gNext').addEventListener('click',()=>{gPos++;gShow()});gShow();

/* ---------- Recipe ↔ equipment linking ---------- */
const PE=['Procedura','Jednotková procedura','Operace','Fáze'];
const LK=['Propojení na úrovni <b>procedury</b>. Řídicí receptura obsahuje jen proceduru receptury, vše ostatní je v řízení zařízení. <b>Nejméně přizpůsobitelné</b>, vhodné pro procesy s malou variabilitou; <b>nejsložitější</b> implementace v PLC, řídicí strana jen spouští celý cyklus.',
'Propojení na úrovni <b>jednotkové procedury</b>. Vyšší flexibilita, řízené zařízení obsahuje méně programové logiky, ale je <b>nutný software pro dávkové řízení</b>.',
'Propojení na úrovni <b>operace</b>. Další zvýšení flexibility, PLC obsahuje ještě méně logiky, batch software je složitější.',
'Propojení na úrovni <b>fáze</b>. <b>Nejuniverzálnější</b> z hlediska ISA-88, <b>nejjednodušší</b> implementace v PLC: v PLC jsou jen fáze zařízení, moduly zařízení a řídicí moduly. Fáze receptury posílá povely fázi zařízení (setpointy, spuštění regulace, čtení stavů), čeká na odezvu, batch kontrolér pokračuje a data z výroby se logují. Takto je postaven laboratorní projekt.'];
function lnk(s){$$('#lnkBtns button').forEach((b,i)=>b.classList.toggle('on',i===s));
 $('#lnkR').innerHTML=PE.map((p,k)=>k<=s?`<div class="r">${p} receptury${k===s?' ↔':''}</div>`:`<div>—</div>`).join('');
 $('#lnkE').innerHTML=PE.map((p,k)=>k>=s?`<div class="e">${k===s?'↔ ':''}${p} zařízení</div>`:`<div>—</div>`).join('')+`<div class="e" style="opacity:.75">Moduly zařízení, řídicí moduly</div>`;
 $('#lnkTxt').innerHTML=LK[s]}
$('#lnkBtns').innerHTML=PE.map(p=>`<button type="button">${p}</button>`).join('');
$('#lnkBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(b)lnk([...b.parentNode.children].indexOf(b))});lnk(3);

/* ---------- State machine ---------- */
const ST={IDLE:[90,130,'q','Výchozí (klidový) stav. Fáze je připravena, čeká na Start (žádné blokování).'],RUNNING:[290,130,'','Hlavní funkce je aktivní, probíhají procesní kroky.'],COMPLETE:[90,40,'f','Fáze korektně doběhla, čeká na Reset.'],RESTARTING:[290,230,'','Po povelu Restart se fáze z HELD vrací zpět do RUNNING.'],HELD:[690,230,'q','Déletrvající pozastavení (např. porucha). Po odstranění příčiny operátor dá Restart.'],HOLDING:[690,130,'','Po povelu Hold se fáze zastavuje v předpokládaném stavu.'],PAUSING:[510,130,'','Po povelu Pause se zastaví v nejbližším bezpečném/stabilním bodě.'],PAUSED:[510,230,'q','Krátkodobé zastavení, pokračuje se povelem Resume.'],STOPPING:[470,350,'','Řízené (korektní) zastavení po povelu Stop.'],STOPPED:[470,430,'f','Ukončeno operátorem nebo událostí, čeká na Reset.'],ABORTING:[280,430,'','Okamžité nestandardní ukončení po povelu Abort.'],ABORTED:[90,430,'f','Nestandardně ukončeno (havárie), čeká na Reset.']};
const CMD={IDLE:{Start:'RUNNING'},RUNNING:{Pause:'PAUSING',Hold:'HOLDING',Stop:'STOPPING',Abort:'ABORTING','Fáze doběhla':'COMPLETE'},PAUSING:{Hold:'HOLDING',Stop:'STOPPING',Abort:'ABORTING'},PAUSED:{Resume:'RUNNING',Hold:'HOLDING',Stop:'STOPPING',Abort:'ABORTING'},RESTARTING:{Hold:'HOLDING',Stop:'STOPPING',Abort:'ABORTING'},HOLDING:{Stop:'STOPPING',Abort:'ABORTING'},HELD:{Restart:'RESTARTING',Stop:'STOPPING',Abort:'ABORTING'},STOPPING:{Abort:'ABORTING'},COMPLETE:{Reset:'IDLE'},STOPPED:{Reset:'IDLE'},ABORTED:{Reset:'IDLE'},ABORTING:{}};
const AUTO={PAUSING:'PAUSED',HOLDING:'HELD',RESTARTING:'RUNNING',STOPPING:'STOPPED',ABORTING:'ABORTED'};
const ALLC=['Start','Pause','Resume','Hold','Restart','Stop','Abort','Reset','Fáze doběhla'];
{const W=60,H=18;let h=`<defs><marker id="sa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)"/></marker></defs>`;
 const A=(d,l,lx,ly,an)=>`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.4" marker-end="url(#sa)"/>`+(l?`<text x="${lx}" y="${ly}" text-anchor="${an||'middle'}" font-size="13" fill="var(--red)" font-weight="700" paint-order="stroke" stroke="var(--pan2)" stroke-width="4">${l}</text>`:'');
 const F=(x,y,w,hh,t,tx,ty)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="12" fill="none" stroke="var(--mut)" stroke-width="1.2" stroke-dasharray="6 4"/><text x="${tx}" y="${ty}" text-anchor="end" font-size="11" fill="var(--mut)" paint-order="stroke" stroke="var(--pan2)" stroke-width="4">${t}</text>`;
 h+=F(198,50,574,332,'Abort z kteréhokoli stavu v rámečku',764,64)+F(208,70,554,240,'Stop z kteréhokoli stavu v rámečku',754,84)+F(218,90,364,172,'Hold z kteréhokoli stavu v rámečku',574,103);
 h+=A('M90 58 V110','Reset',96,90,'start')+A('M150 130 H228','Start',174,122)+A('M290 112 V40 H152','hotovo',220,34)+A('M350 130 H448','Pause',400,122)+A('M510 148 V210')+A('M470 212 L332 150','Resume',400,172)+A('M290 212 V150')+A('M582 130 H628','Hold',606,122)+A('M690 148 V210')+A('M690 248 V286 H290 V250','Restart',490,280)+A('M470 310 V330','Stop',478,325,'start')+A('M470 368 V410')+A('M280 382 V410','Abort',288,402,'start')+A('M220 430 H152')+A('M90 412 V150','Reset',96,300,'start')+A('M470 448 V474 H14 V130 H28','Reset',250,469);
 Object.entries(ST).forEach(([k,v])=>{h+=`<g class="st ${v[2]}" data-s="${k}"><rect x="${v[0]-W}" y="${v[1]-H}" width="${W*2}" height="${H*2}" rx="18"/><text x="${v[0]}" y="${v[1]+4}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${k}</text></g>`});
 $('#smSvg').innerHTML=h}
let smCur='IDLE',smT=null;
function smSet(s){smCur=s;clearTimeout(smT);$$('#smSvg .st').forEach(g=>g.classList.toggle('cur',g.dataset.s===s));$('#smCur').textContent=s;$('#smDesc').textContent=ST[s][3];
 $$('#smBtns button').forEach(b=>b.disabled=!(CMD[s]&&CMD[s][b.textContent]));
 if(AUTO[s])smT=setTimeout(()=>smSet(AUTO[s]),1100)}
$('#smBtns').innerHTML=ALLC.map(c=>`<button type="button">${c}</button>`).join('');
$('#smBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled)smSet(CMD[smCur][b.textContent])});smSet('IDLE');

/* ---------- ISA-95 equipment hierarchy ---------- */
{const N=[['Podnik',300,22],['Závod',300,72],['Oblast',300,122],['Procesní buňka',150,182],['Výrobní jednotka',254,182],['Výrobní linka',358,182],['Skladovací zóna',462,182],['Jednotka',150,242],['Pracovní buňka',358,242],['Skladov. jednotka',462,242]];
 const E=[[0,1],[1,2],[2,3],[2,4],[2,5],[2,6],[3,7],[5,8],[6,9]];let h='';
 E.forEach(([a,b])=>{h+=`<line x1="${N[a][1]}" y1="${N[a][2]+14}" x2="${N[b][1]}" y2="${N[b][2]-14}" stroke="var(--line)" stroke-width="2"/>`});
 N.forEach((n,i)=>{const w=i<3?110:100;h+=`<rect x="${n[1]-w/2}" y="${n[2]-14}" width="${w}" height="28" rx="5" fill="${i<3?'var(--sl)':'var(--bg)'}" stroke="${i<3?'var(--sl)':'var(--ink)'}"/><text x="${n[1]}" y="${n[2]+4}" font-size="11" font-weight="600" fill="${i<3?'#fff':'var(--ink)'}">${n[0]}</text>`});
 $('#eqh').outerHTML=h}

/* ---------- 12 functions ---------- */
const FN=[['1.0','Správa objednávek',500,50],['8.0','Nákladovost produktu',700,160],['9.0','Administrace dodání',300,50],['2.0','Časový plán výroby',500,160],['7.0','Řízení skladu produktů',300,270],['3.0','Řízení výroby',500,270],['4.0','Řízení materiálu a energie',700,270],['6.0','Zajištění kvality',300,380],['5.0','Nákup',700,380],['10.0','Řízení údržby',500,380],['','Výzkum, vývoj, inženýring',100,160],['','Marketing a prodej',100,50]];
const PIL={'Výroba':[['3.0'],['2.0','4.0'],'<b>Řízení operací výroby</b>: koordinuje, usměrňuje, řídí a monitoruje funkce, které používají suroviny, energii, zařízení, personál a informace k vytvoření výrobku. Hlavní pilíř, zahrnuje celé 3.0 a části 2.0 a 4.0.'],
'Kvalita':[[],['6.0'],'<b>Řízení operací kvality</b>: měří, vyhodnocuje a oznamuje kvalitu výrobku (laboratoř, zkoušky, uvolnění šarže). Část funkce 6.0.'],
'Sklad':[[],['7.0','4.0'],'<b>Řízení operací skladování</b>: sleduje skladový stav výrobků a materiálu a jejich pohyb během výroby. Části 7.0 a 4.0.'],
'Údržba':[[],['10.0'],'<b>Řízení operací údržby</b>: udržuje výrobní zařízení, nástroje a příslušenství dostupné a připravené pro výrobu. Část 10.0.'],
'Celé MOM (L3)':[['3.0'],['2.0','4.0','6.0','7.0','10.0'],'Oblast MOM (úroveň 3) = sjednocení 4 pilířů. Elipsy 3.0 celá, 2.0, 4.0, 6.0, 7.0 a 10.0 jen zčásti – jejich zbytek patří do L4.'],
'Jen ERP (L4)':[['1.0','5.0','8.0','9.0'],['2.0','4.0','6.0','7.0','10.0'],'Čistě podnikové funkce (L4): 1.0 správa objednávek, 5.0 nákup, 8.0 nákladovost, 9.0 administrace dodání + podnikové části sdílených funkcí. Marketing a prodej a Výzkum, vývoj a inženýring se do analýzy nepočítají.']};
{const fl=[['1.0','2.0'],['2.0','3.0'],['3.0','4.0'],['4.0','5.0'],['3.0','6.0'],['3.0','7.0'],['7.0','9.0'],['1.0','9.0'],['3.0','8.0'],['3.0','10.0'],['10.0','5.0'],['6.0','7.0'],['1.0','8.0'],['2.0','7.0'],['4.0','8.0'],['6.0','10.0']];const P=Object.fromEntries(FN.filter(f=>f[0]).map(f=>[f[0],f]));
 let h=fl.map(([a,b])=>`<line x1="${P[a][2]}" y1="${P[a][3]}" x2="${P[b][2]}" y2="${P[b][3]}" stroke="var(--line)" stroke-width="1.3"/>`).join('');
 h+=FN.map(f=>`<g class="fn" data-id="${f[0]}"><ellipse cx="${f[2]}" cy="${f[3]}" rx="${Math.max(84,Math.round(f[1].length*3.7+14))}" ry="${f[0]?24:20}" ${f[0]?'':'stroke-dasharray="3 3"'}/><text x="${f[2]}" y="${f[3]+(f[0]?-3:4)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">${f[1]}</text>${f[0]?`<text x="${f[2]}" y="${f[3]+12}" text-anchor="middle" font-size="11" fill="var(--ink)">(${f[0]})</text>`:''}</g>`).join('');
 $('#f12').innerHTML=h;
 const pil=k=>{$$('#pilBtns button').forEach(b=>b.classList.toggle('on',b.textContent===k));const [full,part,txt]=PIL[k];$$('#f12 .fn').forEach(g=>{g.classList.toggle('full',full.includes(g.dataset.id));g.classList.toggle('part',part.includes(g.dataset.id))});$('#pilInfo').innerHTML=`<h4>${k}</h4><p>${txt}</p><p class="src">Plná červená = celá funkce, žlutá s čárkovaným okrajem = jen část funkce. Čáry naznačují toky dat (zjednodušeno).</p>`};
 $('#pilBtns').innerHTML=Object.keys(PIL).map(k=>`<button type="button">${k}</button>`).join('');
 $('#pilBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pil(b.textContent)});pil('Výroba')}

/* ---------- MOM production pillar ---------- */
{const E=[['Řízení výrobních zdrojů',300,108],['Detailní plánování výroby',500,108],['Správa definic výrobku',110,200],['Dispečink výroby',380,200],['Sledování (trasování) výroby',690,140],['Analýza výkonnosti',575,235],['Řízení provádění výroby',300,320],['Sběr dat výroby',680,320]];
 const A=[[110,62,110,172],[300,80,300,62],[500,62,500,80],[690,112,690,62],[150,224,234,300],[480,132,420,176],[360,224,320,294],[300,346,300,370],[680,370,680,348],[650,297,612,261],[560,210,515,136],[334,132,358,176],[110,226,150,370]];
 let h=`<path d="M700 294 V168" fill="none" stroke="var(--sl)" stroke-width="1.8" marker-end="url(#ar)"/>`+A.map(a=>`<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="var(--sl)" stroke-width="1.8" marker-end="url(#ar)"/>`).join('');
 h+=E.map(e=>`<ellipse cx="${e[1]}" cy="${e[2]}" rx="94" ry="26" fill="var(--bg)" stroke="var(--red)" stroke-width="2"/><text x="${e[1]}" y="${e[2]+4}" font-weight="600">${e[0]}</text>`).join('');
 $('#momE').outerHTML=h}

/* ---------- OLAP cube ---------- */
{const c=4,r=3,d=3,s=38,ox=40,oy=70,dx=22,dy=-14;let h=`<rect x="${ox}" y="${oy}" width="${c*s}" height="${r*s}" fill="var(--red)" fill-opacity=".22" stroke="none"/>`;
 for(let i=0;i<=c;i++)h+=`<line x1="${ox+i*s}" y1="${oy}" x2="${ox+i*s}" y2="${oy+r*s}"/><line x1="${ox+i*s}" y1="${oy}" x2="${ox+i*s+d*dx}" y2="${oy+d*dy}"/>`;
 for(let j=0;j<=r;j++)h+=`<line x1="${ox}" y1="${oy+j*s}" x2="${ox+c*s}" y2="${oy+j*s}"/><line x1="${ox+c*s}" y1="${oy+j*s}" x2="${ox+c*s+d*dx}" y2="${oy+j*s+d*dy}"/>`;
 for(let k=0;k<=d;k++)h+=`<line x1="${ox+k*dx}" y1="${oy+k*dy}" x2="${ox+c*s+k*dx}" y2="${oy+k*dy}"/><line x1="${ox+c*s+k*dx}" y1="${oy+k*dy}" x2="${ox+c*s+k*dx}" y2="${oy+r*s+k*dy}"/>`;
 $('#cube').outerHTML=h}

/* ---------- OEE ---------- */
function oee(){const v=id=>Math.max(0,+$('#'+id).value||0);const S=v('oS'),B=v('oB'),D=v('oD'),C=v('oC'),T=v('oT'),G=v('oG'),K=v('oK');
 const pl=S-B,run=pl-D;if(pl<=0||run<=0||T<=0||K<=0){$('#oeeBars').innerHTML='<p>Zkontroluj zadané časy a kusy.</p>';$('#oeeTxt').textContent='';return}
 const A=run/pl,P=C*T/(run*60),Q=G/T,O=A*P*Q,U=pl/K,TE=O*U,pc=x=>Studovna.num(x*100,1)+' %',pcv=x=>Studovna.nv(x*100,1)+' %';
 const rows=[['Dostupnost',A],['Výkon',P],['Kvalita',Q],['OEE',O,1],['Využití',U],['TEEP',TE,1]];
 $('#oeeBars').innerHTML=rows.map(r=>`<div class="${r[2]?'tot':''}"><span>${r[0]}</span><span><i style="width:${Math.min(100,r[1]*100)}%"></i></span><span>${pc(r[1])}</span></div>`).join('');
 $('#oeeTxt').innerHTML=`Plánovaný čas = ${S} − ${B} = ${Studovna.nv(pl,0)} min; provozní čas = ${pl} − ${D} = ${Studovna.nv(run,0)} min.<br>Výkon = ${C} s × ${T} ks / (${run} × 60 s). OEE = ${pcv(A)} × ${pcv(P)} × ${pcv(Q)} = ${pcv(O)}.<br>TEEP = OEE × (${pl} / ${K}) = ${pcv(TE)}.`+(P>1?'<br><b style="color:var(--red)">Výkon nad 100 % – ideální takt je zadaný příliš pomalý.</b>':'')}
['oS','oB','oD','oC','oT','oG','oK'].forEach(id=>$('#'+id).addEventListener('input',oee));oee();

/* ---------- ER diagram ---------- */
{const ent=[['Zákazník',10,30,['PK ZakaznikID','Jmeno','Mesto','PSC']],['Objednávka',200,30,['PK ObjednavkaID','FK ZakaznikID','Datum','Stav']],['Položka objednávky',390,30,['PK PolozkaID','FK ObjednavkaID','FK ProduktID','Mnozstvi','ProdejniCena']],['Produkt',390,185,['PK ProduktID','Nazev','KatalogCena']]];
 let h=ent.map(([n,x,y,a])=>{const hh=30+a.length*17;return `<rect x="${x}" y="${y}" width="130" height="${hh}" rx="4" fill="var(--bg)" stroke="var(--ink)"/><rect x="${x}" y="${y}" width="130" height="22" rx="4" fill="var(--sl)"/><text x="${x+65}" y="${y+15}" text-anchor="middle" fill="#fff" font-weight="700">${n}</text>`+a.map((t,i)=>`<text x="${x+8}" y="${y+38+i*17}" font-size="11.5" ${t.startsWith('PK')?'font-weight="700"':''} fill="${t.startsWith('FK')?'var(--red)':'var(--ink)'}">${t}</text>`).join('')}).join('');
 const L=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink)" stroke-width="1.4"/>`;
 /* relationship lines: bar = 1 (near the „one“ side), crow's foot = N; gaps wide enough for the 1 : N labels */
 h+=L(140,70,200,70)+L(148,64,148,76)+L(186,70,200,63)+L(186,70,200,77);
 h+=L(330,70,390,70)+L(338,64,338,76)+L(376,70,390,63)+L(376,70,390,77);
 h+=L(455,185,455,145)+L(449,177,461,177)+L(455,157,448,145)+L(455,157,462,145);
 h+=`<text x="170" y="60" text-anchor="middle" font-size="11" fill="var(--mut)">1 : N</text><text x="360" y="60" text-anchor="middle" font-size="11" fill="var(--mut)">1 : N</text><text x="468" y="169" font-size="11" fill="var(--mut)">N : 1</text><text x="10" y="215" font-size="11" fill="var(--mut)">M:N Objednávka–Produkt rozbitá</text><text x="10" y="230" font-size="11" fill="var(--mut)">vazební entitou Položka objednávky</text>`;
 $('#er').outerHTML=h}

/* ---------- Normalization ---------- */
const tb=(name,head,rows,bad)=>`${name?`<h5>${name}</h5>`:''}<div class="scroll"><table><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((x,i)=>`<td class="${bad&&bad.includes(i)?'bad':''}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const NF=[['Výchozí stav',()=>tb('',['ID','Datum','Zákazník','Město_PSČ','Položky (text)','Celkem'],[['1001','2025-03-01','Jan Novák','Praha, 110 00','Šroub M8 (100 ks, 2 Kč); Matka M8 (200 ks, 0,5 Kč)','300 Kč'],['1002','2025-03-05','Jan Novák','Praha, 110 00','Matka M8 (300 ks, 0,5 Kč)','150 Kč'],['1003','2025-03-10','Eva Černá','Brno, 602 00','Šroub M6 (50 ks, 1,5 Kč); Podložka M6 (50 ks, 0,5 Kč)','100 Kč']],[3,4])+'<p><b>Problémy:</b> neatomické hodnoty (seznam položek v jedné buňce, Město_PSČ spojené), nelze spočítat „kolik šroubů M8 se prodalo“, redundance jména a adresy.</p>'],
['1. NF',()=>tb('',['ID (PK)','Produkt (PK)','Datum','Zákazník','Město','PSČ','Množství','Cena_ks'],[['1001','Šroub M8','2025-03-01','Jan Novák','Praha','110 00','100','2,00'],['1001','Matka M8','2025-03-01','Jan Novák','Praha','110 00','200','0,50'],['1002','Matka M8','2025-03-05','Jan Novák','Praha','110 00','300','0,50'],['1003','Šroub M6','2025-03-10','Eva Černá','Brno','602 00','50','1,50'],['1003','Podložka M6','2025-03-10','Eva Černá','Brno','602 00','50','0,50']],[2,3,4,5])+'<p><b>Pravidlo 1. NF:</b> každá buňka obsahuje jedinou atomickou hodnotu a řádek nemá opakující se skupiny (žádné Sklad1, Sklad2). Klíč je složený (ID, Produkt).</p><p><b>Zbývající problém:</b> Datum a Zákazník závisí jen na <b>části klíče</b> (ID), ne na produktu → porušení 2. NF; anomálie mazání: smažu objednávku 1003 a ztratím Evu Černou.</p>'],
['2. NF',()=>tb('Objednávka',['ID (PK)','Datum','Zákazník','Město','PSČ'],[['1001','2025-03-01','Jan Novák','Praha','110 00'],['1002','2025-03-05','Jan Novák','Praha','110 00'],['1003','2025-03-10','Eva Černá','Brno','602 00']],[3,4])+tb('Položka objednávky',['ID (PK)','Obj_ID (FK)','Produkt','Množství','Cena_ks'],[['1','1001','Šroub M8','100','2,00'],['2','1001','Matka M8','200','0,50'],['3','1002','Matka M8','300','0,50'],['4','1003','Šroub M6','50','1,50'],['5','1003','Podložka M6','50','0,50']],[4])+'<p><b>Pravidlo 2. NF:</b> je v 1. NF a žádný neklíčový atribut nezávisí na pouhé <b>části</b> složeného klíče. (Tabulka s jednoduchým PK je ve 2. NF automaticky.)</p><p><b>Zbývající problém:</b> tranzitivní závislosti ID → Zákazník → Město, PSČ a Produkt → Cena_ks (katalogová cena patří produktu).</p>'],
['3. NF',()=>tb('Zákazník',['ID (PK)','Jméno','Město','PSČ'],[['1','Jan Novák','Praha','110 00'],['2','Eva Černá','Brno','602 00']])+tb('Objednávka',['ID (PK)','Zakaznik_ID (FK)','Datum'],[['1001','1','2025-03-01'],['1002','1','2025-03-05'],['1003','2','2025-03-10']])+tb('Produkt',['ID (PK)','Název','Katalogová cena'],[['P1','Šroub M8','2,00'],['P2','Matka M8','0,50'],['P3','Šroub M6','1,50'],['P4','Podložka M6','0,50']])+tb('Položka objednávky',['Obj_ID (FK)','Produkt_ID (FK)','Množství','Skutečná prodejní cena'],[['1001','P1','100','2,00'],['1001','P2','200','0,50'],['1002','P2','300','0,50'],['1003','P3','50','1,50'],['1003','P4','50','0,50']])+'<p><b>Pravidlo 3. NF:</b> je ve 2. NF a žádný neklíčový atribut nezávisí na jiném neklíčovém (žádné tranzitivní závislosti PK → X → Y). Každý fakt je na jednom místě, zákazníka i produkt lze evidovat bez objednávky. Skutečná prodejní cena v položce není redundance – je to cena v okamžiku nákupu.</p>']];
function nf(i){$$('#nfBtns button').forEach((b,k)=>b.classList.toggle('on',k===i));$('#nfOut').innerHTML=NF[i][1]()}
$('#nfBtns').innerHTML=NF.map(n=>`<button type="button">${n[0]}</button>`).join('');
$('#nfBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(b)nf([...b.parentNode.children].indexOf(b))});nf(0);

/* ---------- Database demos: rows are built once, afterwards only classes and cell values change (nothing jumps) ---------- */
const dbt=(cap,head,rows)=>`<table class="dbt"><caption>${cap}</caption><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(([k,...c])=>`<tr data-k="${k}">${c.map(x=>`<td${x==='NULL'?' class="nul"':''}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

/* deleting a parent row: CASCADE, RESTRICT and SET NULL next to each other */
{const V=[['CASCADE',true,'Objednávky zmizely s ním.'],['RESTRICT',false,'Databáze smazání odmítla, nic se nezměnilo.'],['SET NULL',true,'Objednávky zůstaly, jen nevíš čí.']];
 const host=$('#delDemo'),btn=$('#delBtn');let del=true;
 host.innerHTML=V.map(v=>`<div class="card"><h4>ON DELETE ${v[0]}</h4>${dbt('Zákazník',['ID','Jméno'],[['p1','1','Jan Novák'],['p2','2','Eva Černá']])}${dbt('Objednávka',['ID','ZákazníkID'],[['c1','1001','1'],['c1','1002','1'],['c2','1003','2']])}<p class="dbv" aria-live="polite"></p></div>`).join('');
 const paint=()=>{btn.textContent=del?'Vrátit Jana zpět':'Smazat Jana Nováka';
  [...host.children].forEach((c,i)=>{const [n,,txt]=V[i],gone=del&&i!==1;
   c.querySelector('[data-k=p1]').classList.toggle('gone',gone);
   c.querySelectorAll('[data-k=c1]').forEach(r=>{r.classList.toggle('gone',del&&n==='CASCADE');const td=r.lastElementChild,nul=del&&n==='SET NULL';td.textContent=nul?'NULL':'1';td.classList.toggle('nul',nul)});
   c.querySelector('.dbv').textContent=del?txt:'Jan má dvě objednávky, Eva jednu.'})};
 btn.addEventListener('click',()=>{del=!del;paint()});paint()}

/* INNER and LEFT JOIN next to each other; the chosen customer is highlighted in every table */
{const C=[['1','Jan Novák'],['2','Eva Černá'],['3','Petr Malý']],O=[['1001','1'],['1002','1'],['1003','2']];
 const T=['Jan má dvě objednávky, v obou výsledcích je proto dvakrát.','Eva má jednu objednávku, v obou výsledcích je jednou.','Petr ještě nic neobjednal. INNER JOIN ho vynechá, LEFT JOIN ho nechá a místo objednávky doplní NULL.'];
 const inner=O.map(([o,c])=>[c,C[c-1][1],o]),left=C.flatMap(([c,n])=>{const r=inner.filter(x=>x[0]===c);return r.length?r:[[c,n,'NULL']]});
 $('#joinSrc').innerHTML='<div>'+dbt('Zákazník',['ID','Jméno'],C.map(c=>[c[0],...c]))+'</div><div>'+dbt('Objednávka',['ID','ZákazníkID'],O.map(o=>[o[1],...o]))+'</div>';
 $('#joinRes').innerHTML=[['Zákazník INNER JOIN Objednávka',inner],['Zákazník LEFT JOIN Objednávka',left]].map(([n,r])=>`<div class="card"><h4>${n}</h4>${dbt('Výsledek',['Jméno','Objednávka'],r)}</div>`).join('');
 const B=$('#joinBtns');B.innerHTML=C.map(c=>`<button type="button">${c[1]}</button>`).join('');
 const sel=i=>{[...B.children].forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});$$('#joinDemo tbody tr').forEach(r=>r.classList.toggle('pickd',r.dataset.k===C[i][0]));$('#joinSt').textContent=T[i]};
 B.addEventListener('click',e=>{const b=e.target.closest('button');if(b)sel([...B.children].indexOf(b))});sel(2)}

/* two buyers and the last item: no lock × row lock, both run on the same clock */
{const P=[
  {n:'Bez zámku',ok:false,end:'prodáno 2× totéž',ev:[['Anna přečte: 1 kus',1,0],['Boris přečte: taky 1 kus',1,0],['Anna koupí a zapíše 0',0,1],['Boris koupí a zapíše 0',0,2]]},
  {n:'Se zámkem řádku',ok:true,end:'prodáno jednou',ev:[['Anna přečte: 1 kus a řádek zamkne',1,0],['Boris chce číst, musí počkat',1,0],['Anna koupí, zapíše 0 a odemkne',0,1],['Boris přečte 0: vyprodáno',0,1]]}];
 const host=$('#race'),bar=$('#raceBar'),N=4;let k=0,timer=0,vis=true;
 host.innerHTML=P.map(p=>`<div class="card rc"><h4>${p.n}</h4><p class="cnt"><span>sklad <b class="nv"></b> ks</span><span>prodáno <b class="nv"></b> ks</span></p><ol>${p.ev.map(e=>`<li>${e[0]}</li>`).join('')}</ol><p class="end" aria-live="polite"></p></div>`).join('');
 const paint=()=>[...host.children].forEach((c,i)=>{const p=P[i],e=k?p.ev[k-1]:[0,1,0],v=c.querySelectorAll('.nv');v[0].textContent=e[1];v[1].textContent=e[2];
  [...c.querySelectorAll('li')].forEach((l,q)=>{l.classList.toggle('now',q===k-1);l.classList.toggle('past',q<k-1)});
  c.querySelector('.end').innerHTML=k===N?Studovna.verdict(p.ok,p.end):''});
 const B=(t,l,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label',l);b.title=l;b.onclick=f;bar.appendChild(b);return b};
 const stop=()=>{clearInterval(timer);timer=0;pb.textContent='▶';pb.title='Spustit';pb.setAttribute('aria-label','Spustit')};
 const step=()=>{k=k===N?0:k+1;paint()};
 const pb=B('▶','Spustit',()=>{if(timer)return stop();if(k===N)k=0;step();pb.textContent='❚❚';pb.title='Pozastavit';pb.setAttribute('aria-label','Pozastavit');timer=setInterval(()=>{if(!vis)return;step();if(k===N)stop()},1600)});
 B('Krok','Krok',()=>{stop();step()});B('↺','Od začátku',()=>{stop();k=0;paint()});
 if(window.IntersectionObserver)new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting}).observe(host);
 paint()}

/* B+ tree: 18 keys in 6 linked leaves, the path to the chosen key is highlighted */
{const W=32,H=28,LY=150,IY=82,leaf=i=>({x:12+i*112,keys:[1,2,3].map(q=>i*3+q)}),cx=(n)=>n.x+n.keys.length*W/2;
 const root={x:324,y:14,keys:[10]},inn=[{x:140,y:IY,keys:[4,7]},{x:476,y:IY,keys:[13,16]}],lv=[0,1,2,3,4,5].map(i=>({...leaf(i),y:LY}));
 const nd=(n,id)=>`<g class="nd" data-n="${id}">`+n.keys.map((t,i)=>`<rect data-v="${t}" x="${n.x+i*W}" y="${n.y}" width="${W}" height="${H}"/><text x="${n.x+(i+.5)*W}" y="${n.y+19}" text-anchor="middle">${t}</text>`).join('')+'</g>';
 const ed=(a,s,b,id)=>`<path class="ed" data-n="${id}" d="M${a.x+s*W} ${a.y+H} L${cx(b)} ${b.y}"/>`;
 $('#bpt').innerHTML='<defs><marker id="bpa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" fill="var(--mut)"/></marker></defs>'+
  inn.map((n,i)=>ed(root,i,n,'i'+i)).join('')+lv.map((n,i)=>ed(inn[i/3|0],i%3,n,'l'+i)).join('')+
  lv.slice(1).map((n,i)=>`<path class="ed" marker-start="url(#bpa)" marker-end="url(#bpa)" d="M${lv[i].x+3*W} ${LY+H/2} H${n.x}"/>`).join('')+
  nd(root,'r')+inn.map((n,i)=>nd(n,'i'+i)).join('')+lv.map((n,i)=>nd(n,'l'+i)).join('')+
  '<text class="m" x="12" y="33">rozcestí: méně než 10 vlevo, ostatní vpravo</text><text class="m" x="12" y="206">listy: hodnoty a odkazy na řádky, navzájem propojené</text>';
 const show=v=>{const l=Math.floor((v-1)/3),on=['r','i'+(l/3|0),'l'+l];$$('#bpt [data-n]').forEach(e=>e.classList.toggle('on',on.includes(e.dataset.n)));$$('#bpt rect').forEach(r=>r.classList.toggle('hit',+r.dataset.v===v&&r.parentNode.dataset.n==='l'+l));
  /* narrow screens: keep the found leaf in view */
  const d=$('#bpt').parentNode;if(d.scrollWidth>d.clientWidth)d.scrollLeft=(lv[l].x+48)/680*d.scrollWidth-d.clientWidth/2};
 const c=Studovna.ui.controls($('#bptCtl'),[{id:'v',label:'Hledané ID',min:1,max:18,step:1,value:8,int:true}],p=>show(Math.round(p.v)));show(c.v)}

/* lost connection: the same record without and with a buffer at the machine */
Studovna.whenHot($('#sfA'),()=>{const f=t=>62+7*Math.sin(t*.9)+2*Math.sin(t*2.3),seg=(a,b)=>Studovna.linspace(a,b,80).map(t=>[t,f(t)]),A=4,B=6.5;
 const base={h:210,left:46,x:{label:'t [min]',min:0,max:10,step:2},y:{label:'T [°C]',min:50,max:75,step:5},areas:[{x0:A,x1:B,y0:50,y1:75,c:4}],notes:[{x:(A+B)/2,y:73,text:'výpadek',anchor:'middle'}]};
 const s=[{data:seg(0,A),c:1,label:'uloženo hned'},{data:seg(B,10),c:1}];
 Studovna.plot($('#sfA'),{...base,title:'Bez vyrovnávací paměti: díra',legend:true,series:s});
 Studovna.plot($('#sfB'),{...base,title:'S vyrovnávací pamětí: úplný záznam',legend:true,series:[...s,{data:seg(A,B),c:3,label:'doposláno později'}]})});

}
