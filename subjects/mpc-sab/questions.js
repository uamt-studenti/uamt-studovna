{
const {R,pick,shuf,sample,uniq,fmt,texn,S,SA,M,TF,MT,OR,NU,TB,cls,tfPool,add,topics,sections}=Studovna.drill;
const names={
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
};
topics(names);
sections({
 ...names,
 'stroj':'Co už je stroj',
 'neuplne':'Neúplné zařízení čeká na zabudování',
 'soubor':'Kdy z více strojů vznikne soubor',
 'predpisy':'Směrnici provádí stát, nařízení EU se použije přímo',
 'normy':'Co lze doložit harmonizovanou normou',
 'vyrobce':'Co musí zajistit výrobce',
 'posouzeni':'Od vymezení stroje k rozhodnutí o riziku',
 'tri-kroky':'Tři kroky snižování rizika v pořadí přednosti',
 'retezec':'Co musí umět vstup, logika a výstup',
 'zastaveni':'Kategorie zastavení podle IEC 60204-1',
 'nouzove-zastaveni':'Nouzové zastavení má přednost ve všech režimech',
 'volba-krytu':'Pevný kryt, pohyblivý kryt, nebo optická závora?',
 'blokovani':'Blokování hlídá stav, jištění drží dveře',
 'snimace-krytu':'Typ snímače určuje princip a kódování ovládače',
 'vzdalenost':'Kolik prostoru potřebuje stroj na zastavení?',
 'robot':'Dvě zóny robotického pracoviště',
 'pl-uroven':'Od rizika k požadované a dosažené úrovni',
 'pl-kategorie':'Co se stane při poruše jednoho prvku?',
 'pl-cykly':'Kolikrát za rok stykač opravdu sepne?',
 'pl-diagnostika':'Jakou část nebezpečných poruch zachytíme?',
 'pl-sistema':'Jak sestavit model v nástroji SISTEMA',
 'sil-architektury':'Co vydrží hardware a co zjistí diagnostika?',
 'sil-vypocet':'Jak sečíst příspěvky a posoudit výsledek',
 'spis':'Jak sestavit technický spis',
 'prohlaseni':'Kdo podepisuje a co podpis pokrývá',
 'emc':'Elektromagnetická kompatibilita je obousměrná',
 'lvd':'Rozsah nízkého napětí sám neurčí postup pro stroj',
 'pospojovani':'Jakou cestu má poruchový proud',
 'zkousky':'Jak číst protokol podle EN 60204-1',
 'zamestnavatel':'Povinnosti po převzetí',
 'kontroly':'Kdy a podle čeho kontrolovat',
 'uprava':'Jak zabezpečit starší zařízení',
 'zmena':'Kdy může úpravce převzít roli výrobce',
 'vrstvy':'Co mění programátor',
 'nesouhlas':'Jak číst dva kanály',
 'verze':'Od změny zadání k nové verzi',
 'plan-zkousek':'Nejdřív urči, co znamená „vyhovuje“',
 'odpovednost':'Kdo potvrdí výsledek po změně?',
 'rozhrani':'Od nebezpečí k rozhraní'
});

/* Machinery legislation and conformity */
add('shoda',0,2,'stroj',()=>M('Na které znaky se zaměříš při zařazení běžného motorového stroje podle základní definice ve směrnici 2006/42/ES?',
 ['Vzájemně spojené části','Alespoň jedna pohyblivá část','Určená aplikace celku','Pohon jiný než přímo působící síla člověka nebo zvířete'],
 ['Povinná přítomnost PLC','Nutnost napájení výhradně ze sítě','Nejméně dvě samostatné osy pohybu','Pevné ukotvení k podlaze'],
 'U základního případu rozhoduje účel, spojení částí, pohyb a pohon. Zvlášť jsou v definici řešena například ručně poháněná zdvihací zařízení.',{n:5,minGood:2}));
add('shoda',0,3,'predpisy',()=>{
  const [date,reg]=pick([['20. 12. 2026',false],['19. 1. 2027',false],['20. 1. 2027',true],['6. 2. 2027',true]]);
  const acts=['Směrnice 2006/42/ES','Nařízení (EU) 2023/1230','Směrnice 2009/104/ES','Směrnice 2014/30/EU'];
  return SA('Který strojní předpis EU obecně určuje shodu nové baličky poprvé uvedené na trh EU dne '+date+'?',acts[+reg],acts,'Obecné datum použitelnosti nařízení je 20. 1. 2027. Rozhoduje první uvedení na trh, nikoli datum objednávky.');
});
add('shoda',0,2,'predpisy',()=>MT('Přiřaď předpis EU k českému provedení ve výuce pro rok 2026.',shuf([
  ['Stroje 2006/42/ES','NV 176/2008 Sb.'],['EMC 2014/30/EU','NV 117/2016 Sb.'],['LVD 2014/35/EU','NV 118/2016 Sb.']
]),'Směrnice členský stát provádí vnitrostátním právem. Nařízení EU se použije přímo.',['NV 378/2001 Sb.']));
add('shoda',0,3,'normy',()=>cls([
  ['zásady posuzování rizik napříč stroji','A'],['obecná metodika snížení rizik','A'],['bezpečné vzdálenosti napříč stroji','B1'],['společné požadavky na kryty','B2'],['zvláštní bezpečnostní požadavky na konkrétní druh lisů','C']
],['A','B1','B2','C'],x=>'Který typ bezpečnostní normy řeší '+x+'?',p=>p[0]+' → '+p[1]+'. A stanovuje obecné zásady, B1 hlediska, B2 ochranné prostředky a C konkrétní stroje.'));
add('shoda',0,3,'normy',()=>M('Co prověříš před uplatněním předpokladu shody z harmonizované normy?',[
  'Odkaz v Úředním věstníku EU pro příslušný předpis','Konkrétní vydání','Rozsah pokrytých požadavků','Omezení a datum ukončení předpokladu shody'
],['Stačí národní předpona ČSN','Stačí shodný název starší edice','Rozhoduje schválení nákupním oddělením','Předpoklad automaticky pokrývá celý stroj'],'Předpoklad platí v rozsahu zveřejněného odkazu a pokrytých požadavků.',{n:5,minGood:2}));
add('shoda',0,3,'stroj',()=>tfPool([
  ['Balička, které chybí pouze připojení k síti, je nutně neúplné strojní zařízení.',0,'Samotné připojení v místě použití může chybět i u hotového stroje.'],
  ['Funkční stroj bez povinného krytu lze automaticky prodávat jako neúplný.',0,'Chybějící ochrana sama nemění zamýšlený účel a funkčnost stroje.'],
  ['Do definice stroje může spadat i ruční zařízení určené ke zdvihání břemen.',1,'Zdvihání břemen je zvláštní případ i pro přímou lidskou sílu.']
]));
add('shoda',0,3,'neuplne',()=>M('Které dokumenty má integrátor dostat s neúplným zařízením podle strojního předpisu?',[
  'Návod k montáži','Prohlášení o zabudování'
],['Prohlášení o shodě budoucí linky','Kompletní výrobní spis dodavatele','Provozní deník budoucí linky','Protokol validace dosud neexistujícího celku'],'Výrobce modulu vymezí podmínky zabudování a splněné požadavky. Shodu celku doloží integrátor.',{n:4,minGood:2}));
add('shoda',0,3,'soubor',()=>M('Podle čeho posoudíš, zda několik strojů tvoří funkční soubor?',[
  'Společný výrobní účel','Funkční vazby ovlivňující bezpečnost','Společné řízení celku'
],['Shodný rok výroby','Jedno inventární středisko','Stejná značka měničů','Společná hala sama o sobě'],'Rozhodují funkce, řízení a vzájemné působení strojů. Umístění ani dodavatel samy o sobě nestačí.',{n:5,minGood:3}));
add('shoda',0,3,'vyrobce',()=>OR('Seřaď hlavní milníky uvedení nového stroje na trh. Předpokládej úspěch bez návratu k návrhu.',[
  'Vymez účel a použitelné předpisy','Posuď rizika a realizuj ochrany','Dokonči ověření a posouzení shody','Vydej prohlášení o shodě a připoj CE','Uveď výrobek na trh'
],'Ochrany vycházejí z rizik. Prohlášení může následovat až po prokázání shody.'));
add('shoda',0,2,'vyrobce',()=>tfPool([
  ['Pro kategorie z přílohy I části A nařízení 2023/1230 stačí samotné interní řízení výroby.',0,'Článek 25 pro část A vyžaduje postup s účastí oznámeného subjektu.'],
  ['I integrátor vyrábějící linku pro vlastní použití může být jejím výrobcem.',1,'Výrobce musí vyřešit i bezpečnost nového celku uváděného do provozu pro vlastní účely.'],
  ['Bez harmonizované normy lze požadavky doložit jiným vhodným technickým řešením.',1,'Je třeba doložit splnění požadavků a zvolit přípustný postup posouzení shody.']
]));

/* Documentation and declarations */
add('dokumentace',0,2,'spis',()=>cls([
  ['interní výpočty pevnosti krytu','Výrobní'],['analýza rizik výrobce','Výrobní'],['předaný návod k obsluze','Průvodní'],['záznam provozovatele o poslední kontrole','Provozní'],['místní předpis údržby','Provozní']
],['Výrobní','Průvodní','Provozní'],x=>'Do které původní skupiny dokumentů patří '+x+'?',p=>p[0]+' → '+p[1]+'. Rozliš důkazy výrobce, dokumenty předávané uživateli a záznamy z používání.'));
add('dokumentace',0,3,'spis',()=>M('Co umožňuje v technickém spisu dohledat, proč je kryt bezpečný?',[
  'Výkres a rozměry','Popis rizika','Protokol ověření','Příslušné technické požadavky'
],['Objednací cena krytu','Dodací lhůta','Faktura za montáž','Seznam zákazníků'],'Propoj požadavek s řešením a ověřením konkrétní verze.',{n:5,minGood:2}));
add('dokumentace',0,3,'spis',()=>M('Co má uživatel zjistit z návodu k údržbě pohonu?',[
  'Jak bezpečně připravit zásah','Jaká zbytková rizika trvají','Jaké ochranné prostředky potřebuje','Jak bezpečně obnovit provoz'
],['Kompletní interní výpočty dodavatele','Zdrojový kód celé řídicí jednotky jako povinnou přílohu','Budoucí výsledky pravidelných kontrol','Podpisy dosud nezaškolené obsluhy'],'Návod musí umožnit bezpečnou činnost včetně přípravy a návratu do provozu.',{n:5,minGood:2}));
add('dokumentace',0,2,'dokumentace',()=>MT('Přiřaď dokument k odpovědné roli.',sample([
  ['Prohlášení o shodě linky','Výrobce linky'],['Prohlášení o zabudování dodaného pohonu','Výrobce neúplného pohonu'],['MPBP pracoviště','Zaměstnavatel'],['Certifikát EU přezkoušení typu','Oznámený subjekt']
],3),'Odpovědnost za produkt zůstává výrobci i při účasti oznámeného subjektu.'));
add('dokumentace',0,3,'prohlaseni',()=>MT('Přiřaď název dokumentu pro daný právní režim.',shuf([
  ['Hotový stroj podle 2006/42/ES','ES prohlášení o shodě'],['Hotový stroj podle 2023/1230','EU prohlášení o shodě'],['Neúplné zařízení podle 2023/1230','EU prohlášení o zabudování']
]),'Označení ES či EU vychází z předpisu, druh prohlášení z úplnosti zařízení.'));
add('dokumentace',0,2,'prohlaseni',()=>M('Které údaje očekáváš v ES prohlášení o shodě stroje podle 2006/42/ES?',[
  'Výrobce a adresa','Identifikace stroje','Příslušné předpisy','Osoba pověřená sestavením dokumentace','Místo, datum a podpis oprávněné osoby'
],['Celý program PLC','Všechny záznamy z budoucí údržby','Úplné schéma každé svorkovnice','Povinně číslo zkušebny u každého stroje'],'Prohlášení identifikuje výrobek, odpovědnou osobu a deklarovaný rozsah shody. Důkazy patří do spisu.',{n:5,minGood:2}));
add('dokumentace',0,2,'spis',()=>tfPool([
  ['Podle 2006/42/ES začíná u série desetiletá lhůta dostupnosti technického spisu výrobou posledního kusu.',1,'U série sleduj poslední vyrobenou jednotku.'],
  ['Podle nařízení 2023/1230 běží desetiletá lhůta pro dokumentaci od objednávky.',0,'Výchozí událostí je uvedení na trh nebo do provozu.'],
  ['Výrobce musí běžně odevzdat obsluze úplný výrobní spis.',0,'Obsluha potřebuje průvodní dokumentaci. Výrobce udržuje spis dostupný příslušným orgánům.']
]));
add('dokumentace',0,3,'spis',()=>OR('Uspořádej důkazy od důvodu ochrany k ověření.',[
  'Riziko pořezání za chodu','Požadavek na bezpečné zastavení při otevření','Konkrétní zapojení a verze programu','Výsledek zkoušky dané verze'
],'Požadavek vychází z rizika. Výsledek musí být svázán se zkoušeným provedením.'));
add('dokumentace',0,3,'dokumentace',()=>S('Výrobce změnil '+pick(['brzdu','časování bezpečnostní logiky','typ snímače dveří'])+'. Co udělá s důkazem o době zastavení?','Vyhodnotí dopad a znovu ověří dotčené parametry',[
  'Převezme původní protokol bez posouzení','Přepíše pouze datum staré zkoušky','Použije jen prohlášení dodavatele','Nahradí měření označením CE'
],'Důkaz musí platit pro skutečnou verzi stroje. Změna může ovlivnit ochrannou vzdálenost.'));

/* Electrical safety and EMC */
add('elektro',0,2,'emc',()=>cls([
  ['kolik rušení měnič vysílá po síti','Emise'],['jak čidlo pracuje při rušení z okolí','Odolnost'],['úroveň pole vyzařovaného strojem','Emise'],['zda při elektrostatickém výboji selže vstup','Odolnost']
],['Emise','Odolnost'],x=>'Kterou stránku EMC sleduješ, když zjišťuješ, '+x+'?',p=>p[0]+' → '+p[1]+'. Rozhoduje směr působení rušení.'));
add('elektro',0,3,'emc',()=>M('Při spínání měniče vypadává čidlo. Která opatření souvisejí s EMC?',[
  'Prověřit filtr měniče','Přezkoumat stínění','Omezit souběh silové a signální trasy','Ověřit odolnost vstupu'
],['Přerušit ochranný vodič','Zvýšit mez proudu jističe bez analýzy','Nahradit ověření měřením doběhu','Zkrátit mechanický zdvih krytu'],'Řeš zdroj, cestu i citlivý vstup a ověř výsledek na celé sestavě.',{n:5,minGood:2}));
add('elektro',0,2,'lvd',()=>{
  const [kind,lo,hi]=pick([['střídavé napětí',50,1000],['stejnosměrné napětí',75,1500]]);
  const voltage=pick([24,48,60,110,230,690,1200,1800]);
  return TF('Jmenovité '+kind+' '+voltage+' V leží v napěťovém rozsahu směrnice 2014/35/EU.',voltage>=lo&&voltage<=hi,'Pro '+kind+' platí rozsah '+lo+' až '+hi+' V. Působnost dále závisí na druhu výrobku a výjimkách.');
});
add('elektro',0,3,'lvd',()=>tfPool([
  ['U stroje podle 2006/42/ES se použijí bezpečnostní cíle LVD, ale posouzení elektrických rizik řídí strojní směrnice.',1,'Tak rozděluje ochranu a právní postup příloha I bod 1.5.1.'],
  ['Každý stroj s napájením 400 V musí mít pro celý stroj samostatné prohlášení podle LVD.',0,'Napětí samo nerozhoduje. U stroje v působnosti strojního předpisu řeší elektrická rizika jeho postup.'],
  ['Použití zařízení pod dolní mezí LVD vylučuje veškerá elektrická rizika.',0,'I při nízkém napětí může například vzniknout nebezpečné oteplení.']
]));
add('elektro',0,3,'pospojovani',()=>M('Co patří k ochrannému obvodu běžného stroje s automatickým odpojením v TN?',[
  'Svorka PE','Ochranný vodič motoru','Neživá vodivá kostra motoru','Připojená vodivá konstrukce stroje'
],['Pojistka v cestě PE','Střední vodič N za oddělením PE a N','Spínaný fázový vodič','Kontakt relé přerušující PE'],'Ochranná cesta musí zůstat spojitá a bez spínacích přístrojů.',{n:5,minGood:2}));
add('elektro',0,3,'zkousky',()=>MT('Přiřaď cíl ověření ke zkoušce.',sample([
  ['Odpor mezi PE a kostrou','Spojitost ochranného obvodu'],['Smyčka a vypínací charakteristika v TN','Včasné automatické odpojení'],['Reakce na povel stop','Funkční zkouška'],['Nebezpečný náboj po odpojení','Ochrana před zbytkovým napětím'],['Shoda zapojení se schématem','Porovnání s dokumentací']
],4),'Každá zkouška dokládá jinou vlastnost. Funkční zkouška nedokládá spojitost PE.'));
add('elektro',0,3,'zkousky',()=>S('Spojitost ochranného obvodu u '+pick(['pily','frézky','baličky'])+' v TN vyšla správně. Co ještě potřebuješ pro ověření doby automatického odpojení?',[
  'Impedanci poruchové smyčky a vypínací charakteristiku ochranného přístroje'
],['Pouze napětí ovládacího obvodu','Jenom odpor izolace motoru','Výsledek zkoušky nouzového zastavení','Pouze jmenovitý výkon stroje'],'Smyčka určuje poruchový proud a charakteristika přístroje určuje čas potřebný k odpojení.'));
add('elektro',0,2,'zkousky',()=>M('Co umožní přezkoumat výsledek elektrické zkoušky?',[
  'Verze schématu','Místo měření','Identifikace měřidla','Naměřená hodnota a kritérium','Závěr a odpovědná osoba'
],['Pouze logo CE','Jen příkon stroje','Jen číslo zakázky bez výsledku','Samotný rezervační termín revize'],'Musí jít dohledat co, kde, čím a podle jakého kritéria bylo ověřeno.',{n:5,minGood:2}));
add('elektro',0,2,'pospojovani',()=>tfPool([
  ['Po demontáži dílu smí zůstat ostatní části vyžadující PE bez této ochrany i v provozu.',0,'Ochrana zbývajících částí musí zůstat zachována.'],
  ['Pracovní pospojování pro EMC bez dalšího nahrazuje ochranný obvod.',0,'Jiný účel znamená jiné požadavky. Ochrannou funkci je nutné doložit.'],
  ['Rozsah elektrického ověřování může upřesnit norma typu C pro daný stroj.',1,'Nejprve ověř použitelnost konkrétní výrobkové normy.']
]));

/* Work equipment in service */
add('provoz',0,3,'zamestnavatel',()=>M('Které úkoly řeší zaměstnavatel při používání stroje?',[
  'Volbu vhodného zařízení','Rizika na pracovišti','Školení obsluhy','Plánování údržby a kontrol'
],['Automatické nové CE každý rok','Vydání původního prohlášení za cizího výrobce','Nahrazení všech kontrol školením','Zrušení návodu po zaškolení'],'Bezpečné používání je průběžná povinnost po převzetí výrobku.',{n:5,minGood:2}));
add('provoz',0,2,'zamestnavatel',()=>S('Co znamená normová hodnota podle českého NV č. 378/2001 Sb.?','Konkrétní technický požadavek příslušné české technické normy',[
  'Průměr z posledních tří kontrol','Hodnota dohodnutá pouze s údržbou','Jmenovitý výkon podle štítku bez další vazby','Interní výrobní takt pracoviště'
],'Norma může stanovit například požadavek na bezpečnou vzdálenost.'));
add('provoz',0,3,'kontroly',()=>{
  const months=pick([3,6,9,15,18,24]);
  return TF('Provozovatel v ČR plánuje následné kontroly vždy po '+months+' měsících. Žádné jiné lhůty neplatí. Splní tím četnost podle § 4 NV č. 378/2001 Sb.?',months<=12,'Výchozí četnost je nejméně jednou za 12 měsíců. Častější kontrola ji splňuje.');
});
add('provoz',0,3,'kontroly',()=>M('Co může podle § 4 NV č. 378/2001 Sb. stanovit rozsah a četnost následných kontrol jinak?',[
  'Zvláštní právní předpis','Průvodní dokumentace','Normové hodnoty'
],['Nedostatek pracovníků','Samotná délka záruky','Ústní žádost vedoucího směny','Vysoká cena odstávky'],'Odchylka musí vycházet z příslušného pravidla. Termín nelze prodloužit jen kvůli výrobě.',{n:5,minGood:3}));
add('provoz',0,3,'kontroly',()=>S('U staršího stroje '+pick(['není znám výrobce','není dostupná průvodní dokumentace'])+'. Kdo v ČR určí rozsah kontroly před uvedením do provozu a jak?','Zaměstnavatel místním provozním bezpečnostním předpisem',[
  'Obsluha ústní dohodou','Dodavatel náhradních dílů fakturou','Nikdo, u starého stroje se kontrola vynechá','Údržba podle výrobního taktu'
],'Chybějící podklady vyžadují stanovení rozsahu v MPBP podle § 4. Povinnost kontroly trvá.'));
add('provoz',0,3,'kontroly',()=>M('Při údržbě '+pick(['pneumatického lisu','hydraulického zvedáku','dopravníku s napínací pružinou'])+' hrozí neočekávaný pohyb. Které kroky řeší zdroje energie?',
 ['Určení všech přívodů a zásob energie','Oddělení přívodů a zajištění proti obnovení','Bezpečné uvolnění nebo zajištění uložené energie','Ověření dosaženého stavu před zásahem'],
 ['Samotné potvrzení alarmu','Přepnutí displeje na obrazovku údržby','Pouhé zastavení výrobního programu','Snížení rychlosti automatického chodu'],
 'Nebezpečný pohyb může vyvolat nové spuštění i energie, která zůstala v mechanismu po odpojení přívodu.',{n:5,minGood:2}));
add('provoz',0,3,'uprava',()=>MT('Přiřaď riziko při údržbě k jeho zdroji.',sample([
  ['Pokles zvednutého beranu po uvolnění','Gravitační energie'],['Pohyb válce ze zásobníku vzduchu','Pneumatická energie'],['Výboj kondenzátoru měniče','Elektrická energie'],['Vymrštění stlačené pružiny','Pružná deformace']
],3),'Zastavení nevyloučí akumulovanou energii. Je třeba ji bezpečně odstranit nebo zajistit a ověřit bezpečný stav.'));
add('provoz',0,3,'uprava',()=>OR('Seřaď postup doplnění ochrany staršího dopravníku.',[
  'Zjisti původní určení a skutečné úkony','Posuď nebezpečí a rizika při těchto úkonech','Navrhni a instaluj odpovídající ochranu','Ověř účinnost ochrany a posuď nová rizika','Dokonči dokumentaci a školení před návratem do provozu'
],'Výběr ochrany navazuje na riziko. Ještě před návratem je nutné ověřit výsledek a seznámit s ním pracovníky.'));
add('provoz',0,3,'zmena',()=>tfPool([
  ['Podle nařízení 2023/1230 může být podstatná i čistě digitální změna v průmyslovém provozu.',1,'Rozhodují dopady a podmínky článku 3 bodu 16. Zásah nemusí být mechanický.'],
  ['Každá rovnocenná výměna součásti je podle nařízení 2023/1230 podstatnou změnou.',0,'Samotná výměna bez vzniku nového nebezpečí či zvýšení rizika definici nesplňuje.'],
  ['Podle nařízení 2023/1230 k podstatné změně vždy stačí jakékoli zvýšení rizika.',0,'Zásah musí splnit i ostatní podmínky, včetně nutnosti specifických ochranných opatření.']
]));
add('provoz',0,3,'kontroly',()=>M('Po havárii, která mohla poškodit ochranné zařízení, co řešíš před obnovením provozu?',[
  'Zvláštní kontrolu dotčených částí','Odstranění nebezpečných závad','Ověření obnovených funkcí','Záznam výsledků'
],['Čekání na pravidelnou kontrolu za běžného provozu','Pouhé potvrzení alarmu','Smazání předchozích protokolů','Dočasný provoz bez ověřené ochrany'],'Po události ohrožující bezpečnost se na běžný termín kontroly nečeká.',{n:5,minGood:2}));

/* Risk assessment */
const riskCases=[
 ['Dva rotující válce','zdroj nebezpečí'],['Horká čelist svářečky','zdroj nebezpečí'],
 ['Ruka mezi válci při čištění','nebezpečná situace'],['Člověk pod zvednutým břemenem','nebezpečná situace'],
 ['Samovolný pokles břemene','nebezpečná událost'],['Neočekávaný rozběh válců','nebezpečná událost'],
 ['Zlomenina prstu','újma'],['Popálení předloktí','újma']
];
add('rizika',0,3,'tri-kroky',()=>S('Po instalaci krytu zůstalo podle hodnocení nepřijatelné riziko při '+pick(['čištění podavače','výměně nástroje','seřizování lisu'])+'. Jak má konstruktér pokračovat?',
 'Znovu navrhnout opatření pro tento zásah a posoudit jejich účinek',
 ['Převzít hodnocení pro automatický chod','Označit každé zbytkové riziko za přijatelné','Vyřadit tento režim z hodnocení, protože se při něm nevyrábí','Nahradit další posouzení podpisem obsluhy'],
 'Zbytkové riziko je to, které po opatřeních zůstává. Zda již bylo dostatečně sníženo, se musí znovu posoudit včetně nových nebezpečí.'));
add('rizika',0,2,'posouzeni',()=>cls(riskCases,uniq(riskCases.map(p=>p[1])),x=>'Jakou úlohu má ve scénáři „'+x+'“?',p=>p[0]+' → '+p[1]+'. Rozliš zdroj, vystavení osoby, děj a následek.'));
add('rizika',0,2,'posouzeni',()=>OR('Seřaď kroky prvního posouzení rizika stroje.',['Vymezit stroj','Identifikovat nebezpečí','Odhadnout riziko','Rozhodnout o potřebě dalšího snížení rizika'],'První tři kroky tvoří analýzu. Teprve podle odhadu lze hodnotit dostatečnost opatření.'));
add('rizika',0,2,'posouzeni',()=>M('Co patří přímo do vymezení stroje před identifikací nebezpečí?',['Určené použití','Předvídatelné nesprávné použití','Dosah ramene','Předpokládaná životnost','Provozní prostředí','Přístup pracovníků údržby'],['Výsledek odhadu závažnosti zranění','Rozhodnutí o dostatečném snížení rizika','Výpočet dosaženého PL ochrany','Výsledek validace ochranné funkce'],'Vymezení zachycuje použití, prostor, čas a další podmínky, za nichž budeme hledat nebezpečí.',{n:5,minGood:2}));
add('rizika',0,2,'posouzeni',()=>MT('Přiřaď údaj k druhu vymezení.',shuf([[pick(['Minimální kvalifikace obsluhy','Předvídatelné nesprávné použití']),'použití'],[pick(['Rozsah pojezdu','Přístupová cesta']),'prostor'],['Interval údržby','čas'],['Vlhkost v hale','prostředí']]),'Kdo a jak stroj využívá, kam dosáhne, jak dlouho slouží a kde pracuje jsou odlišné otázky.'));
add('rizika',0,2,'posouzeni',()=>M('Co ovlivňuje pravděpodobnost vzniku újmy u lisu?',['Četnost vstupu ruky mezi nástroje','Délka pobytu v nebezpečném prostoru','Pravděpodobnost nečekaného zdvihu','Možnost včas uhnout'],['Cena výměny nástroje','Délka léčby po úrazu','Trvalost následků zranění','Náklady na odstávku'],'Pravděpodobnost zahrnuje vystavení, vznik nebezpečné události a možnost vyhnutí. Rozsah následků popisuje závažnost.',{n:5}));
add('rizika',0,2,'posouzeni',()=>MT('Přiřaď způsob odhadu rizika k výstupu nebo postupu.',shuf([['Matice','průsečík řádku a sloupce'],['Graf rizika','postup po větvích'],['HRN','součin bodových faktorů']]),'Každá metoda vyžaduje odpovídající škály. Číselný index HRN sám neurčuje PLr.'));
add('rizika',0,3,'posouzeni',()=>{
 const people=1+R(7),np=people<=2?1:2,d=pick([2,4,6,10]),lo=pick([1,2,5]),fe=pick([1,1.5,2.5,4]);
 return NU('Spočítej index HRN. Závažnost DPH = '+d+', pravděpodobnost LO = '+lo+', četnost FE = '+fmt(fe)+'. Počet vystavených osob je '+people+'. Pro 1–2 osoby platí NP = 1, pro 3–7 osob NP = 2.',d*lo*np*fe,0.01,'','Použij koeficient pro skupinu osob. HRN = '+d+' × '+lo+' × '+np+' × '+fmt(fe)+' = '+fmt(d*lo*np*fe)+'.');
});
add('rizika',0,2,'tri-kroky',()=>OR('V jakém pořadí má konstruktér uvažovat opatření pro nebezpečné místo sevření?',['Změnit geometrii a odstranit místo sevření','Pro zbývající riziko doplnit ochranný kryt','Popsat zbytkové riziko v návodu'],'Nejdřív se pokus odstranit zdroj, potom odděl člověka od nebezpečí a informuj ho o zbytku.'));
add('rizika',0,2,'tri-kroky',()=>cls([['Zaoblení ostré hrany','konstrukce'],['Odstranění střižného místa změnou geometrie','konstrukce'],['Blokované dveře','ochranná opatření'],['Doplnění světelné závory','ochranná opatření'],['Výstraha o horkém povrchu','informace pro použití'],['Popis zbytkového rizika v návodu','informace pro použití']],['konstrukce','ochranná opatření','informace pro použití'],x=>x+' patří do kterého kroku snížení rizika?',p=>p[0]+' → '+p[1]+'. Rozliš úpravu zdroje, ochranu a informování.'));
add('rizika',0,2,'tri-kroky',()=>tfPool([
 ['Po doplnění krytu je třeba hodnotit také možnost sevření v jeho závěsu.',1,'Opatření může vytvořit nový nebezpečný scénář.'],
 ['Výrobce může vynechat čištění z posouzení, protože stroj v tu chvíli nevyrábí.',0,'Čištění patří do životního cyklu a může vyžadovat přístup k uložené energii.'],
 ['Záznam bez úrazů postačí jako důkaz nulového rizika nového stroje.',0,'Historie je jen jeden podklad. Posuď i předvídatelné události, které dosud nenastaly.'],
 ['Při změně způsobu zakládání se může změnit expozice obsluhy, i když pohon zůstane stejný.',1,'Nový úkon může měnit četnost i délku pobytu u pohonu.']
]));

/* Safety functions */
add('funkce',0,2,'retezec',()=>MT('Urči úlohu prvku v bezpečnostním řetězci.',shuf([[pick(['Světelná závora','Tlačítko nouzového zastavení']),'vstup'],[pick(['Bezpečnostní relé vyhodnocující kanály','Bezpečnostní PLC zpracovávající signály']),'logika'],[pick(['Výkonové stykače motoru','Ventil odvětrávající válec']),'výstup']]),'Vstup zachytí podnět, logika rozhodne a akční člen zasáhne do toku energie.'));
add('funkce',0,2,'retezec',()=>M('Které údaje patří přímo do specifikace bezpečnostní funkce zastavení pásu?',['Maximální přípustná doba zastavení','Spouštěcí podmínka','Požadovaná PLr','Režimy, ve kterých má funkce působit','Podmínky opětovného startu','Reakce na poruchu'],['Naměřený doběh v protokolu hotového stroje','Výsledný záznam z validace po instalaci','Skutečný počet chyb za minulý rok výroby','Výsledky pravidelné roční prohlídky'],'Specifikace musí dát zkoušejícímu ověřitelná kritéria pro chování a spolehlivost funkce.',{n:5,minGood:2}));
add('funkce',0,2,'retezec',()=>OR('Seřaď přenos požadavku na zastavení pásu od závory k mechanice.',['Přerušení světelného pole','Vypnutí výstupů OSSD','Rozepnutí kontaktů bezpečnostního relé','Odpadnutí výkonových stykačů','Dosažení klidu po doběhu'],'Snímač a logika se projeví dříve než úplný klid mechanismu.'));
add('funkce',0,2,'retezec',()=>tfPool([
 ['Po svaření hlavního kontaktu může kontrola zrcadlového kontaktu zabránit novému startu.',1,'Zpětná vazba EDM ověří návrat stykače.'],
 ['Samo obnovení výstupů OSSD dokazuje, že za závorou nikdo nezůstal.',0,'Závora sleduje své pole, člověk ale mohl projít za něj.'],
 ['Odpojení momentu funkcí STO zaručuje bezpečné držení svislého břemene.',0,'Tíha působí dál. Zajištění proti pádu se posuzuje zvlášť.'],
 ['Dva stroje se stejným relé mohou mít jinou dobu dosažení bezpečného stavu.',1,'Doběh ovlivňuje i mechanika a zatížení.']
]));
const stopClasses=[
 ['Stykač ihned odebere energii motoru a stůl volně doběhne.','0'],
 ['Pohon ihned ztratí schopnost vytvářet moment a pás dobíhá.','0'],
 ['Měnič řízeně zabrzdí a po zastavení odebere energii pro pohyb.','1'],
 ['Po řízené rampě do klidu následuje bezpečné odpojení momentu.','1'],
 ['Po řízeném zabrzdění zůstane servo aktivní a drží polohu.','2'],
 ['Pohon zastaví řízeně a i po zastavení zůstane napájený.','2']
];
add('funkce',0,3,'zastaveni',()=>cls(stopClasses,['0','1','2'],x=>x+' Která kategorie zastavení podle IEC 60204-1 tomu odpovídá?',p=>p[0]+' → kategorie '+p[1]+'. Rozhoduje okamžik odebrání energie pohonu.',{mq:'Přiřaď kategorie zastavení podle IEC 60204-1.'}));
add('funkce',0,2,'zastaveni',()=>MT('Přiřaď ochrannou funkci k jejímu cíli.',sample([['STO','znemožnit vznik momentu pohonu'],['SS1','řízeně zastavit a následně přejít do STO'],['Nouzové vypnutí','odpojit napájení kvůli elektrickému nebezpečí'],['EDM','dohlížet na stav externích spínacích prvků'],['Nouzové zastavení','na zásah člověka zastavit nebezpečný proces']],4),'Rozliš požadavek na bezpečné chování stroje, funkci pohonu a dohled nad výstupními prvky.'));
add('funkce',0,2,'nouzove-zastaveni',()=>M('Vyber vlastnosti nouzového zastavení podle ISO 13850.',['Aktivace jediným úkonem člověka','Přednost ve všech provozních režimech','Udržení povelu do úmyslného odblokování','Doplňkové ochranné opatření','Volba zastavení kategorie 0 nebo 1 podle rizika'],['Vždy zastavení kategorie 2','Samočinný start po odaretování','Náhrada běžně potřebného ochranného krytu','Působení výhradně v automatickém režimu'],'Nouzové zastavení má přednost a zůstává aktivní do odblokování. Nový start vyžaduje další povel.',{n:5}));
add('funkce',0,2,'nouzove-zastaveni',()=>OR('U stanice se samostatným resetem a startem seřaď postup po nouzovém zastavení.',['Odstranit příčinu a ověřit volnost prostoru','Odaretovat ovladač','Potvrdit ruční reset','Vydat samostatný povel ke spuštění'],'Po obnovení podmínek má reset pouze umožnit start. Sám nesmí stroj rozpohybovat.'));
add('funkce',0,2,'nouzove-zastaveni',()=>tfPool([
 ['Nouzové zastavení s požadavkem PLr d lze bez dalšího navrhnout jen na PL c, protože c je minimum ISO 13850.',0,'Vyšší požadavek konkrétní aplikace má přednost.'],
 ['Zastavení kategorie 1 může být při velké setrvačnosti rychlejší než kategorie 0.',1,'Řízené brzdění může zkrátit dobu volného doběhu.'],
 ['Zastavení kategorie 0 zaručuje nulovou dobu mechanického doběhu.',0,'Okamžité je odebrání energie. Pohyb může setrvačností pokračovat.'],
 ['Při nouzovém zastavení je třeba zahrnout navazující dopravník, pokud jeho další pohyb vytváří nebezpečí.',1,'Rozsah zastavení vychází z nebezpečí, včetně působení sousedních částí.']
]));
add('funkce',0,3,'vzdalenost',()=>{
 const a=10+R(20),b=8+R(10),c=15+R(18),limit=300+R(15)*10;
 return NU('Pás se má zastavit do '+limit+' ms od narušení pole. Závora reaguje '+a+' ms, logika '+b+' ms, dva současně ovládané stykače odpadnou za '+c+' a '+(c-4)+' ms. Počítej s pomalejším z nich. Kolik ms zbývá na mechanické brzdění?',limit-a-b-c,0.1,'ms','Mezní čas je '+limit+' − '+a+' − '+b+' − '+c+' = '+(limit-a-b-c)+' ms. Souběžné reakce stykačů se nesčítají.');
});

/* Guards and approach distances */
add('kryty',0,2,'volba-krytu',()=>MT('Přiřaď nejvhodnější ochranu podle požadované vlastnosti.',shuf([['Zakrytí převodu odnímané nástrojem při velkém servisu','pevný kryt'],['Časté otevírání a zadržení třísek při práci','pohyblivý blokovaný kryt'],['Detekce ruky před vstupem bez mechanické překážky','světelná závora']]),'Kryt tvoří mechanickou překážku. Závora může včas vyvolat zastavení, ale nezachytí třísky.'));
add('kryty',0,2,'volba-krytu',()=>M('Které parametry přímo rozhodují o mechanickém oddělení prostoru robotické buňky pevným plotem?',['Dosah skrz oka sítě','Dosah nad horním okrajem','Možnost podlezení','Odolnost vůči předvídatelnému nárazu','Výška přístupného stupínku u plotu'],['Rozlišení optické závory v zakládacím otvoru','Kódování snímače servisních dveří','Délka resetovacího impulzu relé','Doba odpadnutí stykače motoru'],'Rozhoduje skutečný přístup ze všech dosažitelných míst a mechanická odolnost.',{n:5,minGood:2}));
add('kryty',0,2,'snimace-krytu',()=>MT('Přiřaď typ blokovacího zařízení podle ISO 14119:2024.',sample([['Mechanická nekódovaná vačka','typ 1'],['Kódovaný mechanický jazýček','typ 2'],['Nekódovaný bezkontaktní snímač kovu','typ 3'],['Kódovaný bezkontaktní protikus RFID','typ 4'],['Systém chyceného klíče','typ 5']],4),'Typy 1 a 2 jsou mechanické, 3 a 4 bezkontaktní. U typů 2 a 4 je ovládač kódovaný. Typ 5 využívá chycený klíč.'));
add('kryty',0,2,'snimace-krytu',()=>tfPool([
 ['Snímač typu 4 podle ISO 14119 sám dokládá kategorii 4 podle ISO 13849-1.',0,'Typ 4 popisuje princip snímání a kódování. Kategorie hodnotí architekturu a chování při poruše.'],
 ['Blokovací spínač může sledovat zavření dveří, aniž by je sám držel zamčené.',1,'K fyzickému držení dveří je potřeba jištění.'],
 ['Má-li zámek doložené PL e pro snímání polohy, stejná úroveň automaticky platí pro jeho jištění osob.',0,'Každá funkce se dokládá zvlášť.'],
 ['U celé průchozí buňky může být i po zavření dveří potřeba řešit přítomnost osoby uvnitř.',1,'Snímač dveří sám nehlídá obsazenost celé zóny.']
]));
add('kryty',0,3,'blokovani',()=>{
 const t=100+R(10)*20,stop=t+50+R(9)*20;
 return S('K nástroji lze po začátku otevírání dveří dosáhnout za '+t+' ms, nebezpečí zaniká za '+stop+' ms. Co přímo zabrání předčasnému otevření při zachování umístění dveří a doběhu?','Jištění krytu do prokázaného zániku nebezpečí',['Pouhé vypnutí pohonu při otevření','Výměna snímače za kódovaný bez jištění','Samostatné tlačítko resetu za dveřmi','Výstraha při otevření dveří','Zvýšení diagnostického pokrytí samotného spínače'],'Přístup je o '+(stop-t)+' ms rychlejší než zánik nebezpečí. Sledovat otevření zde nestačí.');
});
add('kryty',0,2,'robot',()=>M('V automatickém pracovišti lze projít světelnou závorou a zůstat za ní. Které situace musí návrh ochrany zohlednit?',['Obejití detekčního pole ze strany','Zůstane-li člověk po průchodu uvnitř','Dosah přes horní okraj','Pohyb navazujícího stolu do zóny','Možný vstup vedle přepravované palety'],['Automatické potvrzení volné buňky pouhým obnovením OSSD','Zachycení úlomků samotnými paprsky','Nahrazení kontroly přítomnosti funkcí nouzového zastavení','Neomezené přemostění pole při příjezdu palety'],'Volné pole neprokazuje prázdnou buňku. Ověř všechny cesty přístupu i možnost setrvání uvnitř.',{n:5,minGood:2}));
add('kryty',0,2,'robot',()=>tfPool([
 ['U mutingu lze při chybném pořadí snímačů ponechat ochranu vyřazenou až do další palety.',0,'Pozastavení ochrany je vázáno na ověřené podmínky přepravy.'],
 ['Samotná závora v místě zakládání nezaručí ochranu před vymrštěným dílem.',1,'Paprsky zachytí narušení pole, ale mechanicky díl nezastaví.'],
 ['Při ručním seřizování uvnitř buňky postačí otevřít dveře a ponechat automatický režim aktivní.',0,'Je nutné vyloučit automatický chod v dotčené zóně a řešit podmínky ručního pohybu.'],
 ['Při souběžné práci robota ve vedlejší zóně je nutné zajistit, aby nedosáhl do prostoru obsluhy.',1,'Omezení přístupu robota musí platit i při uvažovaných poruchách.']
]));
add('kryty',0,4,'vzdalenost',()=>{
 const sensor=pick([16,20,24]),logic=pick([10,14,18]),output=pick([22,26,30]),brake=pick([280,310,350]),t=sensor+logic+output+brake;
 const required=2*t,actual=required+pick([-160,-80,40,120]);
 return TB(`Pro starší model kolmého přístupu k závoře s rozlišením 14 mm použij první výpočet při rychlosti 2 000 mm/s bez přepočtu nižší rychlostí. Snímač, logika a stykače reagují za ${sensor}, ${logic} a ${output} ms. Od odpojení pohon dobíhá ${brake} ms. Závora stojí ${actual} mm od nebezpečí. Záporná rezerva značí nedostatek místa.`,
 ['Veličina','Hodnota'],[['Celkový čas (ms)',{v:t,tol:0.1}],['Potřebná vzdálenost (mm)',{v:required,tol:0.1}],['Rezerva (mm)',{v:actual-required,tol:0.1}]],
 `T = ${sensor} + ${logic} + ${output} + ${brake} = ${t} ms. Při rozlišení 14 mm je C = 0 mm. S = 2 000 × ${fmt(t/1000,3)} = ${required} mm. Rezerva = ${actual} − ${required} = ${actual-required} mm. ${actual<required?'Podle tohoto kritéria je závora příliš blízko.':'Pro zadanou cestu vzdálenost vyhoví.'}`);
});
add('kryty',0,4,'vzdalenost',()=>{
 const a=12+R(14),b=8+R(9),c=18+R(12),d=290+10*R(12),reach=40+20*R(6),z=10+10*R(5),t=a+b+c+d,k=pick([1600,2000]),s=k*t/1000+reach+z;
 return TB('Závora 24 V reaguje za '+a+' ms, relé za '+b+' ms a stykač za '+c+' ms. Od odpojení motor dobíhá '+d+' ms. Pro daný přístup uvažuj pevně zadané K = '+k+' mm/s, dosah '+reach+' mm a přídavná vzdálenost '+z+' mm. Doplň model ISO 13855:2024.',['Veličina','Hodnota'],[['Celkový čas (ms)',{v:t,tol:0.1}],['Vzdálenost (mm)',{v:s,tol:0.1}]],'T = '+a+' + '+b+' + '+c+' + '+d+' = '+t+' ms. S = '+k+' × '+fmt(t/1000,3)+' + '+reach+' + '+z+' = '+fmt(s)+' mm. Napájecí napětí dobu neurčuje.');
});
add('kryty',0,4,'vzdalenost',()=>{
 const t=350+R(12)*10,reach=40+R(5)*20,z=20+10*R(4),s=t*1.6+reach+z;
 return NU('Závoru lze umístit '+s+' mm od nebezpečí. Při K = 1 600 mm/s, dosahu '+reach+' mm a přídavku '+z+' mm urči mezní celkovou dobu do bezpečného stavu v modelu ISO 13855:2024. Snímač reaguje za 18 ms.',t,0.1,'ms','T = ('+s+' − '+reach+' − '+z+') / 1 600 = '+fmt(t/1000,3)+' s = '+t+' ms. Čas snímače je již součástí tohoto limitu.');
});
add('kryty',0,4,'vzdalenost',()=>{
 const d=pick([14,16,20,24,28,30]),c=8*(d-14),t=260+10*R(12),s=Math.max(500,t*1.6+c);
 return NU('Starší model ISO 13855:2010, kolmý přístup ruky skrz svislé pole. Rozlišení je '+d+' mm, celková doba '+t+' ms, z toho logika 15 ms. Pro tuto cestu použij po prvním výpočtu dovolený přepočet s nižší rychlostí. Jaká je výsledná mez?',s,0.1,'mm','C = 8 × ('+d+' − 14) = '+c+' mm. Při 2 000 mm/s vyjde '+(2*t+c)+' mm, tedy přes 500 mm. Při 1 600 mm/s vyjde '+(1.6*t+c)+' mm. Po uplatnění minima 500 mm je mez '+s+' mm. Logika je již zahrnuta.');
});
add('kryty',0,3,'vzdalenost',()=>{
 const t=300+R(9)*10,dt=15+5*R(9),s=1.6*t+140;
 return NU('Původní vzdálenost '+s+' mm přesně odpovídala modelu pro K = 1 600 mm/s a celkovou dobu '+t+' ms. Po výměně brzdy se doba prodloužila o '+dt+' ms. Dosah ani přídavek se nemění. O kolik je nutné zvětšit vzdálenost?',dt*1.6,0.1,'mm','Při odečtení obou vzdáleností se stejné přídavky vyruší. Nárůst je 1 600 × '+fmt(dt/1000,3)+' = '+(dt*1.6)+' mm.');
});

/* ISO 13849-1 */
const plCategories = [
 ['Základní zásady bez požadavku na osvědčené součásti','B'],
 ['Osvědčené součásti v jediném kanálu bez testovacího kanálu','1'],
 ['Jeden funkční kanál a jeho samostatné testování','2'],
 ['Jedna závada je tolerována, hromadění skrytých závad může funkci vyřadit','3'],
 ['Vysoké pokrytí, odolnost proti jedné závadě i uvažované kombinaci skrytých závad','4']
];
add('pl',0,3,'pl-kategorie',()=>{
 const cat=pick(['B','1','2','3','4']);
 return TF(`Určená architektura kategorie ${cat} podle ISO 13849-1 má dva funkční kanály, takže při jedné závadě musí funkci zachovat.`,
 cat==='3'||cat==='4','Tento požadavek platí pro kategorie 3 a 4. U kategorie 2 slouží další větev ke zkoušení. B a 1 spoléhají na jeden kanál.');
});
add('pl',0,2,'pl-kategorie',()=>MT('Přiřaď popisy k určeným kategoriím podle ISO 13849-1.',sample(plCategories,4),
 'B a 1 spoléhají na jeden kanál. Kategorie 2 přidává kontrolu, 3 a 4 redundanci. U 4 se řeší i kombinace skrytých závad.',['B','1','2','3','4']));
add('pl',0,3,'pl-uroven',()=>{
 const s=1+R(2),f=1+R(2),p=1+R(2),level='abcde'[2*(s-1)+f+p-2];
 return SA(`Které PL vyžaduje základní graf ISO 13849-1 bez korekcí pro S${s}, F${f}, P${p}?`,level,[...'abcde'],
 `Pro dvojici S${s}, F${f} jsou v pořadí P1 a P2 výsledky ${['a, b','b, c','c, d','d, e'][2*(s-1)+f-1]}. Zde tedy vychází ${level}.`,{keep:true});
});
add('pl',0,2,'pl-uroven',()=>MT('Přiřaď podklady k parametrům základního grafu rizika ISO 13849-1.',[
 [pick(['Vratnost zranění','Hrozba trvalých následků']),'S'],
 [pick(['Počet vstupů do prostoru za směnu','Délka pobytu v nebezpečí']),'F'],
 [pick(['Dostupnost únikové cesty','Čas na vyhnutí se sevření']),'P']
],'S hodnotí závažnost, F vystavení nebezpečí a P možnost předejít újmě nebo ji omezit.'));
add('pl',0,3,'pl-uroven',()=>{
 const req=1+R(4),got=R(5),level='abcde';
 return TF(`Při požadavku PL ${level[req]} a doloženém PL ${level[got]} celé funkce je požadavek na úroveň vlastností splněn.`,got>=req,
 `Stupnice roste od a do e. Dosažená úroveň ${level[got]} ${got===req?'je rovna požadované':got>req?'převyšuje požadovanou':'je nižší než požadovaná'}. Funkční chování se posuzuje zvlášť.`);
});
add('pl',0,2,'pl-uroven',()=>M('Co patří k posouzení dosažené úrovně PL navrženého subsystému určené architektury?',
 ['Kategorie','Střední doba do nebezpečné poruchy kanálu','Průměrné diagnostické pokrytí','Opatření proti společné příčině tam, kde jsou vyžadována','Prevence systematických chyb'],
 ['Závažnost S jako přímý parametr spolehlivosti','Četnost expozice F jako ukazatel diagnostiky','Možnost úniku P jako míra poruchovosti','Počet obsluh jako přímý parametr kategorie'],
 'Graf S, F, P stanoví požadavek. K doložení návrhu se zkoumá architektura, poruchovost, diagnostika a další opatření.',{n:5,minGood:2}));
add('pl',0,4,'pl-cykly',()=>{
 const days=pick([200,220,250]),hours=pick([8,12,16]),period=pick([30,45,60,90,120]),b=pick([400000,600000,900000]),n=days*hours*3600/period;
 return TB(String.raw`Stykač 24 V spíná jednou za ${period} s, ${hours} hodin denně, ${days} dní ročně. Pro dané zatížení je \(B_{10D}=${b}\) cyklů. Urči hodnoty prvku bez omezení pro kanál. Časy zaokrouhli na dvě desetinná místa.`,
 ['Veličina','Hodnota'],[['Cykly za rok',{v:n,tol:0.1}],['Čas do dosažení B10D (roky)',{v:b/n,tol:0.006}],['MTTFd (roky)',{v:10*b/n,tol:0.006}]],
 String.raw`Počet cyklů je \(${days}\cdot ${hours}\cdot3600/${period}=${n}\). Doba do počtu cyklů \(B_{10D}\) je ${b}/${n} ≈ ${fmt(b/n,2)} roku. Střední doba je \(${b}/(0{,}1\cdot ${n})\), tedy ${fmt(10*b/n,2)} roku. Napětí do přepočtu nevstupuje.`);
});
add('pl',0,4,'pl-cykly',()=>{
 const a=pick([15,20,25,30]),b=pick([40,50,60,75]),m=a*b/(a+b);
 return NU(String.raw`V jednom kanálu jsou v sérii dva nezávislé prvky s \(\mathrm{MTTF}_D\) ${a} a ${b} let. Druhý kanál má 45 let. Urči \(\mathrm{MTTF}_D\) prvního kanálu na dvě desetinná místa.`,m,0.006,'let',
 String.raw`U prvního kanálu sčítáš intenzity. \(1/(1/${a}+1/${b})\approx ${texn(m)}\) let. Redundantní větev posuzuj samostatně.`);
});
add('pl',0,3,'pl-cykly',()=>{
 const old=pick([30,40,50,60]),period=pick([30,45,60]),ratio=pick([0.5,1.5,2]);
 return NU(String.raw`Při cyklu ${period} s vyšla stykači \(\mathrm{MTTF}_D\) ${old} let. Nový cyklus trvá ${fmt(period*ratio)} s. Směny i zatížení jsou stejné, diagnostika se zlepšila z 60 na 90 %. Urči novou střední dobu prvku před omezením.`,old*ratio,0.01,'let',
 `Doba je nepřímo úměrná počtu cyklů, tedy přímo úměrná jejich délce. Vyjde ${old} × ${fmt(period*ratio)} / ${period} = ${old*ratio} let. Diagnostika mění detekci, nikoli četnost vzniku závad.`);
});
add('pl',0,4,'pl-diagnostika',()=>{
 const dangerous=pick([40,50,80,100]),detected=pick([5,7,8,9])*dangerous/10,other=pick([15,20,35]);
 return NU(`Ve stejných jednotkách vychází intenzita odhalených nebezpečných poruch ${detected}, neodhalených nebezpečných ${dangerous-detected} a bezpečných ${other}. Jaké je diagnostické pokrytí v procentech?`,
 100*detected/dangerous,0.01,'%',`DC = 100 × ${detected} / (${detected} + ${dangerous-detected}) = ${100*detected/dangerous} %. Bezpečné poruchy do podílu nevstupují.`);
});
add('pl',0,3,'pl-diagnostika',()=>{
 const d=pick([48,59,60,72,89,90,95,98,99,100]),names=['žádné','nízké','střední','vysoké'];
 return SA(`Do které třídy ISO 13849-1 patří diagnostické pokrytí ${d} %?`,names[+(d>=60)+ +(d>=90)+ +(d>=99)],names,
 'Nízké začíná na 60 %, střední na 90 % a vysoké na 99 %. Pod 60 % je třída „žádné“.',{keep:true});
});
add('pl',0,4,'pl-diagnostika',()=>{
 const a=pick([60,70,80]),b=pick([90,95,99]),k=2+R(4),v=(k*a+b)/(k+1);
 return NU(`První blok má DC ${a} % a druhý ${b} %. Intenzity nebezpečných poruch prvního a druhého bloku jsou v poměru ${k} ku 1. Jaké je průměrné diagnostické pokrytí obou bloků na dvě desetinná místa?`,v,0.006,'%',
 `Intenzity jsou v poměru ${k} ku 1. Vážený průměr (${k} × ${a} + ${b}) / ${k+1} ≈ ${fmt(v,2)} %. Vyšší váhu má poruchovější blok.`);
});
add('pl',0,3,'pl-diagnostika',()=>{
 const points=pick([40,45,50,55,60]),partial=pick([10,15,20]);
 return NU(`U kategorie ${pick([2,3,4])} získala doložená opatření proti CCF ${points} bodů. Další opatření za ${partial} bodů je splněno jen částečně. Kolik bodů do minima podle přílohy F ISO 13849-1 ještě chybí?`,65-points,0.001,'bodů',
 `Za neúplné opatření se body nepřičtou. K hranici 65 bodů chybí 65 − ${points} = ${65-points}.`);
});
add('pl',0,2,'pl-diagnostika',()=>M('Které situace ilustrují poruchu více kanálů ze společné příčiny?',
 ['Přepětí současně poškodí oba vstupy','Přehřátí rozváděče vyřadí obě větve','Jediným mechanickým poškozením se přeruší oba kabely'],
 ['Jeden kontakt se svaří, druhý dál vypíná','Přeruší se vodič jedné větve, druhá je funkční','Dvě prokazatelně nezávislé poruchy nastanou ve stejné směně','Porucha jednoho prvku přímo vyvolá následnou poruchu druhého'],
 'U CCF je společný původ poruch různých prvků. Samotná časová shoda ani řetězení následků tuto podmínku nesplní.',{n:5}));
add('pl',0,2,'pl-sistema',()=>OR('Seřaď položky vlastního modelu v nástroji SISTEMA od celku k nejmenší části.',
 ['Projekt','Bezpečnostní funkce','Subsystém','Kanál','Blok','Element'],
 'Projekt zahrnuje funkce. Funkci skládáš ze subsystémů, jejich kanály z bloků a bloky z jednotlivých prvků.'));
add('pl',0,2,'pl-sistema',()=>tfPool([
 ['Při svaření K1 druhý stykač zastaví pohon. To samo dokazuje kategorii 4.',0,'Zkouška jedné závady neprověřila diagnostiku ani hromadění skrytých závad.'],
 ['Kategorie 2 může mezi testy ztratit bezpečnostní funkci.',1,'Kontrola zjistí závadu, ale nenahrazuje nezávislý druhý funkční kanál.'],
 ['Dva stykače v modelu SISTEMA mohou mít jiný počet sepnutí než počet výrobků za rok.',1,'Rozhodují skutečné cykly jednotlivých stykačů včetně zkoušek.'],
 ['Pro hotový subsystém s doloženou celkovou PFH je potřeba navíc přičíst PFH všech jeho vnitřních prvků.',0,'Poruchy by se započítaly dvakrát. Ověř rozsah údajů výrobce.']
]));

/* IEC 62061. Integer coefficients in units of 10^-8 per hour avoid errors at band edges. */
const silUnit=String.raw`\(10^{-8}\,\mathrm{h}^{-1}\)`;
const silBand=x=>x<10?3:x<100?2:x<1000?1:0;
const silOptions=['mimo pásma SIL 1 až 3','SIL 1','SIL 2','SIL 3'];
add('sil',0,4,'sil-vypocet',()=>{
 const x=pick([3,8,9,10,11,45,99,100,101,300,999,1000,1020]);
 return SA(String.raw`Do kterého číselného pásma IEC 62061 spadá \(\mathrm{PFH}_D\) o hodnotě ${x} v jednotkách ${silUnit}?`,silOptions[silBand(x)],silOptions,
 `V zadaných jednotkách začíná SIL 3 na 1, SIL 2 na 10 a SIL 1 na 100. Od 1000 je četnost příliš vysoká i pro SIL 1. Hodnota ${x} proto vychází ${silOptions[silBand(x)]}.`);
});
add('sil',0,5,'sil-vypocet',()=>{
 const a=1+R(4),b=1+R(3),c=pick([2,4,7,9,35,96,120]),sum=a+b+c,limits=shuf([3,pick([1,2,3]),3]),band=silBand(sum),cap=Math.min(band,...limits);
 return TB(String.raw`Nezávislé vstupní, logické a výstupní subsystémy mají příspěvky k \(\mathrm{PFH}_D\) postupně ${a}, ${b} a ${c} v jednotkách ${silUnit}. Maximální SIL mají ve stejném pořadí ${limits.join(', ')}. Jiné příspěvky neuvažuj. Doplň součet v zadaných jednotkách a čísla úrovní.`,
 ['Výsledek','Číslo'],[['Součet',{v:sum,tol:0.001}],['SIL podle četnosti',{v:band,tol:0.001}],['Nejvyšší možný SIL',{v:cap,tol:0.001}]],
 `Součet ${a} + ${b} + ${c} = ${sum} leží v pásmu SIL ${band}. Započtením mezí dostaneš minimum z hodnot ${band}, ${limits.join(', ')}, tedy SIL ${cap}. Zbývá doložit ostatní požadavky.`);
});
add('sil',0,4,'sil-vypocet',()=>{
 const a=10+R(24),b=7+R(17);
 return NU(String.raw`Pro SIL 2 mají vstup a logika příspěvky ${a} a ${b} v jednotkách ${silUnit}. Všechny subsystémy podporují SIL 3. Jaký největší <b>celý</b> příspěvek může mít výstup ve stejných jednotkách, aby sériový součet vyhověl SIL 2?`,99-a-b,0.001,'',
 `Horní mez SIL 2 je 100 v daných jednotkách a nesmí se jí dosáhnout. Nejvyšší celočíselný součet je 99, výstupu tedy zbývá 99 − ${a} − ${b} = ${99-a-b}.`);
});
add('sil',0,4,'sil-vypocet',()=>{
 const a=pick([2,3,4,5]),b=pick([2,4,6,8]),c=pick([1,2,3]),sum=10*a+b+c;
 return NU(String.raw`Sečti příspěvky tří nezávislých sériových subsystémů \((${a}\cdot10^{-7},\,${b}\cdot10^{-8},\,${c}\cdot10^{-8})\,\mathrm{h}^{-1}\). Doba reakce je 120 ms. Jaký je číselný koeficient součtu v jednotkách ${silUnit}?`,sum,0.01,'',
 `První člen má desetkrát větší jednotku. Po převodu vyjde ${10*a} + ${b} + ${c} = ${sum}. Doba reakce je samostatný požadavek.`);
});
add('sil',0,4,'sil-architektury',()=>{
 const s=pick([20,40,60,80]),dd=pick([20,30,40,50]),du=pick([5,10,15]),dc=100*dd/(dd+du),sff=100*(s+dd)/(s+dd+du);
 return TB(`Ve stejných jednotkách jsou intenzity bezpečných poruch ${s}, včas odhalených a bezpečně zvládnutých nebezpečných ${dd} a neodhalených nebezpečných ${du}. Doplň procenta na dvě desetinná místa.`,
 ['Ukazatel','Hodnota v %'],[['DC',{v:dc,tol:0.006}],['SFF',{v:sff,tol:0.006}]],
 `DC zahrnuje jen nebezpečné poruchy, tedy 100 × ${dd} / ${dd+du} ≈ ${fmt(dc,2)} %. Do SFF vstupují i bezpečné poruchy, proto 100 × ${s+dd} / ${s+dd+du} ≈ ${fmt(sff,2)} %.`);
});
add('sil',0,3,'sil',()=>{
 const f=pick([3,4,5]),p=pick([2,3,4]),a=pick([1,3,5]),s=pick([2,3,4]);
 return NU(`V příkladové metodě IEC 62061 jsou hodnoty Se = ${s}, Fr = ${f}, Pr = ${p} a Av = ${a}. Jaká je třída Cl před odečtením požadavku z matice?`,f+p+a,0.001,'',
 `Cl = Fr + Pr + Av = ${f} + ${p} + ${a} = ${f+p+a}. Závažnost Se = ${s} určuje druhou souřadnici matice.`);
});
add('sil',0,2,'sil-architektury',()=>MT('Přiřaď základní architektury subsystémů IEC 62061.',sample([
 ['A','HFT 0 bez diagnostiky'],['B','HFT 1 bez diagnostiky'],['C','HFT 0 s diagnostikou'],['D','HFT 1 s diagnostikou']
],4),'B a D tolerují jednu poruchu. Diagnostiku mají C a D.'));
add('sil',0,2,'sil-architektury',()=>MT('Který parametr odpovídá danému popisu?',sample([
 ['Tolerance hardwarových poruch','HFT'],['Vliv společné příčiny v modelu redundantních větví','β'],['Podíl bezpečných a včas zvládnutých nebezpečných poruch ze všech uvažovaných','SFF'],['Podíl detekovaných mezi nebezpečnými poruchami','DC'],['Nejvyšší úroveň přisouditelná subsystému podle IEC 62061:2021','maximální SIL']
],4),'HFT souvisí se strukturou, β se společnou příčinou. SFF a DC se liší základnou pro výpočet. Maximální SIL omezuje celý řetězec.'));
add('sil',0,2,'odpovednost',()=>M('Co patří do plánu funkční bezpečnosti projektu?',
 ['Odpovědnosti za ověření','Řízení změn a verzí','Strategie validace','Způsob vedení záznamů','Postup vývoje bezpečnostního softwaru'],
 ['Automatické převzetí SIL nejsilnějšího prvku','Schválení změn programu bez přezkoumání','Nahrazení validace výpočtem četnosti poruch','Jediná společná úroveň SIL bez rozboru jednotlivých funkcí'],
 'Plán stanoví činnosti, odpovědnosti i způsob dokládání výsledků napříč životním cyklem.',{n:5,minGood:2}));
add('sil',0,2,'sil',()=>tfPool([
 ['Dva kanály se stejnou chybou specifikace mohou selhat současně, i když hardware funguje správně.',1,'Chyba zadání je systematická. Redundance sama chybný požadavek neopraví.'],
 ['Je-li SIL jedné funkce určen, lze jej bez dalšího převzít pro všechny ostatní funkce stroje.',0,'Každá funkce se vztahuje ke konkrétní situaci a potřebnému snížení rizika.'],
 ['Vydání IEC 62061:2021 používá u subsystému pojem maximální SIL místo staršího SILCL.',1,'Jde o mez přisouditelnou subsystému. Výslednou úroveň omezuje i součet příspěvků.'],
 ['Diagnostika u architektury C znamená, že tato architektura toleruje jednu hardwarovou poruchu.',0,'C má diagnostiku, ale HFT = 0. Kombinaci HFT = 1 s diagnostikou nabízí D.']
]));

/* Application software, diagnostics and change control */
add('software',0,2,'vrstvy',()=>MT('Přiřaď pojem k zásahu do bezpečnostního řízení.',sample([
 ['Nová verze systémového programu od výrobce','firmware'],['Propojení bloků dveří a pohonu','aplikační logika'],
 ['Nastavení meze v otáčkách za minutu','parametrizace'],['Porovnání hodnoty přečtené z cíle se zadáním','ověření přenosu'],
 ['Určení funkcí dotčených úpravou','analýza dopadů']],4),'I pouhá změna nastavené meze může změnit reakci stroje. Rozliš, co se změnilo a jak změnu ověříš.'));
add('software',0,3,'nesouhlas',()=>{
 const limit=pick([25,35,45,55]), lag=limit+pick([-15,-5,5,15]);
 return SA(`Dva kontakty mají přepnout společně. První rozepne v čase 0 ms, druhý za ${lag} ms. Logika ihned ruší povolení při rozepnutí kteréhokoli kontaktu. Chybu hlásí při překročení ${limit} ms nesouladu. Jaký bude průběh?`,
 lag>limit?'Okamžité odebrání povolení a hlášení chyby':'Okamžité odebrání povolení bez hlášení chyby',
 ['Okamžité odebrání povolení bez hlášení chyby','Okamžité odebrání povolení a hlášení chyby','Odebrání povolení až s druhým kontaktem','Zachování povolení po dobu diagnostiky'],
 `Rozhoduje první rozepnutí. Nesoulad trvá ${lag} ms, takže mez ${limit} ms ${lag>limit?'překročí':'nepřekročí'}. Jde o čas logických signálů bez mechanického doběhu.`);
});
add('software',0,2,'nesouhlas',()=>{
 const same=R(2),a=R(2),b=R(2);
 return TF(`Ustálený pár A = ${a}, B = ${b} splňuje vazbu ${same?'ekvivalentních':'komplementárních'} vstupů.`,
 same?a===b:a!==b,'Ekvivalentní vstupy mají v ustáleném stavu shodné hodnoty, komplementární opačné. Splnění vazby samo o sobě neurčuje, zda je povolen pohyb.');
});
add('software',0,2,'nesouhlas',()=>MT('Který údaj potřebuje diagnostika v uvedené situaci v systému GuardLogix?',sample([
 ['DCS má rozlišit krátký posun kontaktů od poruchy','doba nesouladu'],['DCS má zjistit, zda lze použít vzorky','platnost vstupních dat'],
 ['CROUT čeká na odpadnutí stykače','mez reakce zpětné vazby'],['CROUT očekává při sepnutí rozpojený kontakt','záporná zpětná vazba'],
 ['DCS pracuje s opačnými klidovými úrovněmi','komplementární režim']],3),'DCS vyhodnocuje dvojici vstupů. CROUT srovnává povel a skutečnou odezvu výstupní části.'));
add('software',0,3,'verze',()=>M(`Úpravou se mění ${pick(['mez rychlosti','časový parametr','konfigurace vstupního modulu'])}. Co zahrneš do řízené změny?`,
 ['Prověření dotčených funkcí','Kontrolu správnosti přenosu do cíle','Zkoušky dotčených režimů','Záznam schválené verze'],
 ['Převzetí starého výsledku bez posouzení změny','Schválení jen podle proběhlého překladu','Vyřazení vazeb na další funkce z analýzy'],
 'Změna může ovlivnit jiný režim i časovou rezervu. Ověření se vztahuje ke konkrétní sestavě.',{n:5,minGood:2}));
add('software',0,1,'vrstvy',()=>tfPool([
 ['Aplikace složená z předem schválených bloků může mít chybné propojení.',1,'Ověření bloku nezahrnuje všechny možnosti jeho použití.'],
 ['LVL dává programátorovi stejnou volnost při tvorbě obecných algoritmů jako FVL.',0,'LVL omezuje dostupné konstrukce a funkce.'],
 ['Změna časové meze bez úpravy zdrojového kódu nemůže ovlivnit bezpečnostní funkci.',0,'I parametr rozhoduje o výsledném chování.']]));
add('software',0,2,'verze',()=>S(`Při ${pick(['přejímce','servisní kontrole','obnově projektu'])} porovnáváš Safety Signature GuardLogix s validačním protokolem. K čemu porovnání slouží?`,
 'Ke kontrole identity bezpečnostní úlohy',['K měření mechanického doběhu','K určení požadovaného PL','K ověření umístění krytu','K průkazu úplnosti všech zkoušek'],
 'Podpis váže záznam na konkrétní podobu bezpečnostní části projektu. Stav mechaniky ani úplnost testů z něj nevyčteš.'));

/* Verification and validation */
add('validace',0,3,'normy',()=>MT('Který dokument použiješ pro danou část návrhu?',sample([
 ['Osvědčené zásady a seznamy závad podle technologie','ISO 13849-2'],
 ['Blokovací zařízení spojená s kryty','ISO 14119'],
 ['Konstrukce pevných a pohyblivých krytů','ISO 14120'],
 ['Umístění ochranných zařízení podle přiblížení člověka','ISO 13855'],
 ['Dosah horních a dolních končetin','ISO 13857'],
 ['Zásady návrhu nouzového zastavení','ISO 13850'],
 ['Elektrické zařízení stroje','IEC 60204-1']
],4),'Rozhoduje účel opatření. Například samotný kryt, jeho blokování a dosah člověka přes něj řeší tři různé normy.'));
add('validace',0,2,'odpovednost',()=>MT('Přiřaď činnosti v managementu funkční bezpečnosti (FSM).',sample([
 ['Určit, kdo může schválit změnu','rozdělení odpovědností'],
 ['Doložit znalosti a zkušenost pracovníka','odborná způsobilost'],
 ['Prověřit, zda tým dodržel stanovený proces','audit'],
 ['Zaznamenat důvod úpravy a ovlivněné funkce','řízení změny'],
 ['Spojit schválenou sestavu s výsledky zkoušek','sledovatelnost']
],4),'FSM udržuje vazbu mezi lidmi, postupy a důkazy. Například u změny musí být dohledatelné schválení i nové ověření.'));
add('validace',0,2,'validace',()=>MT('Rozliš účel jednotlivých činností.',sample([
 ['Srovnání dílčího návrhu se vstupním požadavkem','verifikace kroku návrhu'],
 ['Potvrzení vhodnosti realizované ochrany pro zamýšlené použití','validace funkce'],
 ['Kontrola dodržování postupů organizace','audit procesu'],['Určení následků změny před opravou','analýza dopadů'],
 ['Opakovaná zkouška dosud funkčních vazeb po změně','regresní zkouška']],4),
 'Verifikace kontroluje výstup kroku, validace zamýšlené použití a audit dodržování procesu.'));
add('validace',0,3,'plan-zkousek',()=>{
 const limit=pick([260,300,340,380]),times=shuf([limit-21,limit+pick([-8,7,18]),limit-13]),max=Math.max(...times);
 return NU(`Požadavek na dobu od narušení pole do zastavení je nejvýše ${limit} ms. Celkové časy tří měření jsou ${times.join(', ')} ms. Doba snímače 15 ms je už započtená. Jaká je rezerva vůči nejhoršímu měření? Překročení zapiš záporně. Zanedbej nejistotu.`,
 limit-max,0.1,'ms',`Nejdelší čas je ${max} ms. Rezerva = ${limit} − ${max} = ${limit-max} ms. Snímač podruhé nepřičítej. ${max>limit?'Jeden výsledek překročil mez.':'Všechna tři měření splnila časové kritérium.'}`);
});
add('validace',0,3,'plan-zkousek',()=>M(`Připravuješ plán zkoušek pro ${pick(['kryt','světelnou závoru','nouzové zastavení'])}. Co určíš před měřením?`,
 ['Podnět a výchozí podmínky','Očekávanou reakci','Pořadí zkoušek','Kritérium přijatelnosti'],
 ['Skutečně naměřenou dobu','Konečný verdikt o splnění','Seznam skutečně pozorovaných odchylek'],
 'Plán stanoví pravidla předem. Zjištěné hodnoty a verdikt se doplní až na základě pozorování.',{n:5,minGood:2}));
add('validace',0,2,'plan-zkousek',()=>OR(`Seřaď kroky od požadavku k závěru jedné zkoušky ${pick(['při seřizování','po návratu napájení','v automatickém režimu'])}.`,
 ['Z požadavku odvodit kritérium','Podle kritéria připravit zkoušku','Provést zkoušku a zapsat pozorování','Porovnat pozorování s kritériem'],
 'Mez se stanovuje předem, aby se nemohla přizpůsobit výsledku.'));
add('validace',0,1,'plan-zkousek',()=>tfPool([
 ['Zkoušky jen v automatickém režimu stačí i pro funkci, která má chránit při seřizování.',0,'Ověř chování ve všech pracovních režimech podle jejich specifikace.'],
 ['I po úspěšném výpočtu PL může být logika restartu chybná.',1,'Výpočet nepotvrdí správnost sekvence restartu.'],
 ['Nepozorovanou poruchu lze po jednom úspěšném testu z analýzy vyloučit.',0,'Vyloučení vyžaduje doložené technické předpoklady.'],
 ['Při validaci lze odhalit i chybějící požadavek ve specifikaci.',1,'Zkoumá se i úplnost požadavků pro zamýšlené použití.']]));
add('validace',0,3,'odpovednost',()=>S(`Po výměně ${pick(['brzdy','pohonu','stykače'])} se mohl prodloužit doběh. Co je pro ochranné pole rozhodující?`,
 'Ověřit nový celkový čas a posoudit umístění pole',['Porovnat jen štítkový výkon','Převzít dobu ze starého protokolu','Ověřit jen barvu signálky','Porovnat jen označení výrobce'],
 'Vzdálenost závisí na celé reakci až do zániku nebezpečí. Změna jediného článku může vyčerpat rezervu.'));
add('validace',0,2,'odpovednost',()=>M('Co umožňuje dohledat, které provedení funkce prošlo zkouškou?',
 ['Identifikátor programu v protokolu','Revize zapojení v záznamu','Odkaz na znění požadavku','Identifikace zkoušeného stroje'],
 ['Pouhý typ celé výrobkové řady','Samotná značka PLC','Neoznačená kopie projektu'],
 'Potřebuješ odlišit sestavu, verzi i příslušný požadavek od ostatních variant.',{n:5,minGood:2}));

/* Safety-related security */
add('zabezpeceni',0,2,'rozhrani',()=>MT('Jaký cíl sleduje uvedené opatření?',sample([
 ['Ověření identity servisního technika','autentizace'],['Rozdělení práv pro čtení a zápis','autorizace'],
 ['Porovnání obsahu se schválenou kopií','kontrola integrity'],['Protokol s časem změny a identitou','dohledatelnost'],
 ['Omezení přenosů mezi dvěma zónami','řízení datových toků'],['Zajištění funkčnosti při výpadku zdroje','dostupnost']],4),
 'Rozliš, kdo přistupuje, co smí dělat, zda data souhlasí a jak zásah zpětně doložíš.'));
add('zabezpeceni',0,3,'rozhrani',()=>M(`Do ${pick(['robotické buňky','paletizační stanice','balicí linky'])} se obnovuje konfigurace. Co může odhalit záměnu za jiný stroj?`,
 ['Porovnání identifikace cíle','Kontrola hodnot vůči schválenému zadání','Srovnání s evidovanou verzí pro daný stroj','Funkční zkouška odlišného režimu'],
 ['Samotné úspěšné přihlášení','Pouhá shoda přípony souboru','Pouze potvrzení, že přenos doběhl'],
 'Oprávněný uživatel může přenést platnou konfiguraci pro jinou sestavu. Rozhoduje vazba na konkrétní cíl.',{n:5,minGood:2}));
add('zabezpeceni',0,1,'zabezpeceni',()=>tfPool([
 ['Stejné číslo SIL a SRSL prokazuje stejnou vlastnost systému.',0,'SIL vyjadřuje integritu bezpečnostní funkce, SRSL v probíraném modelu požadavky na ochranu rozhraní.'],
 ['Také oprávněná změna parametru může mít nebezpečný následek.',1,'Přihlášení nezaručuje věcnou správnost nové hodnoty.'],
 ['Záznam o zásahu sám znemožní nepovolený zápis.',0,'Evidence pomůže při kontrole. Zápisu předchází řízení oprávnění.'],
 ['Místní panel může být relevantním rozhraním i u stroje bez internetového připojení.',1,'Rozhoduje možnost ovlivnit funkci, nikoli připojení k internetu.']]));
add('zabezpeceni',0,2,'rozhrani',()=>S(`Obsluha na panelu potřebuje jen číst ${pick(['mez rychlosti','dobu zpoždění','konfiguraci zóny'])}. Jak naplnit zásadu nejmenších oprávnění?`,
 'Pro tuto roli povolit pouze čtení daného údaje',['Sdílet plná práva servisu','Povolit zápis a skrýt historii','Povolit zápis každému přihlášenému','Udělit správu rolí místo čtení'],
 'Účet má mít pouze práva potřebná pro danou činnost. Evidence zásahů je samostatné opatření.'));
add('zabezpeceni',0,2,'rozhrani',()=>M('Co patří do rozboru cest, kterými lze změnit bezpečnostně významnou hodnotu?',
 ['Místní panel s možností zápisu','Obnova parametrů ze zálohy','Připojený servisní počítač s právy úprav','Síťové rozhraní pro konfiguraci'],
 ['Papírový výpis bez přístupu ke stroji','Samostatné mechanické počítadlo bez vazby na řízení','Jednosměrná signalizace bez zpětného vstupu'],
 'U každé cesty ověř, zda má skutečnou vazbu na hodnotu. Nezapomeň na údržbu a obnovu.',{n:5,minGood:2}));
add('zabezpeceni',0,2,'rozhrani',()=>MT('Co v tomto příkladu potřebuješ doložit?',sample([
 ['Kdo zasáhl a kdy','záznam události'],['Která hodnota je předepsaná','schválená specifikace'],
 ['Která mez je nyní aktivní','odečet z cílového zařízení'],['Jak stroj na mez reálně reagoval','výsledek funkční zkoušky'],
 ['Kdo smí upravovat nastavení','přidělená oprávnění']],3),'Požadovaný stav, aktuální nastavení, historie změn a pozorovaná reakce jsou čtyři různé druhy důkazů.'));
add('zabezpeceni',0,2,'zabezpeceni',()=>S(`Stanice má pro seřizování omezenou rychlost. Která otázka se zaměřuje na ochranu nastavení před změnou přes ${pick(['panel','servisní rozhraní','síťovou bránu'])}?`,
 'Která role smí zapisovat rychlostní mez?',['Jak dlouho pohon dobíhá?','Jak závažné může být poranění?','Jaká je četnost vstupů do zóny?','Jaký druh zastavení vyžaduje funkce?'],
 'Všechny otázky se mohou týkat stejné funkce. Práva zápisu určují, kdo smí měnit její konfiguraci.'));
}
