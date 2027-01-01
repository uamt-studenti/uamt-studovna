/* MPC-POV – data for the shared parts of the guide (engine/guide.js) */
Studovna.guide={
/* required = laboratory topics (label set in subject.js): [group, [[item, anchor], …]] */
required:[
 ['1 · Spektrální charakteristiky',[['Spektrum, viditelná oblast 380–780 nm, UV / VIS / IR','svetlo'],['Dominantní vlnová délka, pološířka (FWHM), relativní asymetrie','fwhm'],['Měření transmitance: tma, reference, filtr','filtry'],['Šedý (ND) vs. barevný filtr – co udělají se spektrem a s obrazem','filtry'],['Citlivost oka (555 nm) vs. křemíku (~900 nm)','detektory']]],
 ['2 · Aktivní triangulace',[['Triangulační trojúhelník, báze, úhly α a β','tri-geometrie'],['Vzorce a = ck/pxl, β, l a na čem závisí přesnost','tri-geometrie'],['Proč kalibrace místo výpočtu z geometrie','kalibrace-mnc'],['Model l = (k·t₁ + t₂)/(k·t₃ + 1) a soustava Bt = L','kalibrace-mnc'],['Nejmenší čtverce t = B⁺L, minimálně 3 body','kalibrace-mnc']]],
 ['3 · Termovize',[['Bolometr – princip měření','ir'],['Emisivita, odražená teplota, vzdálenost – proč je nastavovat','emisivita'],['Detekce kůže v HSV / YCbCr, fixní vs. adaptivní model','kuze'],['Fúze dat IR + VIS: rozlišení, zorné pole, paralaxa','fuze']]],
 ['4 · Hardwarové zpracování',[['CCD vs. CMOS, global vs. rolling shutter','ccd-cmos'],['Bayerova maska a demozaikování','bayer'],['PC vs. smart kamera vs. DSP/FPGA','hw'],['DSP DM6446: VLIW, 8 jednotek, MAC','hw'],['Komprese videa: prostorová a časová redundance, bit rate podle scény','hw']]],
 ['5 · Automatické ostření',[['Zobrazovací rovnice čočky, zvětšení, f = uZ/(Z+1)','cocka'],['Clonové číslo, řada clon, hloubka ostrosti','clona'],['Aktivní vs. pasivní (kontrastní) AF','ostreni'],['Kritérium ostrosti a hledání maxima projetím rozsahu','ostreni']]],
 ['6 · Defektoskopie',[['Reflexní vs. transmisní metoda snímání','reflexe-transmise'],['Stavový automat měřicího stavu z rozdílových snímků','defekt'],['Hrany maskou [1 1 1 0 −1 −1 −1], středy, polyfit osy','lokalizace']]],
 ['7 · Kalibrace mikroskopu',[['Měřítko v ose x a y a kdy platí (vzdálenost, telecentrický objektiv)','meritko'],['Kalibrační vzor: dvojice čar na mm','meritko'],['Houghova transformace přímek: normálový tvar, akumulátor','hough-primka']]],
 ['8 · Pasivní triangulace',[['Paralaxa a vzorce X, Y, Z = f·b/p','stereo-vzorce'],['Báze vs. společné zorné pole, chyba hloubky','stereo-vzorce'],['Nastavení rovnoběžných os a zobrazovací konstanta v pixelech','stereo']]],
 ['9 · Popis a klasifikace',[['Požadavky na příznaky (invariance, spolehlivost, diskriminabilita…)','popis'],['Radiometrické příznaky: plocha, obvod, kompaktnost, konvexnost…','radiometricke'],['Momenty a jak se dosáhne invariance','fotometricke'],['Indexace oblastí (bwlabel), 4- vs. 8-okolí','indexace'],['Typy klasifikátorů, rozhodovací strom, minimální vzdálenost','klasifikace']]],
 ['10 · Detekce pohybu',[['Čtyři případy kamera / objekt','pohyb'],['Jednostranný, oboustranný, kumulovaný rozdílový snímek','rozdilove'],['Statický a dynamický model pozadí, lineární zapomínání','rozdilove'],['Úsekové měření rychlosti dvěma kamerami','useky']]]],
/* lectures and their topics: [lecture, [[topic, anchor], …]] */
exam:[
 ['1 · Úvod a motivace',[['Vidění vs. grafika, proč je vidění těžké','retezec'],['Tradiční řetězec vs. AI, volba metody měření','vetve'],['Metodika vývoje zakázky, aplikace','navrh']]],
 ['2 · Fyzika v počítačovém vidění',[['Zdroje světla, spektrum, černé těleso','zdroje'],['Radiometrie a fotometrie','zdroje'],['Filtry, detektory, barva, IR kamera','filtry']]],
 ['3 · Optika',[['Osvětlení podle zdroje, rozložení a spektra, polarizace','osvetleni'],['Objektivy, parametry a vady','objektivy'],['Senzory CCD a CMOS','ccd-cmos']]],
 ['4 · Elektronika',[['Digitalizace, kvantování','digitalizace'],['Rozhraní kamer','rozhrani'],['Kde zpracovat obraz','hw']]],
 ['5 · Předzpracování',[['Šum a zkreslení','sum'],['Jasové transformace, histogram','jas'],['Geometrické transformace a interpolace','geom'],['Vyhlazování, hrany, morfologie','filtrace']]],
 ['5 · Segmentace',[['Prahování a určení prahu (Otsu)','prahovani'],['Hranové metody, Canny, sledování hranice','hranice'],['Houghova transformace','hough']]],
 ['5 · Měření v rovině',[['Měřítko a kalibrace','meritko'],['Zkreslení a jeho korekce','zkresleni'],['Homogenní souřadnice, rektifikace','homogenni'],['Subpixelové měření','subpixel']]],
 ['6 · Segmentace II',[['Oblasti, shlukování (K-means, Mean-shift)','oblasti'],['Srovnání se vzorem, neuronové sítě, textury','oblasti'],['Indexace oblastí','indexace']]],
 ['8 · Popis objektů',[['Příznakový vektor a prostor, redukce dimenze','popis'],['Radiometrické a hraniční deskriptory','radiometricke'],['Fotometrické deskriptory, momenty','fotometricke']]],
 ['9 · Klasifikace',[['Učení, ověření, přeučení','klasifikace'],['Lineární klasifikátor, etalony','linearni'],['Bayes, AdaBoost, PCA/LDA, Markov','bayes']]],
 ['10 · Analýza pohybu',[['Úlohy a problémy analýzy pohybu','pohyb'],['Rozdílové metody a model prostředí','rozdilove'],['Optický tok','optickytok']]],
 ['11 · OCR a kódy',[['Postup OCR a rozpoznání znaku','ocr-postup'],['EAN-13 a kontrolní číslice','carove'],['Braille, registrační značky','carove']]],
 ['12 · Optické 3D měření',[['Aktivní triangulace','triangulace'],['Stereo, epipolární geometrie','stereo-obecne'],['Interferometrie, ToF, další metody','metody3d']]],
 ['13 · Dopravní aplikace',[['Telematika, červená','doprava'],['Úsekové měření a nejistota','usekove'],['Hustota provozu, mýtné','hustota']]]],
/* flashcard topics */
cardTopics:{uvod:'Základy',svetlo:'Světlo · filtry',ir:'Termovize',optika:'Optika · ostření',snimace:'Snímače · HW',predzpr:'Předzpracování',segm:'Segmentace',mereni:'Měření · Hough',tri:'Triangulace · stereo',popis:'Popis',klas:'Klasifikace',pohyb:'Pohyb',ocr:'OCR · doprava'},
/* flashcards: [topic, lab topic 0/1, question, answer] */
cards:[
['uvod',0,'Čím se liší počítačové vidění od počítačové grafiky?','Vidění: vstupem je obraz skutečného světa (se šumem a zkreslením), cílem je popis a porozumění. Grafika: z popisu (primitiv) vytváří obraz bez šumu pro člověka. Na pomezí je rozšířená realita.'],
['uvod',0,'Proč je počítačové vidění těžké?','Projekce 3D → 2D ztrácí hloubku; jas závisí na barvě, odrazivosti, tvaru a natočení povrchu, poloze kamery i světla; šum a zkreslení; obrovská rozmanitost světa; velké množství dat.'],
['uvod',0,'Výhody a nevýhody tradičního řetězce oproti AI (hlubokému učení)?','Tradiční: málo dat, plná interpretovatelnost, menší výpočetní nároky; ale pracný návrh příznaků a citlivost na změny prostředí. AI: příznaky se naučí sama, robustní, univerzální; ale potřebuje velký dataset, výkonný HW a je to černá skříňka.'],
['svetlo',1,'Jaký je rozsah viditelného spektra a na jaké části se dělí optická spektroskopie?','VIS přibližně 380–780 nm. Optická spektroskopie 10–1000 nm: UV, VIS a IR.'],
['svetlo',1,'Co je dominantní vlnová délka, FWHM a relativní asymetrie?','Dominantní λ = vlnová délka maxima spektra. FWHM = šířka pásma v polovině výšky vrcholu. Asymetrie = (a − b)/min(a, b), kde a, b jsou vzdálenosti vrcholu od levého a pravého okraje v polovině výšky.'],
['svetlo',1,'Jak se měří transmitance filtru spektrometrem?','Uloží se spektrum za tmy D, spektrum referenčního zdroje R bez filtru a spektrum S s filtrem; T = (S − D)/(R − D).'],
['svetlo',1,'Který filtr sníží amplitudu spektra, ale zachová jeho tvar? Proč?','Šedý (neutrální, ND) filtr – tlumí všechny vlnové délky stejně.'],
['svetlo',1,'Jak se v obraze projeví barevný filtr?','Objekty v barvě filtru vyjdou světlé (jako bílá), objekty v doplňkové barvě tmavé. Tím se zvýší kontrast mezi barvami, nebo se barva naopak „zneviditelní“.'],
['svetlo',1,'Kde má maximum citlivosti oko a kde křemíkový snímač?','Oko ve dne ~555 nm (logaritmická odezva). Křemík ~900 nm v blízkém IR (lineární odezva) – proto IR-cut filtr a gama korekce.'],
['svetlo',0,'Co říká Wienův posunovací zákon?','Maximum vyzařování černého tělesa se s rostoucí teplotou posouvá ke kratším vlnovým délkám: λmax = b/T, b ≈ 2,9·10⁻³ m·K.'],
['svetlo',0,'Rozdíl radiometrie a fotometrie? Jednotky cd, lm, lx.','Radiometrie: skutečná energie (W, W/sr, W/m²). Fotometrie: vážená citlivostí oka. cd = svítivost do 1 sr, lm = cd·sr (tok), lx = lm/m² (osvětlení, klesá s kvadrátem vzdálenosti).'],
['svetlo',0,'Co je CRI?','Index podání barev – věrnost barev oproti ideálnímu zdroji v %. ~80 % hranice kvalitního vnímání, náročné provozy ≥ 90 %, sodíková výbojka 0 %.'],
['ir',1,'Jak funguje bolometr?','IR záření ohřeje absorpční vrstvu a nosník s odporovým meandrem; jeho odpor se mění s teplotou. Matice mikrobolometrů na čipu dá obraz.'],
['ir',1,'Proč se u termokamery nastavuje emisivita a odražená teplota?','Kamera měří vyzářený výkon. Povrch s ε < 1 vyzařuje méně a odráží záření okolí; bez správné ε a teploty okolí kamera spočítá špatnou teplotu (lesklý kov vyjde „studený“ nebo ukáže okolí).'],
['ir',1,'Proč se kůže ve viditelném spektru hledá v HSV nebo YCbCr?','Oddělí jas (V, Y), který se mění s osvětlením; model pracuje jen s barevnými složkami (HS, CbCr) – menší závislost na světle a jednodušší výpočet.'],
['ir',1,'Fixní vs. adaptivní model barvy kůže?','Fixní: průměrný model z databáze (musí odpovídat osvětlení). Adaptivní: vychází z minimálního modelu a upravuje ho (růst oblastí, Mean-shift).'],
['ir',1,'Co je fúze dat a co se řeší při spojení IR a VIS obrazu?','Spojení dat z více senzorů s menší nejistotou. Řeší se různé rozlišení (IR menší), různé zorné pole a paralaxa; masky se pak spojí logickými operacemi.'],
['optika',1,'Zobrazovací rovnice čočky a příčné zvětšení?','1/u + 1/v = 1/f; Z = Y′/Y = v/u; odtud f = uZ/(Z + 1).'],
['optika',1,'Co je clonové číslo a jak se mění světlo mezi sousedními clonami?','z = f/d. Řada 1 · 1,4 · 2 · 2,8 · 4 · 5,6 · 8 · 11 · 16 · 22 – každý krok propustí polovinu světla.'],
['optika',1,'Jak clona ovlivní hloubku ostrosti?','Zavřená clona (velké z) = větší hloubka ostrosti, ale méně světla. Otevřená = malá hloubka ostrosti.'],
['optika',1,'Aktivní vs. pasivní automatické ostření?','Aktivní: změří vzdálenost (IR, ultrazvuk, laser). Pasivní: hledá polohu s maximálním kontrastem na hranách (kritérium ostrosti).'],
['optika',1,'Jak funguje automatické ostření v laboratoři 5?','Objektiv se po sériové lince nastavuje na polohy v rozsahu (lfp 0000–0400), pro každý snímek se spočítá kritérium ostrosti (např. energie gradientu), vybere se maximum a objektiv se na něj nastaví.'],
['optika',1,'Proč kritérium ostrosti funguje?','Rozostření je dolní propust – ubírá vysoké frekvence a gradienty. Ostrý snímek má největší energii gradientu (Laplaciánu, rozptyl jasu).'],
['optika',0,'Co je telecentrický objektiv a proč se hodí pro měření?','Clona v ohnisku propustí jen paprsky rovnoběžné s osou → rovnoběžné promítání; velikost obrazu nezávisí na vzdálenosti, bez perspektivy. Nevýhoda: velký, drahý, málo světla.'],
['optika',0,'Jaké jsou vady objektivu?','Geometrické zkreslení (soudek, poduška), chromatická aberace, vinětace (optická, mechanická), odlesky.'],
['snimace',1,'Hlavní rozdíly CCD a CMOS?','CCD: náboj se vysouvá, nízký šum, lineární, global shutter, pomalejší čtení celého čipu. CMOS: přímé adresování pixelů (ROI), rychlý, levný, procesor na čipu (smart kamera), vyšší šum, často rolling shutter.'],
['snimace',1,'Co způsobí rolling shutter?','Řádky se exponují postupně, rychle se pohybující objekty jsou zkosené nebo deformované.'],
['snimace',1,'Co je Bayerova maska?','Barevné filtry RGGB nad pixely: 50 % zelených, 25 % červených, 25 % modrých; chybějící složky se interpolují (demozaikování).'],
['snimace',1,'Čím je výkonný DSP DM6446 a kolik MAC zvládne?','Dvojjádro: DSP C64x+ 600 MHz s 8 paralelními jednotkami (VLIW) + ARM9 300 MHz. Až 8 MAC za takt → 4800 milionů MAC/s.'],
['snimace',1,'Proč při kompresi videa závisí bit rate na obsahu scény?','Komprese odstraňuje prostorovou (uvnitř snímku) a časovou redundanci (mezi snímky). Statická jednolitá scéna se zkomprimuje hodně, pohyb, detaily a šum zvyšují tok.'],
['snimace',0,'Porovnej rozhraní GigE, USB 3, Camera Link, CoaXPress.','GigE 1 Gbit/s do 100 m, levné. USB 3 5 Gbit/s do 5 m. Camera Link až ~5,5 Gbit/s, max 10 m, drahé. CoaXPress 6,25 Gbit/s na kabel, desítky m, napájení po koaxu.'],
['predzpr',0,'Jaké jsou typy šumu?','Bílý, Gaussův, pepř a sůl (impulsní), aditivní, multiplikativní, kvantizační.'],
['predzpr',0,'Jak se provede jasová korekce ze tří snímků?','Ic = M·(I0 − Ib)/(If − Ib): I0 s objektem, If bez objektu (osvětlení), Ib za tmy.'],
['predzpr',0,'Průměrový vs. mediánový filtr?','Průměr (lineární) potlačí šum, ale rozmaže hrany; na pepř a sůl nestačí. Medián (nelineární) odstraní pepř a sůl a zachová hrany, poškodí tenké čáry a rohy.'],
['predzpr',0,'Sobel vs. Laplacián?','Sobel: 1. derivace, směrové masky, velikost a směr hrany. Laplacián: 2. derivace, jedna maska, invariantní vůči rotaci, hrana = průchod nulou, velmi citlivý na šum.'],
['predzpr',0,'Kroky Cannyho detektoru?','Gaussovo vyhlazení → velikost a směr gradientu → ztenčení (lokální maxima) → prahování s hysterezí (TH, TL).'],
['predzpr',0,'Otevření a uzavření v morfologii?','Otevření = eroze + dilatace (odstraní malé objekty a výběžky). Uzavření = dilatace + eroze (zaplní malé díry a zálivy).'],
['predzpr',0,'Co je ekvalizace histogramu?','Monotónní transformace jasu podle kumulativního histogramu, aby byl výsledný histogram co nejrovnoměrnější – zvýší kontrast.'],
['segm',0,'Jak funguje Otsuova metoda?','Projde všechny prahy T a vybere ten, který maximalizuje rozptyl mezi třídami n0·n1·(μ0 − μ1)² (ekvivalentně minimalizuje vnitřní rozptyl).'],
['segm',0,'Kdy použít adaptivní prahování?','Při nerovnoměrném osvětlení – práh je funkcí polohy (z okolí pixelu nebo oblasti).'],
['segm',0,'Co je procentní prahování?','Práh z kumulativního histogramu podle známého podílu plochy objektu (např. text pokrývá 20 % stránky).'],
['segm',0,'Jak funguje K-means?','Zvol K středů; opakuj: přiřaď vzory nejbližšímu středu, přepočítej středy jako průměr; dokud se přiřazení mění.'],
['segm',1,'Jak funguje dvouprůchodová indexace oblastí?','1. průchod: pixel převezme barvu obarvených sousedů nebo dostane novou, kolize se zapíší do tabulky ekvivalence. 2. průchod: přebarvení podle tabulky. Výsledek závisí na 4- nebo 8-okolí.'],
['mereni',1,'Kdy platí měřítko získané kalibrací v rovině kolmé k ose kamery?','Jen v kalibrované vzdálenosti (bez telecentrického objektivu). Při nekolmé rovině se navíc uplatní perspektiva.'],
['mereni',1,'Co znamená číslo na kalibračním vzoru mikroskopu?','Počet dvojic čar (černá + bílá) na 1 mm.'],
['mereni',1,'Proč Houghova transformace přímek používá normálový tvar r = x·cosθ + y·sinθ?','Ve tvaru y = kx + q je směrnice neomezená (svislá přímka). Normálový tvar má omezené parametry θ a r.'],
['mereni',1,'Princip Houghovy transformace?','Každý hranový bod hlasuje do akumulátoru pro všechny přímky, které jím procházejí (sinusoida v prostoru θ, r). Maximum akumulátoru = přímka.'],
['mereni',0,'Výhody a nevýhody Houghovy transformace?','Odolná vůči šumu, přerušení hran a zakrytí. Nevýhody: diskretizace, víc maxim pro tlusté nebo zkreslené hrany, dá přímky místo úseček, výpočetně náročná.'],
['mereni',0,'Kolik bodů je potřeba k určení projektivní transformace rovina–rovina a proč?','4 body (8 neznámých matice 3×3 s h33 = 1, každý bod dá 2 rovnice).'],
['mereni',0,'Co je subpixelové měření?','Určení polohy hrany přesněji než na 1 pixel z průběhu jasu přes několik pixelů (inflexní bod, parabola, proložení mnoha bodů).'],
['tri',1,'Na čem závisí přesnost aktivní triangulace?','Lepší s větší bází, vyšším rozlišením a delším ohniskem; horší s větším čipem (pixely) a větší vzdáleností.'],
['tri',1,'Jaký kalibrační model se používá v úloze 2 a jak se řeší?','l = (k·t1 + t2)/(k·t3 + 1) → k·t1 + t2 − l·k·t3 = l → Bt = L → t = (B<sup>T</sup>B)<sup>−1</sup>B<sup>T</sup>L. Aspoň 3 body.'],
['tri',1,'Vzorce pro stereo s rovnoběžnými osami?','p = x′ − x″; X = x′·b/p; Y = y′·b/p; Z = f·b/p.'],
['tri',1,'Jak ovlivní báze stereo měření?','Větší báze = větší paralaxa = přesnější hloubka, ale menší společně viditelný prostor. Volí se největší, při které obě kamery vidí celý objekt.'],
['tri',1,'Jak roste chyba hloubky se vzdáleností ve stereu?','ΔZ ≈ Z²/(f·b)·Δp – s kvadrátem vzdálenosti.'],
['tri',0,'Co je epipolární přímka?','Průmět paprsku z jedné kamery do druhé; korespondující bod leží na ní → hledání z 2D na 1D. Popisuje ji fundamentální matice.'],
['tri',0,'dToF vs. iToF?','dToF měří dobu letu pulzu (d = c·t/2, t = doba letu tam a zpět), velký dosah, drahá elektronika. iToF měří fázový posun modulovaného světla, vysoké rozlišení na krátkou vzdálenost, fázová nejednoznačnost.'],
['popis',1,'Jaké jsou požadavky na příznaky?','Invariantnost, spolehlivost, diskriminabilita, efektivita výpočtu, časová invariance.'],
['popis',1,'Co je kompaktnost a konvexnost?','Kompaktnost = obvod²/plocha (minimum má kruh, 4π). Konvexnost = plocha/plocha konvexního obalu (1 = konvexní).'],
['popis',1,'Jak se z momentů dosáhne invariance na posun, měřítko a rotaci?','Posun: centrální momenty vůči těžišti. Měřítko: normalizace m00. Rotace: momentové invarianty (Hu).'],
['popis',1,'Selekce vs. extrakce příznaků?','Selekce vybere podmnožinu (význam zůstane). Extrakce vytvoří nové příznaky z původních (např. PCA) – silnější, ale bez fyzikálního významu.'],
['popis',0,'Co je Eulerovo číslo?','Počet souvislých částí − počet děr; topologicky invariantní.'],
['popis',0,'Proč jsou absolutní hodnoty Fourierových deskriptorů invariantní na rotaci?','Rotace = cyklický posun bodů hranice = změna fáze spektra; amplituda se nemění.'],
['klas',1,'Jaké jsou typy klasifikátorů podle metody?','Symbolické (rozhodovací stromy ID3, C4.5), subsymbolické (neuronové sítě, genetické algoritmy), statistické (Bayes), paměťové (IBL).'],
['klas',1,'Výhody a nevýhody rozhodovacích stromů?','Rychlé, přehledné, jednoduché, snadno rozšiřitelné; učení s učitelem. Selžou, když se vzor mírně liší od trénovacích.'],
['klas',1,'Jak klasifikuje klasifikátor podle minimální vzdálenosti?','Každá třída má etalon; vzor patří k nejbližšímu (Eukleidovsky). Hranice mezi dvěma etalony je nadrovina.'],
['klas',0,'Co je přetrénování?','Klasifikátor se přizpůsobí i šumu v trénovacích datech a na nových datech je horší.'],
['klas',0,'Jaký předpoklad má naivní Bayesův klasifikátor?','Statistickou nezávislost příznaků.'],
['klas',0,'Princip AdaBoost?','Postupně vybírá slabé klasifikátory s nejmenší váženou chybou, dává jim váhu α = ½·ln((1 − ε)/ε) a zvyšuje váhu špatně klasifikovaných vzorů; výsledek sign(Σ α·h).'],
['klas',0,'PCA vs. LDA?','PCA bez informace o třídách zachová největší rozptyl (komprese). LDA maximalizuje rozdíl mezi třídami a minimalizuje rozptyl uvnitř tříd (klasifikace).'],
['pohyb',1,'Jednostranný, oboustranný a kumulovaný rozdílový snímek?','Jednostranný: trunc(f1 − f2) ≥ ε, jen kde f1 > f2. Oboustranný: |f1 − f2| ≥ ε, operandy zaměnitelné. Kumulovaný: vážený součet, nese směr pohybu.'],
['pohyb',1,'Proč rozdíl dvou po sobě jdoucích snímků nestačí?','Nedetekuje vnitřek jednolitého pohybujícího se objektu, kde se jas nemění → model pozadí.'],
['pohyb',1,'Jak se získá statický model pozadí?','Snímek čisté scény, průměr nebo medián série snímků, nebo naivně první snímek.'],
['pohyb',1,'Algoritmus dynamické aktualizace modelu pozadí?','Rozdíl posledních dvou snímků: dynamická → neaktualizuj. Statická: rozdíl s modelem; bez lokálních změn → b = α·f + (1 − α)·b (α = 0,01).'],
['pohyb',1,'Jak se měří úseková rychlost dvěma kamerami?','Každá kamera zaznamená čas průjezdu svým místem; v = d/(t2 − t1). Delší úsek = menší relativní chyba.'],
['pohyb',0,'Co je aperturní problém?','Přes malý výřez nelze určit skutečný směr pohybu (u hrany vidíme jen složku kolmou na hranu).'],
['pohyb',0,'Rovnice optického toku?','fx·dx/dt + fy·dy/dt = −ft (z předpokladu konstantního jasu bodu); jedna rovnice pro dvě neznámé.'],
['ocr',0,'Postup OCR tištěného textu?','Bloky a tok textu → geometrická a jasová korekce → řádky → slova → segmentace znaků → rozpoznání → slovník.'],
['ocr',0,'Jak se počítá kontrolní číslice EAN-13?','Součet číslic na sudých pozicích × 3 + součet na lichých; K = doplněk do nejbližšího násobku 10.'],
['ocr',0,'Rozpoznání znaku srovnáním se vzorem – výhody a nevýhody?','Jednoduché, výpočetně nenáročné, bez dalšího klasifikátoru; silně citlivé na geometrické a jasové zkreslení.'],
['ocr',0,'Proč delší úsek zpřesňuje úsekové měření rychlosti?','Δv = Δs/t + s/t²·Δt; pevné chyby polohy a času se dělí delší dobou průjezdu.'],
['uvod',0,'Čím se liší zpracování obrazu, počítačové vidění a strojové vidění?','Zpracování obrazu: obraz → obraz (filtrace, komprese), bez interpretace. Počítačové vidění: porozumění obrazu (popis, 3D, klasifikace, rozhodnutí). Strojové vidění: praktické nasazení v průmyslu a automatizaci v reálném čase (HW, optika, osvětlení).'],
['optika',0,'Jak poznáš spojku a rozptylku podle tvaru? Vyjmenuj typy.','Spojka je uprostřed tlustší (f > 0): bikonvexní, plankonvexní, dutovypuklá (spojný meniskus). Rozptylka je uprostřed tenčí (f < 0): bikonkávní, plankonkávní, vypuklodutá (rozptylný meniskus).'],
['optika',0,'Napiš zobrazovací rovnici ve tvaru z přednášky (vzdálenosti od ohnisek) a Newtonův tvar.','1/(f + z′) + 1/(f + z) = 1/f, zvětšení m = (f + z′)/(f + z). Po roznásobení z·z′ = f².'],
['optika',0,'Proč příliš zavřená clona obraz rozmaže?','Ohyb (difrakce) na malém otvoru – bod se zobrazí jako Airyho disk, který s rostoucím clonovým číslem roste.'],
['snimace',0,'Jak se aliasing projeví ve spektru?','Vzorkování opakuje spektrum s periodou fs. Je-li v signálu frekvence nad fs/2, kopie se překryjí a vysoká frekvence se přeloží do nízkých (f_alias = |f − k·fs|). Obrana: dolní propust před vzorkováním.'],
['snimace',0,'Popiš řetězec JPEG. Který krok je ztrátový?','RGB → YCbCr + podvzorkování barvy → bloky 8×8 → 2D DCT → kvantování (jediný ztrátový krok) → cik-cak, RLE, Huffman.'],
['snimace',0,'Co jsou I-, P- a B-snímky?','I: kódovaný samostatně (jako JPEG). P: předpověď z předchozího snímku s kompenzací pohybu. B: obousměrná předpověď z předchozího i následujícího.'],
['predzpr',0,'Napiš Sobelovu masku pro horizontální hrany. Proč „horizontální“?','[−1 −2 −1; 0 0 0; 1 2 1]. Vodorovná hrana = jas se mění ve svislém směru y, proto maska derivuje podle y. Pro vertikální hranu je maska transponovaná.'],
['predzpr',0,'Jaký je rozdíl mezi konvolucí a korelací s maskou?','Konvoluce používá masku otočenou o 180°, korelace ji přiloží přímo. U symetrických masek je to totéž, u Sobela se liší jen znaménko.'],
['predzpr',0,'Jak Harrisův operátor rozliší plochu, hranu a roh?','Ze strukturního tenzoru M (součty Ix², IxIy, Iy² v okně): R = det M − k(tr M)². Obě vlastní čísla malá → plocha; jedno velké → hrana (R < 0); obě velká → roh (R ≫ 0).'],
['predzpr',0,'Co dělá operace tref či miň a jak z ní vznikne ztenčování?','Hledá přesnou konfiguraci pixelů: (A ⊖ B1) ∩ (Aᶜ ⊖ B2). Ztenčování = A minus výsledek, opakované pro masky natočené po 45° až do ustálení → kostra.'],
['segm',0,'Snakes vs. level-set – hlavní rozdíl?','Snakes deformují přímo konturu (citlivé na inicializaci, neumí změnit topologii). Level-set mění funkci, kontura je její nulová hladina → umí dělení a slučování objektů.'],
['popis',0,'Co měří energie a entropie histogramu?','Energie Σ p² = uniformita (1 pro jednolitý jas). Entropie −Σ p·log₂ p = neuspořádanost (maximum pro rovnoměrný histogram).'],
['popis',0,'Kdy pomůže jádrová (kernel) PCA?','Když třídy nejsou lineárně oddělitelné (např. soustředná mezikruží) – nelineární transformace je převede na oddělitelné.'],
['klas',0,'Čím se liší Mahalanobisova vzdálenost od Eukleidovské?','√((X − V)<sup>T</sup> Σ<sup>−1</sup> (X − V)) – zohlední rozptyl a korelaci příznaků (kovarianční matice). Eukleidovská selže při různých rozsazích a korelaci.'],
['klas',0,'Čím je zvláštní levo-pravý Markovův model?','Stav se nemůže vrátit (a_ij = 0 pro j < i): jen smyčka, krok vpřed nebo skok. Použití pro časové posloupnosti, např. rozpoznávání řeči.'],
['ocr',0,'Proč se Braillovo písmo snímá šikmým světlem?','Body i papír mají stejnou barvu; šikmé světlo vytvoří u každého bodu dvojici světlo + stín. Difúzní světlo by reliéf skrylo.'],
['tri',0,'Jak se z interferogramu určí deformace a co interferometrie neumí?','d_z = (λ/2)·ΔS, ΔS = změna interferenčního řádu. Jednoznačná jen v rozsahu λ/2 a nepozná, zda řád roste, či klesá.'],
['tri',0,'Proč je ToF náročný na elektroniku?','Světlo urazí 30 cm za 1 ns, tam a zpět → 1 ns ≈ 15 cm vzdálenosti; přesnost mm vyžaduje pikosekundové měření času.'],
['ocr',0,'Jaké jsou metody elektronického výběru mýtného?','DSRC (mikrovlnná / IR komunikace s OBU), GNSS/CN (satelitní navigace + mobilní síť), LSVA (DSRC + GNSS + tachograf).']
]};

/* MPC-POV – interactive guide widgets */
{
const S=Studovna,$=s=>document.querySelector(s),fmt=S.fmt;
const on=(id,f)=>{const e=document.getElementById(id);if(e){e.addEventListener('input',f);e.addEventListener('change',f)}};
const num=id=>+document.getElementById(id).value;
/* fixed number of decimals everywhere (results must not jump while a slider moves) */
const nf=(v,d=2,o)=>S.num(+v,d,o),nv=(v,d=2,o)=>S.nv(+v,d,o);

/* ---------- Processing chain (header) ---------- */
{const sv=$('#chain'),info=$('#chainInfo');
 const CH=[
  ['Světlo a scéna','Co se má na obraze ukázat a jak to nasvítit. Zdroj, jeho spektrum a směr, odraz nebo průchod předmětem. Nejlevnější místo, kde se dá zvýšit kontrast.',[['svetlo','Světlo, spektrum, filtry'],['osvetleni','Osvětlení a metody snímání'],['ir','Termovize']]],
  ['Optika','Objektiv promítne scénu na snímač: zvětšení, zorné pole, ostrost, hloubka ostrosti, zkreslení. Clona řídí světlo i hloubku ostrosti.',[['optika','Objektivy, clona, ostření']]],
  ['Snímač','Převod fotonů na náboj a čísla: CCD/CMOS, maticový nebo řádkový, barevný (Bayerova maska), rozlišení, dynamika, expozice.',[['snimace','Snímače, rozhraní, HW']]],
  ['Přenos a hardware','Rozhraní (GigE, USB, Camera Link), komprese videa, zpracování na DSP, FPGA nebo v chytré kameře.',[['snimace','HW zpracování a komprese']]],
  ['Předzpracování','Úprava obrazu bez ztráty důležité informace: histogram, filtrace šumu, zvýraznění hran, morfologie, geometrické korekce.',[['predzpr','Předzpracování']]],
  ['Segmentace','Rozdělení obrazu na objekty a pozadí: prahování, barva, hrany, oblasti, rozdílové snímky.',[['segmentace','Segmentace'],['defekt','Defektoskopie'],['pohyb','Pohyb']]],
  ['Popis','Každý objekt se změří: plocha, obvod, kompaktnost, momenty, barva, textura → vektor příznaků.',[['popis','Popis objektů'],['hough','Hough – přímky a kružnice']]],
  ['Klasifikace','Podle příznaků se rozhodne, do které třídy objekt patří: pravidla, minimální vzdálenost, Bayes, rozhodovací strom, neuronová síť.',[['klasifikace','Klasifikace'],['ocr','OCR']]],
  ['Měření a rozhodnutí','Výstup úlohy: rozměr v mm, 3D poloha, dobrý/vadný kus, rychlost vozidla, přečtený text.',[['mereni','Měření v rovině'],['triangulace','Aktivní triangulace'],['stereo','Stereo a 3D'],['doprava','Doprava']]]];
 const show=i=>{sv.querySelectorAll('g[data-i]').forEach(g=>g.classList.toggle('sel',+g.dataset.i===i));const c=CH[i];
  info.innerHTML=`<h4>${c[0]}</h4><p>${c[1]}</p><p>${c[2].map(([a,t])=>`<a href="#${a}">${t}</a>`).join(' · ')}</p>`};
 sv.querySelectorAll('g[data-i]').forEach(g=>{g.setAttribute('tabindex','0');g.setAttribute('role','button');
  g.addEventListener('click',()=>show(+g.dataset.i));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(+g.dataset.i)}})});
 show(0)}

/* ---------- Data rate ---------- */
{const f=()=>{const B=num('dW')*num('dH')*num('dC')*num('dB')/8,fps=num('dF');const u=b=>b>=1048576?nv(b/1048576)+' MB':nv(b/1024)+' kB';
  $('#dOut').innerHTML=`snímek ${u(B)}`+(fps>0?` · tok ${u(B*fps)}/s`:'')};['dW','dH','dB','dC','dF'].forEach(i=>on(i,f));f()}

/* ---------- Spectra ---------- */
const LAM=S.linspace(350,1000,651);
const gauss=(l,c,w)=>Math.exp(-0.5*((l-c)/w)**2);
const planck=(l,T)=>{const x=l*1e-9;return 1/(x**5*(Math.exp(1.4388e-2/(x*T))-1))};
const SRC={
 red:l=>gauss(l,630,9),green:l=>gauss(l,525,15),blue:l=>gauss(l,465,10),ir:l=>gauss(l,850,18),
 white:l=>gauss(l,450,10)+.55*gauss(l,560,45)+.25*gauss(l,620,40),
 bulb:l=>planck(l,3200)/planck(906,3200),
 fluo:l=>.9*gauss(l,436,3)+gauss(l,546,3)+.85*gauss(l,611,4)+.25*gauss(l,490,5)+.18*gauss(l,580,6)+.05,
 sun:l=>planck(l,5800)/planck(500,5800)*(1-.25*gauss(l,760,4)-.35*gauss(l,940,15))};
const FIL={none:l=>1,nd:l=>.4,
 red:l=>1/(1+Math.exp(-(l-600)/8)),green:l=>.85*gauss(l,530,30),blue:l=>.85/(1+Math.exp((l-500)/10)),
 yellow:l=>1/(1+Math.exp(-(l-500)/8)),irc:l=>1/(1+Math.exp((l-680)/10)),irp:l=>1/(1+Math.exp(-(l-760)/10)),bp:null};
function measure(y){let im=0;y.forEach((v,i)=>{if(v>y[im])im=i});const M=y[im],h=M/2;if(M<=1e-6)return null;
 let i=im;while(i>0&&y[i]>h)i--;let j=im;while(j<y.length-1&&y[j]>h)j++;
 const li=i<im?LAM[i]+(h-y[i])/(y[i+1]-y[i])*(LAM[i+1]-LAM[i]):LAM[0],ri=j>im?LAM[j-1]+(y[j-1]-h)/(y[j-1]-y[j])*(LAM[j]-LAM[j-1]):LAM[LAM.length-1];
 const a=LAM[im]-li,b=ri-LAM[im];return {dom:LAM[im],fw:a+b,a,b,as:(a-b)/Math.max(Math.min(a,b),1e-9),edge:i===0||j===y.length-1}}
if($('#spPlot')){
 const host=$('#spPlot');
 const V=S.ui.controls($('#spCtl'),[
  {id:'s',label:'Zdroj',value:'white',options:[['red','LED červená'],['green','LED zelená'],['blue','LED modrá'],['ir','LED IR 850 nm'],['white','LED bílá (modrá + luminofor)'],['bulb','Žárovka 3200 K'],['fluo','Zářivka'],['sun','Slunce (5800 K)']]},
  {id:'f',label:'Filtr',value:'none',options:[['none','bez filtru'],['nd','šedý (ND, 40 %)'],['red','červený (horní propust 600 nm)'],['yellow','žlutý (horní propust 500 nm)'],['green','zelený'],['blue','modrý'],['irc','IR-cut'],['irp','IR propust'],['bp','pásmová propust (nastav)']]},
  {id:'c',label:'Střed propusti',min:400,max:900,step:5,value:560,unit:'nm',digits:3},
  {id:'w',label:'Šířka propusti (FWHM)',min:10,max:200,step:5,value:40,unit:'nm',digits:3}],(v,id)=>{
   /* the band-pass sliders only make sense for the adjustable filter: moving them switches the filter to it */
   if((id==='c'||id==='w')&&V.f!=='bp'){V.f='bp';$('#spCtl').querySelectorAll('select')[1].value='bp'}draw()});
 const bpUi=()=>{const L=$('#spCtl').children;for(const i of [2,3])if(L[i]){L[i].style.opacity=V.f==='bp'?1:.55;L[i].title=V.f==='bp'?'':'Posunutím se filtr přepne na pásmovou propust'}};
 const P=S.plot(host,{h:300,legend:true,x:{label:'λ [nm]',min:350,max:1000},y:{label:'relativní intenzita [–]',min:0,max:1.05},series:[]});
 function draw(){const src=SRC[V.s],fl=V.f==='bp'?(l=>gauss(l,V.c,V.w/2.3548)):FIL[V.f];
  const ys=LAM.map(src),m=Math.max(...ys),s=ys.map(v=>v/m),t=LAM.map(fl),o=s.map((v,i)=>v*t[i]);
  const r=measure(o);
  P.update({h:300,legend:true,x:{label:'λ [nm]',min:350,max:1000},y:{label:'relativní intenzita [–]',min:0,max:1.05},
   areas:[{x0:380,x1:780,y0:0,y1:1.05,c:6}],
   series:[{data:LAM.map((l,i)=>[l,s[i]]),c:3,label:'zdroj',thin:true},{data:LAM.map((l,i)=>[l,t[i]]),c:2,dash:'dash',label:'propustnost filtru'},{data:LAM.map((l,i)=>[l,o[i]]),c:1,area:true,label:'na snímač'}],
   marks:r?[{x:r.dom,y:Math.max(...o),shape:'o',c:1}]:[]});
  bpUi();$('#spOut').innerHTML=r?`dominantní λ ${nv(r.dom,0,{w:5})} nm · FWHM ${nv(r.fw,0,{w:5})} nm · asymetrie ${r.edge?'– (pík sahá mimo rozsah)':nv(r.as,2,{sign:true})}`:'Filtr nepropustí nic z tohoto zdroje.'}
 draw()}
/* Wien */
{const f=()=>{const T=num('wT');if(!(T>0))return;const l=2.898e-3/T;$('#wOut').innerHTML=`λmax = ${l>=1e-6?nv(l*1e6,2)+' µm':nv(l*1e9,0)+' nm'}`};on('wT',f);f()}
/* cd → lm → lx */
{const f=()=>{const I=num('lI'),b=num('lB')*Math.PI/180,r=num('lR');const sr=2*Math.PI*(1-Math.cos(b/2)),lm=I*sr;
  $('#lOut').innerHTML=`prostorový úhel ${nv(sr,3)} sr · tok ${nv(lm,1)} lm · osvětlení ${nv(I/(r*r),1)} lx`};['lI','lB','lR'].forEach(i=>on(i,f));f()}
/* eye vs silicon */
if($('#eyePlot')){const L=S.linspace(350,1100,300);
 S.plot($('#eyePlot'),{h:250,legend:true,x:{label:'λ [nm]',min:350,max:1100},y:{label:'relativní citlivost [–]',min:0,max:1.05},
  series:[{data:L.map(l=>[l,gauss(l,555,42)]),c:2,label:'oko, den (555 nm)'},{data:L.map(l=>[l,gauss(l,507,38)]),c:4,dash:'dash',label:'oko, noc (507 nm)'},{data:L.map(l=>[l,Math.exp(-(((l-880)/(l<880?330:150))**2))]),c:1,label:'křemík (max ~900 nm)'}]})}
/* ---------- Emissivity ---------- */
{const f=()=>{const sg=5.670e-8,T=num('eT')+273.15,er=Math.min(1,Math.max(.01,num('eR'))),es=Math.min(1,Math.max(.01,num('eS'))),Ta=num('eA')+273.15;
  const W=er*sg*T**4+(1-er)*sg*Ta**4,x=(W-(1-es)*sg*Ta**4)/(es*sg);
  $('#eOut').innerHTML=x>0?`kamera ukáže ${nv(x**.25-273.15,1)} °C (skutečně ${nv(T-273.15,1)} °C)`:'nastavená emisivita dává nesmyslný výsledek'};
 ['eT','eR','eS','eA'].forEach(i=>on(i,f));f()}
/* ---------- Skin colour YCbCr ---------- */
{const f=()=>{const h=$('#skC').value,R=parseInt(h.slice(1,3),16),G=parseInt(h.slice(3,5),16),B=parseInt(h.slice(5,7),16);
  const Y=.299*R+.587*G+.114*B,Cb=128-.1687*R-.3313*G+.5*B,Cr=128+.5*R-.4187*G-.0813*B,ok=Cb>=77&&Cb<=127&&Cr>=133&&Cr<=173;
  $('#skSw').style.background=h;$('#skOut').innerHTML=`Y ${nv(Y,0)} · Cb ${nv(Cb,0)} · Cr ${nv(Cr,0)} → ${ok?'<b>kůže</b>':'není kůže'}`};on('skC',f);f()}
/* ---------- Lighting geometry ---------- */
if($('#litSv')){const sv=$('#litSv');
 const cam=`<rect x="172" y="8" width="56" height="34" rx="5" fill="var(--sl)"/><path d="M184 42h32l-6 14h-20z" fill="var(--sl)"/><text x="200" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">kamera</text>`;
 const defs=`<defs><marker id="lA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="var(--red)"/></marker></defs>`;
 const ray=(d,dash)=>`<path d="${d}" fill="none" stroke="var(--red)" stroke-width="1.8" ${dash?'stroke-dasharray="5 4"':''} marker-end="url(#lA)"/>`;
 const lbl=(x,y,t,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="12" fill="var(--ink)" class="halo">${t}</text>`;
 const part=`<rect x="130" y="170" width="140" height="26" rx="3" fill="var(--pan)" stroke="var(--ink)" stroke-width="1.4"/><path d="M190 170l6 -6l6 6" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`;
 const L=[
  ['Přímé (bodové)',`${part}<circle cx="60" cy="60" r="16" fill="var(--red)"/>${lbl(60,34,'bodový zdroj')}${ray('M70.8 71.8L158.6 168.5')}${ray('M160 170L256 64.4',1)}${lbl(262,58,'odlesk mimo kameru','start')}${lbl(200,222,'objekt (drsný povrch, vryp)')}`,
   'Jeden malý zdroj svítí šikmo. <b>Zdůrazní drsnost a reliéf povrchu</b> (stíny), ale dělá <b>silné odlesky</b> na lesklých plochách. Hodí se, když chceš vidět texturu nebo výstupky; na lesklé díly je nevhodné.'],
  ['Difúzní',`${part}<path d="M90 170A110 110 0 0 1 310 170" fill="none" stroke="var(--red)" stroke-width="6" stroke-opacity=".5"/>${ray('M110 120L170 166')}${ray('M290 120L230 166')}${ray('M140 88L185 164')}${ray('M260 88L215 164')}${lbl(330,110,'difuzor (kopule)','end')}${lbl(200,222,'objekt (lesklý, zakřivený)')}`,
   'Světlo přichází <b>ze všech směrů</b> (kopule, zatažená obloha, odraz od bílé stěny). <b>Potlačí odlesky a stíny</b>, rovnoměrně osvětlí i lesklé a zakřivené povrchy – dobré pro čtení potisku na lesklém obalu nebo kontrolu barvy. Naopak skryje jemný reliéf.'],
  ['Zadní (transmisní)',`<rect x="110" y="210" width="180" height="14" fill="var(--red)" fill-opacity=".7"/>${lbl(200,246,'plošný zdroj + matnice')}<path d="M175 200V140q0-14 10-22v-26h30v26q10 8 10 22v60z" fill="var(--ink)" fill-opacity=".85"/>${ray('M140 206L140 70')}${ray('M260 206L260 70')}${lbl(300,150,'silueta','start')}`,
   'Objekt je <b>mezi světlem a kamerou</b>. Neprůhledný objekt dá <b>ostrou černou siluetu na bílém pozadí</b> → nejjednodušší segmentace, přesné měření obrysu a rozměrů. Průhledný (sklo) ukáže vnitřní vady, nečistoty a bubliny. Nevidíš ale povrch ani barvu.'],
  ['Temné pole',`${part}<rect x="52" y="146" width="34" height="12" fill="var(--red)"/><rect x="306" y="146" width="34" height="12" fill="var(--red)"/>${lbl(69,178,'nízký úhel')}${lbl(323,178,'nízký úhel')}${ray('M86 155.8L148 169.6')}${ray('M150 170L286 139.8',1)}${lbl(214,126,'odraz mimo kameru','start')}${ray('M306 154.1L203 166.7')}${ray('M196.2 162L200 66',1)}${lbl(200,236,'do kamery jde jen světlo rozptýlené na vrypu')}`,
   'Světlo dopadá pod <b>velmi nízkým úhlem</b>, takže z hladké plochy se odráží <b>mimo kameru</b> (pozadí je tmavé). Do kamery se dostane jen světlo <b>rozptýlené na hranách, rýhách, prachu a vadách</b> – ty září na černém pozadí. Typicky gravírování, škrábance na skle nebo leštěném kovu.']];
 let cur=0;const draw=()=>{sv.innerHTML=defs+cam+L[cur][1];$('#litInfo').innerHTML=`<h4>${L[cur][0]}</h4><p>${L[cur][2]}</p>`;
  $('#litB').querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('on',i===cur);b.setAttribute('aria-pressed',i===cur)})};
 $('#litB').innerHTML=L.map((x,i)=>`<button type="button" data-i="${i}">${x[0]}</button>`).join('');
 $('#litB').addEventListener('click',e=>{const b=e.target.closest('button');if(b){cur=+b.dataset.i;draw()}});draw()}
/* ---------- Thin lens: u, v, f marked, derivation of 1/u + 1/v = 1/f from two pairs of similar triangles ---------- */
if($('#lensSv')){const sv=$('#lensSv');let step=0;
 const V=S.ui.controls($('#lensCtl'),[{id:'f',label:'Ohnisko f',min:8,max:100,step:1,value:25,unit:'mm'},{id:'u',label:'Vzdálenost objektu u',min:10,max:600,step:1,value:80,unit:'mm'}],()=>draw());
 const STEPS=['Paprsky','1. Střed čočky','2. Ohnisko F′','3. Spojení'];
 $('#lensB').innerHTML=STEPS.map((t,i)=>`<button type="button" data-i="${i}">${t}</button>`).join('');
 $('#lensB').addEventListener('click',e=>{const b=e.target.closest('button');if(b){step=+b.dataset.i;draw()}});
 /* labels grow when the drawing is narrow (phone), so they stay readable */
 let fs=13;const T=(x,y,t,c,o='')=>`<text x="${x}" y="${y}"${/text-anchor/.test(o)?'':' text-anchor="middle"'} fill="${c}" class="halo" ${o.replace('font-size="12"','font-size="'+(fs-1)+'"')}${/font-size/.test(o)?'':' font-size="'+fs+'"'}>${t}</text>`;
 /* dimension line with arrows at both ends and a label; a short one gets its label beside it */
 const dim=(x1,x2,y,lab,c)=>{const m=(x1+x2)/2,sh=Math.abs(x2-x1)<46;return `<path d="M${x1} ${y}H${x2}" stroke="${c}" stroke-width="1.6" marker-start="url(#lnD)" marker-end="url(#lnD)" style="color:${c}"/>`+
  (sh?T(Math.max(x1,x2)+6,y+4,lab,c,'text-anchor="start" font-weight="700"'):T(m,y-6,lab,c,'font-weight="700"'))};
 const q4=x=>x.toFixed(4).replace('.',',');
 const tri=(P,c)=>`<path d="M${P.map(p=>p.join(' ')).join('L')}Z" fill="${c}" fill-opacity=".28" stroke="${c}" stroke-width="2"/>`;
 function draw(){fs=Math.round(Math.max(13,Math.min(24,13*560/Math.max(200,sv.getBoundingClientRect().width||640))));const f=V.f,u=V.u,Y0=135,cu='var(--c1)',cv='var(--c4)',cf='var(--sl)',cg='var(--c3)',ray='var(--acc)';
  $('#lensB').querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('on',i===step);b.setAttribute('aria-pressed',i===step)});
  let h=`<defs><marker id="lnA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="var(--ink)"/></marker>
   <marker id="lnD" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="context-stroke"/></marker></defs>
   <path d="M6 ${Y0}H634" stroke="var(--mut)" stroke-dasharray="4 4"/>${T(8,Y0+fs+3,'osa','var(--mut)','text-anchor="start" font-size="12"')}`;
  if(u<=f*1.02){sv.innerHTML=h+T(320,70,'u ≤ f: objekt je v ohnisku nebo blíž – skutečný obraz nevznikne (lupa)','var(--ink)');$('#lensOut').textContent='Objekt je v ohnisku nebo blíž – objektiv nezaostří.';$('#lensStep').innerHTML='<p>Posuň objekt dál než f.</p>';return}
  const v=1/(1/f-1/u),Z=v/u;
  /* drawn proportions: u/f kept between 1,2 and 5, otherwise one side would shrink to a few pixels (then the picture is not to scale) */
  const k=Math.min(5,Math.max(1.2,u/f)),scaled=Math.abs(k-u/f)>1e-9,ud=k,vd=k/(k-1),Zd=vd/ud,s=560/(ud+vd),x0=(640-(ud+vd)*s)/2,ox=x0,lx=x0+ud*s,ix=lx+vd*s,fx=s;
  const h0=Math.min(78,95/Math.max(Zd,1)),hi=h0*Zd,ty=Y0-h0,iy=Y0+hi;
  /* similar triangles of the current step */
  if(step===1)h+=tri([[ox,Y0],[ox,ty],[lx,Y0]],cu)+tri([[ix,Y0],[ix,iy],[lx,Y0]],cv);
  if(step===2)h+=tri([[lx,Y0],[lx,ty],[lx+fx,Y0]],cf)+tri([[lx+fx,Y0],[ix,Y0],[ix,iy]],cg);
  /* lens */
  h+=`<path d="M${lx} 22V${Y0+110}" stroke="var(--sl)" stroke-width="3"/><path d="M${lx-8} 30L${lx} 20L${lx+8} 30M${lx-8} ${Y0+102}L${lx} ${Y0+112}L${lx+8} ${Y0+102}" fill="none" stroke="var(--sl)" stroke-width="3"/>`;
  /* rays: (1) parallel → through F′, (2) through the centre straight, (3) through F → parallel */
  const r=(d,o='')=>`<path d="${d}" fill="none" stroke="${ray}" stroke-width="1.6" ${o}/>`;
  h+=r(`M${ox} ${ty}H${lx}L${ix} ${iy}`)+r(`M${ox} ${ty}L${ix} ${iy}`)+r(`M${ox} ${ty}L${lx} ${iy}H${ix}`,'stroke-dasharray="5 3"');
  /* focal points */
  for(const [x,l] of [[lx-fx,'F'],[lx+fx,'F′']])h+=`<circle cx="${x}" cy="${Y0}" r="4" fill="${cf}"/>`+T(x,Y0+20,l,cf,'font-weight="700"');
  /* object Y and image Y′ */
  h+=`<path d="M${ox} ${Y0}V${ty+2}" stroke="var(--ink)" stroke-width="2.6" marker-end="url(#lnA)"/><path d="M${ix} ${Y0}V${iy-2}" stroke="var(--ink)" stroke-width="2.6" marker-end="url(#lnA)"/>`;
  h+=T(ox-8,(Y0+ty)/2+4,'Y','var(--ink)','text-anchor="end" font-weight="700"')+T(ox,ty-8,'objekt','var(--ink)','font-size="12"');
  h+=T(ix+8,(Y0+iy)/2+4,'Y′','var(--ink)','text-anchor="start" font-weight="700"')+T(ix+6,Math.min(Y0+hi+18,250),'obraz (převrácený)','var(--ink)','font-size="12" text-anchor="end"');
  /* extension lines and dimensions: f twice, u and v from the lens centre */
  const yf=Y0+128,yuv=Y0+156;
  for(const x of [ox,lx,ix])h+=`<path d="M${x} ${x===lx?Y0+112:x===ox?Y0+4:Math.max(Y0+4,iy+4)}V${yuv+6}" stroke="var(--mut)" stroke-width=".8" stroke-dasharray="2 3"/>`;
  h+=dim(lx-fx,lx,yf,'f',cf)+dim(lx,lx+fx,yf,'f',cf)+dim(ox,lx,yuv,`u = ${nf(u,0)} mm`,cu)+dim(lx,ix,yuv,`v = ${nf(v,1)} mm`,cv);
  if(scaled)h+=T(632,18,'zjednodušeno – není v měřítku','var(--mut)','text-anchor="end" font-size="12"');
  sv.setAttribute('viewBox','0 0 640 300');sv.innerHTML=h;
  const st=[`<p><b>Jak najít obraz:</b> stačí dva ze tří paprsků z hrotu objektu. Rovnoběžný s osou se za čočkou láme do <span class="lf">F′</span>, paprsek <b>středem čočky</b> jde rovně, paprsek přes <span class="lf">F</span> vyjde rovnoběžně (čárkovaně). Kde se protnou, je hrot obrazu.</p>
    <p><span class="lu">u</span> = vzdálenost <b>objekt – čočka</b>, <span class="lv">v</span> = vzdálenost <b>čočka – obraz</b> (tam musí být snímač), <span class="lf">f</span> = čočka – ohnisko. Všechno se měří <b>od středu čočky podél osy</b>. Y a Y′ jsou výšky objektu a obrazu.</p>
    <p>Zkus objekt přibližovat k F: obraz utíká dál a roste – proto objektiv na blízko „vysouvá“ čočky.</p>`,
   `<p>Paprsek <b>středem čočky</b> se neláme, takže vzniknou dva pravoúhlé trojúhelníky s vrcholem ve středu čočky: <span class="lu">modrý</span> s odvěsnami <span class="lu">u</span> a Y, <span class="lv">oranžový</span> s odvěsnami <span class="lv">v</span> a Y′. Mají stejné úhly (vrcholové), jsou tedy podobné:</p>
    \\[\\frac{Y'}{Y}=\\frac{v}{u}\\]<p>To je zároveň <b>zvětšení</b> Z = ${nf(Z,3)}.</p>`,
   `<p>Paprsek rovnoběžný s osou dopadne na čočku ve výšce Y a projde <span class="lf">F′</span>. <span class="lf">Fialový</span> trojúhelník před ohniskem má odvěsny Y a <span class="lf">f</span>, <span class="lg">zelený</span> za ohniskem Y′ a <span class="lg">v − f</span>. Úhel u F′ mají společný (vrcholový), takže zase:</p>
    \\[\\frac{Y'}{Y}=\\frac{v-f}{f}\\]`,
   `<p>Levé strany obou rovnic jsou stejné, tak se musí rovnat i pravé:</p>
    \\[\\frac{v}{u}=\\frac{v-f}{f}\\qquad\\big|\\cdot uf\\]\\[vf=uv-uf\\qquad\\big|:uvf\\]\\[\\frac1u=\\frac1f-\\frac1v\\]
    \\[\\boxed{\\frac1u+\\frac1v=\\frac1f}\\]
    <p>Kontrola s hodnotami z obrázku: 1/${nf(u,0)} + 1/${nf(v,1)} = ${q4(1/u)} + ${q4(1/v)} = ${q4(1/u+1/v)} = 1/${nf(f,0)} ✓ (vše v mm⁻¹)</p>`][step];
  $('#lensStep').innerHTML=st;S.typeset&&S.typeset($('#lensStep'));
  $('#lensOut').innerHTML=`v = ${nv(v,1,{w:7})} mm · zvětšení Z = v/u = ${nv(Z,3,{w:6})} · obraz převrácený, ${Z<1?'zmenšený':'zvětšený'}`}
 draw();if(window.ResizeObserver){let w0=0;new ResizeObserver(()=>{const w=sv.getBoundingClientRect().width;if(w&&Math.abs(w-w0)>20){w0=w;draw()}}).observe(sv)}}
/* ---------- Autofocus sweep ---------- */
if($('#afPlot')){
 const N=280,base=[];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(let i=0;i<N;i++){const bars=[[20,26],[40,44],[60,62],[80,81],[100,112],[130,134],[150,152],[170,171],[190,191],[206,210]];let v=.15;for(const[a,b]of bars)if(i>=a&&i<b)v=.9;if(i>=220)v=.15+.7*(i-220)/60;base.push(v+.02*(rnd()-.5))}
 const blur=(sg)=>{const R=Math.ceil(3*sg),k=[];let sk=0;for(let j=-R;j<=R;j++){const w=Math.exp(-.5*(j/sg)**2);k.push(w);sk+=w}
  return base.map((_,i)=>{let s=0;for(let j=-R;j<=R;j++)s+=k[j+R]*base[Math.min(N-1,Math.max(0,i+j))];return s/sk})};
 const CR={grad:y=>{let s=0;for(let i=1;i<y.length;i++)s+=(y[i]-y[i-1])**2;return s},lap:y=>{let s=0;for(let i=1;i<y.length-1;i++)s+=Math.abs(y[i-1]-2*y[i]+y[i+1]);return s},
  vari:y=>{const m=y.reduce((a,b)=>a+b)/y.length;return y.reduce((a,b)=>a+(b-m)**2,0)}};
 const V=S.ui.controls($('#afCtl'),[{id:'d',label:'Vzdálenost obrazce',min:0,max:1,step:.01,value:.35,digits:2},{id:'p',label:'Aktuální ostření (lfp)',min:0,max:400,step:5,value:100,digits:3},
  {id:'n',label:'Počet kroků projetí',min:3,max:41,step:1,value:9,digits:3},{id:'c',label:'Kritérium',value:'grad',options:[['grad','energie gradientu'],['lap','součet |Laplaciánu|'],['vari','rozptyl jasu']]}],()=>draw());
 const P=S.plot($('#afPlot'),{h:220,x:{label:'poloha ostření [lfp]',min:0,max:400},y:{label:'kritérium [–]',min:0,max:1.05},series:[]});
 const cv=$('#afCv'),g=cv.getContext('2d');
 function draw(){const p0=40+320*V.d,sg=p=>.5+Math.abs(p-p0)*.025,c=CR[V.c];
  const xs=S.linspace(0,400,81),ys=xs.map(p=>c(blur(sg(p)))),m=Math.max(...ys),yn=ys.map(y=>y/m);
  const st=S.linspace(0,400,V.n),sy=st.map(p=>c(blur(sg(p)))/m);let bi=0;sy.forEach((y,i)=>{if(y>sy[bi])bi=i});
  P.update({h:220,x:{label:'poloha ostření [lfp]',min:0,max:400},y:{label:'kritérium [–]',min:0,max:1.05},
   series:[{data:xs.map((x,i)=>[x,yn[i]]),c:3,thin:true}],marks:[...st.map((x,i)=>({x,y:sy[i],shape:'dot',c:2})),{x:st[bi],y:sy[bi],shape:'o',c:1}],lines:[{x:V.p,c:4,label:'teď'},{x:p0,c:6}]});
  const y=blur(sg(V.p)),w=cv.width/N;for(let i=0;i<N;i++){const l=Math.round(255*Math.max(0,Math.min(1,y[i])));g.fillStyle=`rgb(${l},${l},${l})`;g.fillRect(i*w,0,w+1,cv.height)}
  $('#afOut').innerHTML=`projetí ${nv(V.n,0,{w:2})} kroky vybere lfp ${nv(st[bi],0)}, skutečné maximum ${nv(p0,0)} (chyba ${nv(Math.abs(st[bi]-p0),0)}) · aktuální kritérium ${nv(c(blur(sg(V.p)))/m,2)}`}
 draw()}
/* ---------- Rolling shutter (vector, animated) ----------
   The dashed outline is the real bar, moving left ↔ right. Blue = what the camera has captured: with rolling shutter the rows are
   read one after another (the readout line moves down) and each row shows the bar where it was at that moment; with global shutter
   all rows are taken at the start of the frame. One camera frame takes FT seconds of animation. */
if($('#rsSv')){const sv=$('#rsSv'),W=560,H=200,ROWS=10,BW=14,X0=20,L=W-2*X0-BW,FT=1.6,BLUE='#3a66d9';
 const V=S.ui.controls($('#rsCtl'),[{id:'m',label:'Závěrka',value:'roll',options:[['roll','rolling (řádek po řádku)'],['glob','global (všechny naráz)']]},{id:'v',label:'Rychlost tyče',min:0,max:300,step:5,value:120,unit:'px/snímek'},{id:'e',label:'Expozice',min:0,max:.3,step:.01,value:.03,unit:'snímku',digits:2}],()=>{cap=[];if(paused)hist=[[tau,dist]];/* paused: the whole shown frame is taken with the new speed */draw()});
 /* the travelled distance d is integrated step by step (changing the speed does not make the bar jump);
    the history of (tau, d) lets the rows look back at where the bar was during their exposure */
 const fold=d=>{const s=(d%(2*L)+2*L)%(2*L);return X0+(s<L?s:2*L-s)};
 let paused=true,tau=0,dist=L*.3,hist=[[0,L*.3]],cap=[],last=null,raf=0,vis=false;
 const distAt=t=>{if(t>=tau)return dist+(t-tau)*V.v;for(let i=hist.length-1;i>0;i--){const[t0,d0]=hist[i-1],[t1,d1]=hist[i];if(t>=t0)return d0+(d1-d0)*(t-t0)/Math.max(1e-9,t1-t0)}return hist[0][1]-(hist[0][0]-t)*V.v};
 const pos=t=>fold(distAt(t));
 /* a row exposed during [t0, t1]: the bar sweeps over it */
 const seg=(t0,t1)=>{let lo=1e9,hi=-1e9;for(let k=0;k<=6;k++){const x=pos(t0+(t1-t0)*k/6);lo=Math.min(lo,x);hi=Math.max(hi,x)}return [lo,hi+BW]};
 const step=dt=>{tau+=dt;dist+=V.v*dt;hist.push([tau,dist]);while(hist.length>2&&hist[1][0]<tau-2.5)hist.shift()};
 function draw(){const k=Math.floor(tau),p=tau-k,roll=V.m==='roll';
  /* rows already read in this frame get the new picture; the others still show the previous frame */
  /* rolling: row i is read at k + i/ROWS after exposure e; global: all rows exposed together in [k, k + e] */
  /* a row that is being exposed right now shows what it has collected so far (the bar is always at its leading edge) */
  for(let i=0;i<ROWS;i++){const te=roll?k+i/ROWS:k+V.e,tb=te-V.e;if(te<=tau+1e-6)cap[i]=seg(tb,te);else if(tb<=tau)cap[i]=seg(tb,tau);else if(!cap[i]){const pe=te-1;cap[i]=seg(pe-V.e,pe)}}
  let h=`<rect x="0" y="0" width="${W}" height="${H}" fill="var(--pan)"/>`;
  for(let i=1;i<ROWS;i++)h+=`<path d="M0 ${i*H/ROWS}H${W}" stroke="var(--line)" stroke-width="1"/>`;
  for(let i=0;i<ROWS;i++){const[a,b]=cap[i];h+=`<rect x="${a.toFixed(1)}" y="${(i*H/ROWS).toFixed(1)}" width="${(b-a).toFixed(1)}" height="${(H/ROWS+.6).toFixed(1)}" fill="${BLUE}" fill-opacity=".85"/>`}
  const x=pos(tau);h+=`<rect x="${x.toFixed(1)}" y="1" width="${BW}" height="${H-2}" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  /* exposure shown the same way in both modes: a red veil over the rows that are collecting light right now.
     Rolling: row i is exposed during [k + i/ROWS − e, k + i/ROWS], so the veil jumps from row to row (with a short exposure some
     moments have no row exposed at all; a longer one exposes several neighbouring rows at once). Global: all rows during [k, k + e]. */
  /* quick transitions: a row's veil fades in ~30 ms before its exposure and fades out ~80 ms after it (FI, FO in frames) */
  const FI=.02,FO=.05,ex=[];for(let i=0;i<ROWS;i++){let a=0;for(const kk of [k-1,k,k+1]){const te=roll?kk+i/ROWS:kk+V.e,tb=te-V.e;
    a=Math.max(a,tau>=tb-1e-6&&tau<=te+1e-6?1:paused?0:tau<tb?Math.max(0,1-(tb-tau)/FI):Math.max(0,1-(tau-te)/FO))}/* paused: no fading, only the true state */if(a>0)ex.push([i,a])}
  for(const[i,a]of ex)h+=`<rect x="0" y="${(i*H/ROWS).toFixed(1)}" width="${W}" height="${(H/ROWS).toFixed(1)}" fill="var(--no)" fill-opacity="${(.22*a).toFixed(3)}"/>`;
  ex.sort((p,q)=>q[1]-p[1]);
  if(ex.length)h+=`<text x="${W-8}" y="${(ex[0][0]*H/ROWS+H/ROWS/2+4).toFixed(1)}" opacity="${ex[0][1].toFixed(2)}" text-anchor="end" font-size="12" fill="var(--no)" class="halo">expozice</text>`;
  sv.innerHTML=h;const lg=$('.rsLeg .r');if(lg)lg.nextSibling.textContent=roll?'expozice řádků (postupně, shora dolů)':'expozice celého snímku naráz';
  $('#rsOut').textContent=roll?'Řádky se čtou postupně → každý zachytí tyč jinde, snímek je šikmý.':'Všechny řádky naráz → tyč je rovná, rozmazaná jen během expozice.'}
 /* starts paused; runs only while visible and not paused */
 const run=()=>vis&&!paused;
 const loop=t=>{if(!run()){raf=0;return}/* a frame already queued before pausing must not move time on */if(last!==null)step(Math.min(.1,(t-last)/1000)/FT);last=t;draw();raf=requestAnimationFrame(loop)};
 const kick=()=>{if(run()&&!raf){last=null;raf=requestAnimationFrame(loop)}};
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;kick()}).observe(sv);
 const pb=$('#rsPlay'),paint=()=>pb.textContent=paused?'▶ Spustit':'❚❚ Pozastavit';paint();
 pb.addEventListener('click',()=>{paused=!paused;paint();kick()});
 /* „Krok“ jumps to the next exposure event: rolling = the next row finishes its exposure and is read out; global = the exposure of the next frame ends */
 $('#rsStep').addEventListener('click',()=>{if(!paused){paused=true;paint()}const roll=V.m==='roll',k=Math.floor(tau);let nx=1e9;
  for(const kk of [k,k+1,k+2])if(roll){for(let i=0;i<ROWS;i++){const te=kk+i/ROWS;if(te>tau+1e-6)nx=Math.min(nx,te)}}else{const te=kk+V.e;if(te>tau+1e-6)nx=Math.min(nx,te)}
  step(nx-tau);draw()});
 step(.999);draw()}/* the first picture is a finished frame */
/* ---------- Bayer ---------- */
if($('#bayerSv')){const sv=$('#bayerSv'),n=6,c=30,o=12;let sel=[2,2];
 const col=(r,k)=>r%2===0?(k%2===0?'R':'G'):(k%2===0?'G':'B'),FC={R:'#d9443a',G:'#3a9b4a',B:'#3a66d9'};
 function draw(){let h='';const[sr,sk]=sel,me=col(sr,sk);const need={};
  const add=(r,k)=>{if(r>=0&&k>=0&&r<n&&k<n)need[r+','+k]=1};
  for(const[dr,dk]of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]])add(sr+dr,sk+dk);
  for(let r=0;r<n;r++)for(let k=0;k<n;k++){const t=col(r,k),s=r===sr&&k===sk,u=need[r+','+k];
   h+=`<g data-r="${r}" data-k="${k}" style="cursor:pointer"><rect x="${o+k*c}" y="${o+r*c}" width="${c-2}" height="${c-2}" rx="3" fill="${FC[t]}" fill-opacity="${s?1:u?.75:.3}" stroke="${s?'var(--ink)':'none'}" stroke-width="2.5"/><text x="${o+k*c+14}" y="${o+r*c+19}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${t}</text></g>`}
  const miss=['R','G','B'].filter(x=>x!==me),txt=me==='G'?['zelený pixel:','R a B z 2 sousedů','(vodorovně/svisle)']:[`${me==='R'?'červený':'modrý'} pixel:`,'G z 4 sousedů (kříž)',`${miss.find(x=>x!=='G')} z 4 diagonálních`];
  txt.forEach((t,i)=>h+=`<text x="204" y="${80+i*20}" font-size="12" fill="var(--ink)">${t}</text>`);
  h+=`<text x="204" y="160" font-size="12" fill="var(--mut)">G: 50 % pixelů</text><text x="204" y="180" font-size="12" fill="var(--mut)">R, B: po 25 %</text>`;
  sv.innerHTML=h}
 sv.addEventListener('click',e=>{const q=e.target.closest('g[data-r]');if(q){sel=[+q.dataset.r,+q.dataset.k];draw()}});draw()}
/* ---------- Image toolkit (shared by several widgets) ---------- */
const IMG={
 make(W,H,f){const a=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)a[y*W+x]=f(x,y);return {W,H,a}},
 conv(im,k,n){const{W,H,a}=im,r=(n-1)/2,o=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const xx=Math.min(W-1,Math.max(0,x+i)),yy=Math.min(H-1,Math.max(0,y+j));s+=k[(j+r)*n+i+r]*a[yy*W+xx]}o[y*W+x]=s}return {W,H,a:o}},
 rank(im,n,f){const{W,H,a}=im,r=(n-1)/2,o=new Float32Array(W*H),b=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){b.length=0;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const xx=Math.min(W-1,Math.max(0,x+i)),yy=Math.min(H-1,Math.max(0,y+j));b.push(a[yy*W+xx])}o[y*W+x]=f(b)}return {W,H,a:o}},
 map(im,f){return {W:im.W,H:im.H,a:im.a.map(f)}},
 draw(cv,im,scale=1){const c=document.createElement('canvas');c.width=im.W;c.height=im.H;const x=c.getContext('2d'),d=x.createImageData(im.W,im.H);
  for(let i=0;i<im.a.length;i++){const v=Math.round(255*Math.max(0,Math.min(1,im.a[i]*scale)));d.data[4*i]=d.data[4*i+1]=d.data[4*i+2]=v;d.data[4*i+3]=255}
  x.putImageData(d,0,0);const g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(c,0,0,cv.width,cv.height)}};
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const gn=r=>()=>{let u=0,v=0;while(!u)u=r();v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
/* Zhang–Suen thinning of a binary image (skeleton) */
const thinZS=im=>{const{W,H}=im,a=Float32Array.from(im.a);let ch=true;const P=(x,y)=>x<0||y<0||x>=W||y>=H?0:a[y*W+x];
 while(ch){ch=false;for(const st of [0,1]){const del=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!a[y*W+x])continue;
   const n=[P(x,y-1),P(x+1,y-1),P(x+1,y),P(x+1,y+1),P(x,y+1),P(x-1,y+1),P(x-1,y),P(x-1,y-1)],B=n.reduce((s,v)=>s+v,0);let A=0;for(let i=0;i<8;i++)if(!n[i]&&n[(i+1)%8])A++;
   if(B<2||B>6||A!==1)continue;if(st===0?(n[0]*n[2]*n[4]||n[2]*n[4]*n[6]):(n[0]*n[2]*n[6]||n[0]*n[4]*n[6]))continue;del.push(y*W+x)}
  for(const i of del)a[i]=0;if(del.length)ch=true}}return {W,H,a}};
/* ---------- Filter demo ---------- */
if($('#fiIn')){
 const W=128,H=96;const scene=IMG.make(W,H,(x,y)=>{let v=.25+.1*x/W;if(x>12&&x<50&&y>14&&y<54)v=.8;if((x-90)**2+(y-34)**2<20**2)v=.75;if(Math.abs(y-72-.25*(x-64))<1&&x>14&&x<110)v=.95;if(x>16&&x<40&&y>66&&y<84&&((x>>2)+(y>>2))%2)v=.05;return v});
 const K={avg:[[1,1,1,1,1,1,1,1,1].map(v=>v/9),3],gauss:[[1,4,6,4,1,4,16,24,16,4,6,24,36,24,6,4,16,24,16,4,1,4,6,4,1].map(v=>v/256),5],
  sx:[[-1,0,1,-2,0,2,-1,0,1],3],sy:[[-1,-2,-1,0,0,0,1,2,1],3],lap:[[0,1,0,1,-4,1,0,1,0],3]};
 const INFO={none:'Bez filtru.',avg:'Průměr 3×3 – šum zeslábne, ale hrany a tenká čára se rozmažou; pepř a sůl jen rozmaže do šedých skvrn.',gauss:'Gauss 5×5 – hladší než průměr, hrany taky rozmaže.',
  med:'Medián 3×3 – pepř a sůl zmizí skoro úplně a hrany zůstanou ostré. Tenká čára a rohy šachovnice trpí.',sobel:'Velikost gradientu (Sobel) – hrany svítí; se šumem svítí i šum. Zkus nejdřív vyhladit (volba „Gauss + Sobel“).',
  gsobel:'Gauss + Sobel – vyhlazení před derivací potlačí šum (myšlenka LoG a Cannyho detektoru).',lap:'|Laplacián| – jedna maska pro všechny směry, ale extrémně citlivý na šum.',sharp:'Ostření f = g − C·Laplacián – strmější hrany, zesílený šum.',
  ero:'Eroze 3×3 (po prahování prahem 0,5) – objekty se zmenší, tenká čára a malé body zmizí.',dil:'Dilatace 3×3 – objekty narostou, díry zarostou, bílý šum naroste.',open:'Otevření = eroze + dilatace: zmizí malé světlé body, velké tvary zůstanou.',close:'Uzavření = dilatace + eroze: zaplní malé tmavé díry v objektech.',
  thin:'Kostra (ztenčování Zhang–Suen po prahování 0,5): kompaktní čtverec a kruh se stáhnou skoro do bodu, protáhlá čára zůstane čárou šířky 1 px; topologie (počet objektů a děr) se zachová. Se šumem vzniknou výběžky.',
  harris:'Harrisova odezva R = det M − 0,05·(tr M)² (zobrazena jen kladná část): svítí rohy čtverce a šachovnice, rovné hrany a plochy ne.'};
 const V=S.ui.controls($('#fiCtl'),[{id:'n',label:'Šum',value:'sp',options:[['none','žádný'],['gauss','Gaussův'],['sp','pepř a sůl']]},{id:'a',label:'Síla šumu',min:0,max:.3,step:.01,value:.06,digits:2},
  {id:'t',label:'Práh T (jen morfologie a kostra)',min:.1,max:.9,step:.05,value:.5,digits:2},
  {id:'f',label:'Filtr',value:'med',options:[['none','žádný'],['avg','průměr 3×3'],['gauss','Gauss 5×5'],['med','medián 3×3'],['sobel','Sobel (|gradient|)'],['gsobel','Gauss + Sobel'],['lap','|Laplacián|'],['sharp','ostření'],['ero','eroze'],['dil','dilatace'],['open','otevření'],['close','uzavření'],['thin','kostra (ztenčování)'],['harris','Harris (odezva R)']]}],(v,id)=>{if(id==='f'&&(v.f==='thin'||v.f==='harris')&&v.n!=='none'){v.n='none';$('#fiCtl').querySelectorAll('select')[0].value='none'}draw()});
 function draw(){const r=rng(11),g=gn(r);let im=IMG.map(scene,v=>V.n==='gauss'?v+V.a*g():V.n==='sp'?(r()<V.a?(r()<.5?0:1):v):v);
  const BIN=['ero','dil','open','close','thin'].includes(V.f),bin=i=>IMG.map(i,v=>v>V.t?1:0),mn=b=>Math.min(...b),mx=b=>Math.max(...b),grad=i=>{const a=IMG.conv(i,...K.sx),b=IMG.conv(i,...K.sy);return {W,H,a:a.a.map((v,k)=>Math.hypot(v,b.a[k])/3)}};
  let o=im,sc=1;switch(V.f){case'avg':o=IMG.conv(im,...K.avg);break;case'gauss':o=IMG.conv(im,...K.gauss);break;case'med':o=IMG.rank(im,3,b=>b.sort((p,q)=>p-q)[4]);break;
   case'sobel':o=grad(im);sc=1.5;break;case'gsobel':o=grad(IMG.conv(im,...K.gauss));sc=2;break;case'lap':o=IMG.map(IMG.conv(im,...K.lap),Math.abs);sc=1.2;break;
   case'sharp':{const l=IMG.conv(im,...K.lap);o={W,H,a:im.a.map((v,k)=>v-.8*l.a[k])};break}
   case'thin':o=thinZS(bin(im));break;
   case'harris':{const a=IMG.conv(im,...K.sx),b=IMG.conv(im,...K.sy),xx=IMG.conv({W,H,a:a.a.map(v=>v*v)},...K.gauss),yy=IMG.conv({W,H,a:b.a.map(v=>v*v)},...K.gauss),xy=IMG.conv({W,H,a:a.a.map((v,k)=>v*b.a[k])},...K.gauss);
    const R=xx.a.map((v,k)=>v*yy.a[k]-xy.a[k]**2-.05*(v+yy.a[k])**2);let m=1e-9;for(const v of R)if(v>m)m=v;o={W,H,a:R.map(v=>Math.max(0,v)/m)};sc=1.6;break}
   case'ero':o=IMG.rank(bin(im),3,mn);break;case'dil':o=IMG.rank(bin(im),3,mx);break;case'open':o=IMG.rank(IMG.rank(bin(im),3,mn),3,mx);break;case'close':o=IMG.rank(IMG.rank(bin(im),3,mx),3,mn);break}
  IMG.draw($('#fiIn'),im);IMG.draw($('#fiOut'),o,sc);$('#fiInfo').innerHTML=INFO[V.f].replace('0,5',nv(V.t,2));
  /* binary operations: show the thresholded image the operation really works on */
  $('#fiBinF').hidden=!BIN;if(BIN){IMG.draw($('#fiBin'),bin(im));$('#fiBinC').textContent=`Po prahování: bílá, kde jas > T = ${nf(V.t,2)}`}
  $('#fiInC').textContent=V.n==='none'?'Vstup':'Vstup (se šumem)';$('#fiOutC').textContent=BIN?'Výsledek (z binárního obrazu)':'Výsledek'}
 draw()}
/* ---------- Threshold / Otsu ---------- */
if($('#thIn')){const W=128,H=96;
 /* left: the method and its own settings, right: properties of the image (above the input / output pictures) */
 const VL=S.ui.controls($('#thCtlL'),[{id:'m',label:'Metoda',value:'otsu',options:[['man','ruční práh'],['otsu','Otsu'],['pct','procentní'],['ad','adaptivní (lokální průměr)']]},{id:'t',label:'Práh T',min:0,max:255,step:1,value:120,digits:3,when:v=>v.m==='man'},
  {id:'p',label:'Plocha objektu',min:5,max:60,step:1,value:25,unit:'%',digits:3,when:v=>v.m==='pct'}],()=>draw());
 const VR=S.ui.controls($('#thCtlR'),[{id:'n',label:'Šum σ',min:0,max:.15,step:.01,value:.05,digits:2},{id:'g',label:'Nerovnoměrné osvětlení',type:'check',value:false}],()=>draw());
 const V=new Proxy({},{get:(_,k)=>k in VL?VL[k]:VR[k]});
 const P=S.plot($('#thPlot'),{h:200,x:{label:'jas [0–255]',min:0,max:255},y:{label:'četnost [–]',min:0},series:[]});
 function draw(){const r=rng(5),g=gn(r);
  let nObj=0;const im=IMG.make(W,H,(x,y)=>{let o=((x-36)**2+(y-40)**2<17**2)||(x>70&&x<112&&y>22&&y<48)||(x>62&&x<104&&y>60&&y<84&&(x-62)<(y-60)*1.7);if(o)nObj++;let v=o?.62:.32;
   if(V.g)v*=.45+1.1*x/W;return Math.max(0,Math.min(1,v+V.n*g()))});
  const L=im.a.map(v=>Math.round(v*255)),h=new Array(256).fill(0);L.forEach(v=>h[v]++);const N=L.length;
  const sb=[];let best=0,bT=0;for(let T=1;T<256;T++){let n0=0,s0=0;for(let i=0;i<T;i++){n0+=h[i];s0+=i*h[i]}const n1=N-n0;let s1=0;for(let i=T;i<256;i++)s1+=i*h[i];
   const v=n0&&n1?(n0/N)*(n1/N)*(s0/n0-s1/n1)**2:0;sb.push([T,v]);if(v>best){best=v;bT=T}}
  let T=V.t,out,lbl;
  if(V.m==='otsu'){T=bT;lbl=`Otsu: T = ${nv(bT,0,{w:3})}`}else if(V.m==='pct'){let c=0,k=255;for(;k>0;k--){c+=h[k];if(c>=N*V.p/100)break}T=k;lbl=`procentní (${nv(V.p,0,{w:2})} % nejjasnějších): T = ${nv(k,0,{w:3})}`}else lbl=`ruční: T = ${nv(T,0,{w:3})}`;
  if(V.m==='ad'){const R=7,m=IMG.conv(im,new Array((2*R+1)**2).fill(1/(2*R+1)**2),2*R+1);out=IMG.map(im,(v,i)=>v>m.a[i]+.04?1:0);lbl='adaptivní: pixel > průměr okna 15×15 + 10';T=null}
  else out=IMG.map(im,v=>Math.round(v*255)>T?1:0);
  IMG.draw($('#thIn'),im);IMG.draw($('#thOut'),out);
  const hm=Math.max(...h),bm=Math.max(...sb.map(p=>p[1]));
  P.update({h:200,x:{label:'jas [0–255]',min:0,max:255},y:{label:'četnost [–]',min:0,max:hm*1.08},legend:true,series:[{data:h.map((v,i)=>[i,v]),c:1,step:true,area:true,label:'histogram (počet pixelů s daným jasem)'},{data:sb.map(([t,v])=>[t,v/bm*hm]),c:6,thin:true,label:'rozptyl mezi třídami pro každý práh T (Otsu, v měřítku) – jeho maximum je Otsuův práh'}],marks:[{x:bT,y:hm,c:6,shape:'dot',size:5}],lines:T==null?[]:[{x:T,c:2,label:'T'}]});
  const obj=out.a.reduce((a,b)=>a+b,0)/N;$('#thOut2').innerHTML=`${lbl} · objekt ${nv(100*obj,0,{w:2})} % plochy (skutečně ${nv(100*nObj/N,0,{w:2})} %)`}
 draw()}
/* ---------- Scale ---------- */
{const f=()=>{const lp=num('mLp'),px=num('mPx'),n=num('mN');if(!(lp>0&&px>0))return;const s=1000/(lp*px);
  $('#mOut').innerHTML=`měřítko ${nv(s,3)} µm/px (${nv(1/s*1000,1)} px/mm) · objekt ${nv(n*s/1000,3)} mm`};['mLp','mPx','mN'].forEach(i=>on(i,f));f()}
/* ---------- Radial distortion grid ---------- */
if($('#dsSv')){const sv=$('#dsSv');
 const V=S.ui.controls($('#dsCtl'),[{id:'k1',label:'k₁',min:-.35,max:.35,step:.01,value:-.2,digits:2},{id:'k2',label:'k₂',min:-.2,max:.2,step:.01,value:0,digits:2},{id:'o',label:'Ukázat nezkreslenou mřížku',type:'check',value:true}],()=>draw());
 function draw(){const d=(x,y)=>{const r2=x*x+y*y,f=1+V.k1*r2+V.k2*r2*r2;return [x*f,y*f]};
  let m=1;for(const[x,y]of [[1,.75],[1,0],[0,.75]]){const p=d(x,y);m=Math.max(m,Math.abs(p[0]),Math.abs(p[1])/.75)}
  const S0=125/m,P=([x,y])=>`${(150+x*S0).toFixed(1)} ${(110-y*S0).toFixed(1)}`;let h='';
  const line=(pts,st)=>`<path d="M${pts.map(P).join('L')}" fill="none" ${st}/>`;
  for(let i=-4;i<=4;i++){const xs=[],ys=[],xu=[],yu=[];for(let j=0;j<=40;j++){const t=-1+j/20;xs.push(d(i/4,t*.75));ys.push(d(t,i/4*.75));xu.push([i/4,t*.75]);yu.push([t,i/4*.75])}
   if(V.o)h+=line(xu,'stroke="var(--mut)" stroke-width=".8" stroke-dasharray="3 3"')+line(yu,'stroke="var(--mut)" stroke-width=".8" stroke-dasharray="3 3"');
   h+=line(xs,'stroke="var(--red)" stroke-width="1.4"')+line(ys,'stroke="var(--red)" stroke-width="1.4"')}
  h+=`<text x="150" y="214" text-anchor="middle" font-size="12" fill="var(--ink)" class="halo">${V.k1<-.005?'soudkovité (k₁ < 0)':V.k1>.005?'poduškovité (k₁ > 0)':'bez radiálního zkreslení'}</text>`;sv.innerHTML=h}
 draw()}
/* ---------- Subpixel edge ---------- */
if($('#spxPlot')){const erf=x=>{const t=1/(1+.3275911*Math.abs(x)),y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return x>=0?y:-y};
 const V=S.ui.controls($('#spxCtl'),[{id:'e',label:'Skutečná hrana',min:9,max:11,step:.01,value:10.37,unit:'px',digits:4},{id:'b',label:'Rozmazání σ',min:.3,max:2.5,step:.1,value:1,unit:'px',digits:2},{id:'n',label:'Šum',min:0,max:.08,step:.005,value:.01,digits:2}],()=>draw());
 const P=S.plot($('#spxPlot'),{h:220,x:{label:'pixel [px]',min:4,max:16},y:{label:'jas [–]',min:-.1,max:1.1},series:[]});
 function draw(){const r=rng(3),g=gn(r),xs=[...Array(21).keys()];const I=xs.map(i=>.1+.8*(.5+.5*erf((i+.5-V.e)/(V.b*Math.SQRT2)))+V.n*g());
  /* pixel i covers [i, i+1], value sampled at centre i+0.5 */
  const D=xs.slice(1).map(i=>I[i]-I[i-1]);let k=0;D.forEach((v,i)=>{if(v>D[k])k=i});const p0=k+1;
  const a=D[k-1]??D[k],b=D[k],c=D[k+1]??D[k],den=a-2*b+c,par=p0+(den?.5*(a-c)/den:0);
  let c50=null;for(let i=1;i<21;i++)if(I[i-1]<.5&&I[i]>=.5){c50=i-.5+(.5-I[i-1])/(I[i]-I[i-1]);break}
  P.update({h:220,x:{label:'pixel [px]',min:4,max:16},y:{label:'jas [–]',min:-.1,max:1.1},series:[{data:xs.map(i=>[i+.5,I[i]]),c:1,step:false},{data:D.map((v,i)=>[i+1,v]),c:3,dash:'dot',label:'derivace'}],
   marks:xs.map(i=>({x:i+.5,y:I[i],shape:'dot',c:1})),lines:[{x:V.e,c:2,label:'skutečná'},{x:par,c:4}]});
  $('#spxOut').innerHTML=`celý pixel: ${nv(p0,0,{w:5})} (chyba ${nv(Math.abs(p0-V.e),2,{w:4})} px) · parabola: ${nv(par,2,{w:5})} (chyba ${nv(Math.abs(par-V.e),2,{w:4})}) · 50 % jasu: ${c50==null?S.nvNone(5)+' (chyba '+S.nvNone(4)+')':nv(c50,2,{w:5})+' (chyba '+nv(Math.abs(c50-V.e),2,{w:4})+')'}`}
 draw()}
/* ---------- Two-pass labelling ---------- */
if($('#lbSv')){const sv=$('#lbSv'),C=12,R=8,c=26,ox=8,oy=8;
 const P=['............','.##....###..','.##...#..#..','..#..##..#..','.....#...#..','.##.....##..','.#..#.......','.....##.....'];
 let B=P.map(r=>[...r].map(ch=>ch==='#'?1:0));
 const V=S.ui.controls($('#lbCtl'),[{id:'n',label:'Okolí',value:8,options:[[4,'4-okolí'],[8,'8-okolí']]},{id:'p',label:'Zobrazit',value:2,options:[[1,'po 1. průchodu'],[2,'po 2. průchodu']]}],()=>draw());
 const PAL=['#d9443a','#3a66d9','#3a9b4a','#c98a1a','#8a4ad9','#1a9bab','#d94a9b','#6b7a2a','#7a4a2a','#2a5a7a'];
 function label(){const L=B.map(r=>r.map(()=>0)),eq={};let n=0;const find=a=>{while(eq[a]&&eq[a]!==a)a=eq[a];return a};
  for(let y=0;y<R;y++)for(let x=0;x<C;x++){if(!B[y][x])continue;const nb=[];const ad=(yy,xx)=>{if(yy>=0&&xx>=0&&xx<C&&L[yy][xx])nb.push(L[yy][xx])};
   ad(y,x-1);ad(y-1,x);if(+V.n===8){ad(y-1,x-1);ad(y-1,x+1)}
   if(!nb.length){L[y][x]=++n;eq[n]=n}else{const m=Math.min(...nb);L[y][x]=m;for(const k of nb){const a=find(k),b=find(m);if(a!==b)eq[Math.max(a,b)]=Math.min(a,b)}}}
  const first=L.map(r=>r.slice()),col={};let k=0;for(let i=1;i<=n;i++){const r=find(i);if(!(r in col))col[r]=++k}
  const second=L.map(r=>r.map(v=>v?col[find(v)]:0));const coll=[];for(let i=1;i<=n;i++)if(find(i)!==i)coll.push(`${i}→${find(i)}`);return {first,second,n,k,coll}}
 function draw(){const r=label(),M=+V.p===1?r.first:r.second;let h='';
  for(let y=0;y<R;y++)for(let x=0;x<C;x++){const v=M[y][x];h+=`<g data-x="${x}" data-y="${y}" style="cursor:pointer"><rect x="${ox+x*c}" y="${oy+y*c}" width="${c-2}" height="${c-2}" rx="3" fill="${v?PAL[(v-1)%PAL.length]:'var(--pan)'}" stroke="var(--line)"/>${v?`<text x="${ox+x*c+12}" y="${oy+y*c+17}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${v}</text>`:''}</g>`}
  sv.innerHTML=h;$('#lbOut').innerHTML=+V.p===1?`1. průchod: ${nv(r.n,0,{w:2})} barev · kolize: ${r.coll.length?r.coll.join(', '):'žádné'}`:`2. průchod: ${nv(r.k,0,{w:2})} objektů (${V.n}-okolí)`}
 sv.addEventListener('click',e=>{const q=e.target.closest('g[data-x]');if(q){B[+q.dataset.y][+q.dataset.x]^=1;draw()}});draw()}
/* ---------- Hough accumulator (image space as vector, accumulator as heat map) ---------- */
if($('#hgIm')){const si=$('#hgIm'),ca=$('#hgAcc'),ga=ca.getContext('2d'),W=120,H=90,K=4,RM=Math.ceil(Math.hypot(W,H));let pts=[];
 const preset=k=>{const r=rng(9);pts=[];const line=(x0,y0,x1,y1,n,gap)=>{for(let i=0;i<=n;i++){if(gap&&i%4>1)continue;const t=i/n;pts.push([x0+(x1-x0)*t+(r()-.5)*1.2,y0+(y1-y0)*t+(r()-.5)*1.2])}};
  if(k==='one'){line(10,75,105,20,24);for(let i=0;i<12;i++)pts.push([r()*W,r()*H])}
  if(k==='two'){line(10,70,110,62,22);line(30,8,70,85,22);for(let i=0;i<8;i++)pts.push([r()*W,r()*H])}
  if(k==='gap'){line(8,20,112,48,40,true);for(let i=0;i<20;i++)pts.push([r()*W,r()*H])}
  if(k==='grid'){for(const x of [20,45,70,95])line(x,8,x,82,18)}};
 const V=S.ui.controls($('#hgCtl'),[{id:'p',label:'Předvolba',value:'one',options:[['one','přímka + šum'],['two','dvě přímky'],['gap','přerušená přímka + hodně šumu'],['grid','svislé čáry (vzor)'],['none','prázdné – klikej']]},{id:'n',label:'Počet hledaných přímek',min:1,max:4,step:1,value:1,digits:1}],(v,id)=>{if(id==='p')preset(v.p);draw()});
 preset('one');
 /* clip the line x·cosθ + y·sinθ = r to the image rectangle */
 const seg=(c,s,r)=>{const P=[];const add=(x,y)=>{if(x>=-1e-6&&x<=W+1e-6&&y>=-1e-6&&y<=H+1e-6&&!P.some(p=>Math.hypot(p[0]-x,p[1]-y)<1e-6))P.push([x,y])};
  if(Math.abs(s)>1e-9){add(0,r/s);add(W,(r-W*c)/s)}if(Math.abs(c)>1e-9){add(r/c,0);add((r-H*s)/c,H)}return P.length>=2?P.slice(0,2):null};
 function draw(){const A=new Float32Array(360*RM),cs=[],sn=[];for(let t=0;t<360;t++){cs.push(Math.cos(t*Math.PI/180));sn.push(Math.sin(t*Math.PI/180))}
  for(const[x,y]of pts)for(let t=0;t<360;t++){const r=Math.round(x*cs[t]+y*sn[t]);if(r>=0&&r<RM)A[r*360+t]++}
  const peaks=[],B=A.slice();for(let k=0;k<V.n;k++){let m=0,mi=0;for(let i=0;i<B.length;i++)if(B[i]>m){m=B[i];mi=i}if(m<3)break;const t=mi%360,r=(mi-t)/360;peaks.push([t,r,m]);
   for(let dr=-6;dr<=6;dr++)for(let dt=-8;dt<=8;dt++){const rr=r+dr,tt=(t+dt+360)%360;if(rr>=0&&rr<RM)B[rr*360+tt]=0}}
  let h=`<rect x="0" y="0" width="${W*K}" height="${H*K}" fill="var(--pan)"/>`;
  for(const[t,r]of peaks){const q=seg(cs[t],sn[t],r);if(q)h+=`<path d="M${q[0][0]*K} ${q[0][1]*K}L${q[1][0]*K} ${q[1][1]*K}" stroke="var(--red)" stroke-width="4"/>`}
  h+=pts.map(([x,y])=>`<circle cx="${(x*K).toFixed(1)}" cy="${(y*K).toFixed(1)}" r="5" fill="var(--ink)"/>`).join('');
  h+=`<text x="10" y="${H*K-10}" font-size="16" fill="var(--mut)" class="halo">počátek (0, 0) vlevo nahoře, y dolů</text>`;si.innerHTML=h;
  let mx=1;for(const v of A)if(v>mx)mx=v;const img=ga.createImageData(360,RM);for(let i=0;i<A.length;i++){const v=Math.round(255*Math.pow(A[i]/mx,.45));img.data[4*i]=v;img.data[4*i+1]=v;img.data[4*i+2]=v;img.data[4*i+3]=255}
  const tmp=document.createElement('canvas');tmp.width=360;tmp.height=RM;tmp.getContext('2d').putImageData(img,0,0);ga.imageSmoothingEnabled=false;ga.drawImage(tmp,0,0,ca.width,ca.height);
  const red=S.color('red'),ky=ca.height/RM;ga.font='12px Inter,sans-serif';ga.lineWidth=3;ga.strokeStyle='#000';ga.strokeText('θ →',ca.width-34,ca.height-6);ga.fillStyle='#fff';ga.fillText('θ →',ca.width-34,ca.height-6);ga.strokeText('r ↓',4,14);ga.fillText('r ↓',4,14);
  ga.strokeStyle=red;ga.lineWidth=2;for(const[t,r]of peaks){ga.beginPath();ga.arc(t,r*ky,7,0,7);ga.stroke()}
  $('#hgOut').innerHTML=peaks.length?peaks.map(([t,r,m],i)=>`přímka ${i+1}: θ = ${nv(t,0,{w:3})}°, r = ${nv(r,0,{w:3})} px (${nv(m,0,{w:2})} hlasů)`).join(' · '):'Akumulátor nemá výrazné maximum – přidej body.'}
 si.addEventListener('click',e=>{const p=si.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(si.getScreenCTM().inverse());pts.push([q.x/K,q.y/K]);draw()});
 draw();document.addEventListener('studovna:theme',draw);S.onPaletteFrame(draw,si)}
/* ---------- Active triangulation ---------- */
const triL=(k,p)=>{const a=p.c*k/p.pxl,be=Math.atan((p.c/2-a)/p.f)+Math.PI/2,al=p.al*Math.PI/180,g=Math.PI-al-be;return g>0?p.b*Math.sin(al)*Math.sin(be)/Math.sin(g):NaN};
if($('#trPlot')){
 const V=S.ui.controls($('#trCtl'),[{id:'b',label:'Báze b',min:40,max:250,step:5,value:100,unit:'mm'},{id:'f',label:'Ohnisko f',min:16,max:100,step:1,value:50,unit:'mm'},{id:'pxl',label:'Pixelů pxl',min:256,max:4096,step:256,value:2048,digits:4},{id:'l',label:'Měřená vzdálenost',min:100,max:1500,step:5,value:300,unit:'mm',digits:4}],()=>draw());
 const P=S.plot($('#trPlot'),{h:240,x:{label:'pixel k [–]'},y:{label:'vzdálenost l [mm]'},series:[]});
 function draw(){const p={b:V.b,f:V.f,pxl:V.pxl,c:V.pxl*.014,al:60};const ks=S.linspace(0,p.pxl,300),d=ks.map(k=>[k,triL(k,p)]).filter(q=>q[1]>0&&q[1]<4000);
  let k0=null;for(let i=1;i<d.length;i++)if((d[i-1][1]-V.l)*(d[i][1]-V.l)<=0){k0=d[i-1][0]+(V.l-d[i-1][1])/(d[i][1]-d[i-1][1])*(d[i][0]-d[i-1][0]);break}
  P.update({h:240,x:{label:'pixel k [–]',min:0,max:p.pxl},y:{label:'vzdálenost l [mm]',min:0,max:Math.min(4000,Math.max(...d.map(q=>q[1]))*1.05)},series:[{data:d,c:1}],lines:[{y:V.l,c:2}],marks:k0!=null?[{x:k0,y:V.l,shape:'o',c:2}]:[]});
  if(k0==null){$('#trOut').innerHTML=`Vzdálenost ${nv(V.l,0)} mm je mimo měřicí rozsah (${nv(Math.min(...d.map(q=>q[1])),0)}–${nv(Math.max(...d.map(q=>q[1])),0)} mm).`;return}
  const dl=Math.abs(triL(k0+.5,p)-triL(k0-.5,p));$('#trOut').innerHTML=`bod padne na pixel ${nv(k0,1,{w:7})} · 1 pixel ≈ ${nv(dl,3,{w:5})} mm (rozlišení v této vzdálenosti)`}
 draw()}
if($('#clPlot')){
 const V=S.ui.controls($('#clCtl'),[{id:'n',label:'Kalibračních bodů',min:3,max:15,step:1,value:6,digits:2},{id:'s',label:'Šum určení pixelu σ',min:0,max:10,step:.5,value:2,unit:'px',digits:2}],()=>draw());
 const P=S.plot($('#clPlot'),{h:220,x:{label:'pixel k [–]'},y:{label:'l [mm]'},series:[]});const p={b:100,f:50,pxl:2048,c:2048*.014,al:60};
 function draw(){const r=rng(21),g=gn(r),ls=S.linspace(130,330,V.n),pts=ls.map(l=>{let lo=0,hi=p.pxl;for(let i=0;i<50;i++){const m=(lo+hi)/2;(triL(m,p)>l)?lo=m:hi=m}return [(lo+hi)/2+V.s*g(),l]});
  /* least squares: rows [k,1,-l k] t = l */
  const A=[[0,0,0],[0,0,0],[0,0,0]],y=[0,0,0];for(const[k,l]of pts){const row=[k,1,-l*k];for(let i=0;i<3;i++){y[i]+=row[i]*l;for(let j=0;j<3;j++)A[i][j]+=row[i]*row[j]}}
  const sol=(M,b)=>{M=M.map((r,i)=>[...r,b[i]]);for(let i=0;i<3;i++){let m=i;for(let j=i+1;j<3;j++)if(Math.abs(M[j][i])>Math.abs(M[m][i]))m=j;[M[i],M[m]]=[M[m],M[i]];for(let j=0;j<3;j++)if(j!==i){const f=M[j][i]/M[i][i];for(let k=i;k<4;k++)M[j][k]-=f*M[i][k]}}return M.map((r,i)=>r[3]/r[i])};
  const t=sol(A,y),fit=k=>(k*t[0]+t[1])/(k*t[2]+1);const ks=S.linspace(Math.min(...pts.map(q=>q[0]))-80,Math.max(...pts.map(q=>q[0]))+80,120);
  const rms=Math.sqrt(pts.reduce((a,[k,l])=>a+(fit(k)-l)**2,0)/pts.length);const tk=S.linspace(0,p.pxl,200).map(k=>[k,triL(k,p)]).filter(q=>q[1]>100&&q[1]<360);
  P.update({h:220,legend:true,x:{label:'pixel k [–]',min:0,max:p.pxl},y:{label:'l [mm]',min:100,max:360},series:[{data:tk,c:6,dash:'dash',label:'skutečnost'},{data:ks.map(k=>[k,fit(k)]).filter(q=>q[1]>100&&q[1]<360),c:1,label:'kalibrační model'}],marks:pts.map(([k,l])=>({x:k,y:l,shape:'x',c:2}))});
  $('#clOut').innerHTML=`t₁ = ${nv(t[0],4)}, t₂ = ${nv(t[1],1)}, t₃ = <b class="nv">${t[2].toExponential(2).replace('.',',').replace('-','−')}</b> · RMS odchylka ${nv(rms,2)} mm`}
 draw()}
/* ---------- Stereo top view ---------- */
if($('#stSv')){const sv=$('#stSv');
 const V=S.ui.controls($('#stCtl'),[{id:'b',label:'Báze b<sub>x</sub>',min:50,max:800,step:10,value:300,unit:'mm',digits:3},{id:'X',label:'Bod X',min:-600,max:600,step:10,value:100,unit:'mm',digits:3},{id:'Z',label:'Bod Z',min:400,max:2500,step:10,value:1500,unit:'mm',digits:4}],()=>draw());
 const fpx=12/.00465,HW=640,s=200/2500,cx=210,cy=222,P=(X,Z)=>`${(cx+X*s).toFixed(1)} ${(cy-Z*s).toFixed(1)}`;
 function draw(){const b=V.b,X=V.X,Z=V.Z,xl=-b/2,xr=b/2,t=HW/fpx,ZM=2600;
  const x1=fpx*(X-xl)/Z,x2=fpx*(X-xr)/Z,p=x1-x2,in1=Math.abs(x1)<=HW,in2=Math.abs(x2)<=HW;
  let h=`<polygon points="${P(xl,0)} ${P(xl-ZM*t,ZM)} ${P(xl+ZM*t,ZM)}" fill="var(--red)" fill-opacity=".1"/><polygon points="${P(xr,0)} ${P(xr-ZM*t,ZM)} ${P(xr+ZM*t,ZM)}" fill="var(--sl)" fill-opacity=".1"/>`;
  const zc=b/(2*t);if(zc<ZM)h+=`<polygon points="${P(0,zc)} ${P(xr-ZM*t,ZM)} ${P(xl+ZM*t,ZM)}" fill="var(--ink)" fill-opacity=".12"/><text x="8" y="18" font-size="12" fill="var(--ink)" class="halo">společný prostor (šedě) od Z = ${nf(zc,0)} mm</text>`;
  h+=`<path d="M${P(xl,0)}L${P(X,Z)}" stroke="var(--red)" stroke-width="1.6"/><path d="M${P(xr,0)}L${P(X,Z)}" stroke="var(--sl)" stroke-width="1.6"/>`;
  h+=`<circle cx="${cx+X*s}" cy="${cy-Z*s}" r="5" fill="${in1&&in2?'var(--ink)':'var(--mut)'}"/><text x="${cx+X*s+8}" y="${cy-Z*s-6}" font-size="12" fill="var(--ink)" class="halo">P</text>`;
  for(const[x,c,l]of [[xl,'var(--red)','L'],[xr,'var(--sl)','P']])h+=`<rect x="${cx+x*s-9}" y="${cy-2}" width="18" height="14" rx="2" fill="${c}"/><text x="${cx+x*s}" y="${cy+9}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${l}</text>`;
  h+=`<path d="M${cx+xl*s} ${cy+22}H${cx+xr*s}" stroke="var(--ink)"/><path d="M${cx+xl*s} ${cy+18}v8M${cx+xr*s} ${cy+18}v8" stroke="var(--ink)"/><text x="${cx}" y="${cy+40}" text-anchor="middle" font-size="12" fill="var(--ink)" class="halo">b<tspan dy="3" font-size="9">x</tspan><tspan dy="-3"> = ${b} mm</tspan></text>`;
  sv.innerHTML=h;
  $('#stOut').innerHTML=!(in1&&in2)?`Bod není vidět z ${in1?'pravé':in2?'levé':'žádné'} kamery – paralaxu nelze změřit.`:`x′ = ${nv(x1,1,{sign:true,w:6})} px, x″ = ${nv(x2,1,{sign:true,w:6})} px · p = ${nv(p,1,{w:5})} px · Z = f·b/p = ${nv(fpx*b/p,0,{w:5})} mm · chyba 1 px v p ≈ ${nv(Z*Z/(fpx*b),1,{w:5})} mm`}
 draw()}
/* ---------- Shape descriptors ---------- */
if($('#shCv')){const N=120,cv=$('#shCv'),g=cv.getContext('2d');/* canvas is N×N: one canvas pixel = one image pixel */
 const SH={circle:(u,v)=>u*u+v*v<1,square:(u,v)=>Math.abs(u)<.8&&Math.abs(v)<.8,rect:(u,v)=>Math.abs(u)<1&&Math.abs(v)<.4,ellipse:(u,v)=>u*u+(v/.5)**2<1,
  star:(u,v)=>{const r=Math.hypot(u,v),a=Math.atan2(v,u);return r<.55+.4*Math.cos(5*a)**2*.0+(.45*Math.max(0,Math.cos(2.5*a))**4)},ring:(u,v)=>{const r=u*u+v*v;return r<1&&r>.3},
  L:(u,v)=>(u>-.8&&u<-.2&&v>-.8&&v<.8)||(u>-.8&&u<.8&&v>-.8&&v<-.2),two:(u,v)=>(u+.5)**2+v*v<.16||(u-.5)**2+v*v<.16};
 const V=S.ui.controls($('#shCtl'),[{id:'s',label:'Tvar',value:'rect',options:[['circle','kruh'],['square','čtverec'],['rect','obdélník'],['ellipse','elipsa'],['star','hvězda'],['L','tvar L'],['ring','mezikruží (díra)'],['two','dva kruhy']]},
  {id:'r',label:'Otočení',min:0,max:180,step:5,value:30,unit:'°',digits:3},{id:'k',label:'Měřítko',min:.4,max:1.2,step:.05,value:.9,digits:2}],()=>draw());
 function draw(){const f=SH[V.s],a=V.r*Math.PI/180,c=Math.cos(a),s=Math.sin(a),B=new Uint8Array(N*N);let m00=0,m10=0,m01=0;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=(x+.5-N/2)/(N/2*V.k*.8),Y=-(y+.5-N/2)/(N/2*V.k*.8),u=c*X+s*Y,v=-s*X+c*Y;if(f(u,v)){B[y*N+x]=1;m00++;m10+=x;m01+=y}}
  if(!m00)return;const xt=m10/m00,yt=m01/m00;let u20=0,u02=0,u11=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(B[y*N+x]){u20+=(x-xt)**2;u02+=(y-yt)**2;u11+=(x-xt)*(y-yt)}
  const n=(mu,p,q)=>mu/m00**((p+q)/2+1),n20=n(u20,2,0),n02=n(u02,0,2),n11=n(u11,1,1),phi1=n20+n02,phi2=(n20-n02)**2+4*n11**2;
  const L1=(u20+u02+Math.sqrt((u20-u02)**2+4*u11*u11))/2/m00,L2=(u20+u02-Math.sqrt((u20-u02)**2+4*u11*u11))/2/m00,th=.5*Math.atan2(-2*u11,u20-u02);
  /* perimeter: boundary pixels of 8-connected outline, steps 1 / √2 via crack-free approx: count boundary pixel transitions */
  const at=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&B[y*N+x];let P=0;const bd=(x,y)=>at(x,y)&&(!at(x+1,y)||!at(x-1,y)||!at(x,y+1)||!at(x,y-1));
  for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(bd(x,y)){if(bd(x+1,y))P+=.5;if(bd(x-1,y))P+=.5;if(bd(x,y+1))P+=.5;if(bd(x,y-1))P+=.5;const d=[[1,1],[1,-1],[-1,1],[-1,-1]];for(const[dx,dy]of d)if(bd(x+dx,y+dy)&&!bd(x+dx,y)&&!bd(x,y+dy))P+=Math.SQRT2/2}
  /* convex hull of pixel corners */
  const pts=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(B[y*N+x]&&bd(x,y))pts.push([x,y],[x+1,y],[x,y+1],[x+1,y+1]);pts.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);
  const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];for(const p of pts){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}
  for(const p of pts.slice().reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}const H=lo.slice(0,-1).concat(up.slice(0,-1));
  let ha=0;for(let i=0;i<H.length;i++){const p=H[i],q=H[(i+1)%H.length];ha+=p[0]*q[1]-q[0]*p[1]}ha=Math.abs(ha)/2;
  /* Euler: components (8) − holes (background components not touching border, 4-connected) */
  const lab=(val,nb)=>{const L=new Int32Array(N*N);let k=0,touch=[];for(let i=0;i<N*N;i++){if((B[i]===val)&&!L[i]){k++;let t=false;const st=[i];L[i]=k;while(st.length){const j=st.pop(),x=j%N,y=(j-x)/N;if(x===0||y===0||x===N-1||y===N-1)t=true;
    for(const[dx,dy]of nb){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=N||yy>=N)continue;const jj=yy*N+xx;if(B[jj]===val&&!L[jj]){L[jj]=k;st.push(jj)}}}touch.push(t)}}return touch};
  const N8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],N4=N8.slice(0,4),comp=lab(1,N8).length,holes=lab(0,N4).filter(t=>!t).length;
  /* pixels stay pixels (canvas N×N, drawn crisp by CSS); everything computed from them is a vector overlay in the same coordinates */
  g.fillStyle=S.color('pan');g.fillRect(0,0,N,N);g.fillStyle=S.color('ink');for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(B[y*N+x])g.fillRect(x,y,1,1);
  const cx=xt+.5,cy=yt+.5,A=2*Math.sqrt(L1),Bm=2*Math.sqrt(Math.max(L2,0)),dg=th*180/Math.PI,ux=Math.cos(th),uy=-Math.sin(th),R=Math.max(A,8)+4;
  const ln=(x1,y1,x2,y2,c,w,d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--${c})" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:''} stroke-linecap="round"/>`;
  const ar=Math.min(14,A*.8),a0=((dg%180)+180)%180,large=0,ex=cx+ar*Math.cos(a0*Math.PI/180),ey=cy-ar*Math.sin(a0*Math.PI/180);
  $('#shOv').innerHTML=`<polygon points="${H.map(p=>p.join(',')).join(' ')}" fill="none" stroke="var(--mut)" stroke-width="1.6" stroke-dasharray="5 4"/>`+
   `<ellipse cx="${cx}" cy="${cy}" rx="${A}" ry="${Bm}" transform="rotate(${-dg} ${cx} ${cy})" fill="none" stroke="var(--acc2)" stroke-width="1.8" stroke-dasharray="6 4"/>`+
   ln(cx,cy,cx+R,cy,'ink',1.2,'1 3')+(a0>1?`<path d="M${cx+ar} ${cy} A${ar} ${ar} 0 ${large} 0 ${ex} ${ey}" fill="none" stroke="var(--acc)" stroke-width="1.6"/><text x="${cx+(ar+5)*Math.cos(a0*Math.PI/360)}" y="${cy-(ar+5)*Math.sin(a0*Math.PI/360)+1.8}" font-size="5.5" font-weight="700" fill="var(--acc)" text-anchor="middle">θ</text>`:'')+
   ln(cx-Bm*uy*-1,cy-Bm*ux,cx+Bm*uy*-1,cy+Bm*ux,'acc2',2)+
   ln(cx-A*ux,cy-A*uy,cx+A*ux,cy+A*uy,'acc',2.6)+
   `<circle cx="${cx}" cy="${cy}" r="1.7" fill="var(--acc)" stroke="var(--bg)" stroke-width="1"/>`;
  const rows=[['Plocha',nf(m00,0)+' px'],['Obvod',nf(P,1)+' px'],['Kompaktnost obvod²/plocha',nf(P*P/m00,2)],['Konvexnost',nf(m00/ha,3)],['Hlavní / vedlejší osa',nf(4*Math.sqrt(L1),1)+' / '+nf(4*Math.sqrt(Math.max(L2,0)),1)+' px'],
   ['Orientace',nf((th*180/Math.PI+180)%180,1)+'°'],['Výstřednost',nf(Math.sqrt(Math.max(0,1-L2/L1)),3)],['Eulerovo číslo',`${comp} − ${holes} = ${comp-holes}`],['Hu φ₁ / φ₂',nf(phi1,4)+' / '+nf(phi2,4)]];
  $('#shTab').innerHTML=`<table class="stack"><tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join('')}</tbody></table>`}
 draw();document.addEventListener('studovna:theme',draw);S.onPaletteFrame(draw,$('#shOv'))}
/* ---------- Classifier in a 2D feature space (vector regions: exact Voronoi, or a contoured grid for k-NN) ---------- */
if($('#clsSv')){const sv=$('#clsSv'),X0=10,X1=32,Y0=.5,Y1=1.02,PL=56,PR=548,PT=12,PB=300,COL=['#3a66d9','#3a9b4a','#d9443a'],NPC=14;
 let NM,T,mean,sd,CH,U=[20,.85],kind='def',ver=0,cache={};
 /* data sets: the shapes from the task, or random clusters (separated / overlapping / elongated and correlated) */
 const gen=(k,seed)=>{const r=rng(seed),gg=gn(r),R=(a,b)=>a+(b-a)*r();let C;
  if(k==='def')C=[[13,.97,.6,.012,0],[16.5,.95,.9,.015,0],[24,.68,2.5,.06,0]];
  else for(let tries=0;tries<200;tries++){const rho=k==='cor'?(r()<.5?-1:1)*R(.75,.95):0,o=k==='ovl'?[R(15,27),R(.68,.9)]:null;
   C=[0,1,2].map(()=>o?[o[0]+R(-2.5,2.5),o[1]+R(-.06,.06),R(1.4,2.6),R(.035,.06),0]:[R(12.5,29.5),R(.6,.96),k==='cor'?R(1.6,2.8):R(.5,1.8),k==='cor'?R(.04,.07):R(.012,.04),rho]);
   const sep=Math.min(...[[0,1],[0,2],[1,2]].map(([a,b])=>Math.hypot((C[a][0]-C[b][0])/5,(C[a][1]-C[b][1])/.12)));if(k==='ovl'||sep>(k==='cor'?.9:1.1))break}
  NM=k==='def'?['kruh','čtverec','hvězda']:['třída A','třída B','třída C'];T=[];
  C.forEach((c,i)=>{for(let n=0;n<NPC;n++){const g1=gg(),g2=gg();T.push([Math.max(X0+.3,Math.min(X1-.3,c[0]+c[2]*g1)),Math.max(Y0+.02,Math.min(Y1-.01,c[1]+c[3]*(c[4]*g1+Math.sqrt(1-c[4]**2)*g2))),i])}});
  mean=C.map((_,i)=>{const p=T.filter(t=>t[2]===i);return [p.reduce((a,b)=>a+b[0],0)/p.length,p.reduce((a,b)=>a+b[1],0)/p.length,i]});
  sd=[0,1].map(j=>{const m=T.reduce((a,b)=>a+b[j],0)/T.length;return Math.sqrt(T.reduce((a,b)=>a+(b[j]-m)**2,0)/T.length)});
  /* pooled within-class covariance Σ = C·Cᵀ (Cholesky); Mahalanobis distance = |C⁻¹(x − v)| */
  let a=0,b=0,c=0;T.forEach(t=>{const m=mean[t[2]],dx=t[0]-m[0],dy=t[1]-m[1];a+=dx*dx;b+=dx*dy;c+=dy*dy});const n=T.length-3;a/=n;b/=n;c/=n;
  const l11=Math.sqrt(a),l21=b/l11,l22=Math.sqrt(Math.max(1e-12,c-l21*l21));CH=[[1/l11,0],[-l21/(l11*l22),1/l22]];ver++};
 /* depth-2 decision tree with 3 leaves: node 1 splits feature f at t, node 2 splits one branch (sd: 0 = yes, 1 = no) by feature g at s;
    fitted to the data by exhaustive search over midpoints (max. training accuracy, then the widest gap), the sliders then let the user move both thresholds */
 const FN=['kompaktnost','konvexnost'],ST=[.1,.01],FR=[[X0,X1],[.5,1]],TR={f:1,t:.85,sd:1,g:0,s:14.8};
 const leafOf=(p,tr)=>((p[tr.f]<tr.t)?0:1)!==tr.sd?0:p[tr.g]<tr.s?1:2,
  labs=tr=>[0,1,2].map(l=>{const vo=[0,0,0];T.forEach(t=>{if(leafOf(t,tr)===l)vo[t[2]]++});const mx=Math.max(...vo);return mx?vo.indexOf(mx):l}),
  score=tr=>{const L=labs(tr);return T.filter(t=>L[leafOf(t,tr)]===t[2]).length};
 const cand=(j,P)=>{const v=[...new Set(P.map(t=>t[j]))].sort((a,b)=>a-b),o=[];for(let i=1;i<v.length;i++)o.push([(v[i-1]+v[i])/2,(v[i]-v[i-1])/(FR[j][1]-FR[j][0])]);return o};
 /* the task's shapes keep the task's tree (convexity first, then compactness on the 'no' branch), only the thresholds are fitted */
 const fit=()=>{let best=null;const fix=kind==='def';for(const f of fix?[1]:[0,1])for(const [t,gt] of cand(f,T))for(const sd of fix?[1]:[0,1]){const P=T.filter(p=>((p[f]<t)?0:1)===sd);
   for(const g of fix?[0]:[0,1])for(const [s0,gs] of cand(g,P.length>1?P:T)){const tr={f,t,sd,g,s:s0},sc=score(tr)+.01*(gt+gs);if(!best||sc>best.sc)best={...tr,sc}}}
  const rd=(v,j)=>Math.round(v/ST[j])*ST[j];Object.assign(TR,{f:best.f,t:rd(best.t,best.f),sd:best.sd,g:best.g,s:rd(best.s,best.g)});TR.L=labs(TR)};
 let V={m:'md',k:3,z:'eu',n:true};
 const sl=(id,j,v,lab)=>({id,label:lab,min:FR[j][0],max:FR[j][1],step:ST[j],value:v,digits:j?2:3,when:v=>v.m==='rule'});
 const build=()=>{V=S.ui.controls($('#clsCtl'),[{id:'m',label:'Klasifikátor',value:V.m,options:[['md','minimální vzdálenost (etalon = průměr)'],['nn','k nejbližších sousedů (k-NN)'],['rule','pravidla (rozhodovací strom)']]},
  {id:'k',label:'Počet sousedů k',when:v=>v.m==='nn',value:V.k,options:[[1,'1 (1-NN)'],[3,'3'],[5,'5'],[7,'7']]},
  {id:'z',label:'Metrika',when:v=>v.m!=='rule',value:V.z,options:[['eu','Eukleidovská'],['l1','Manhattan (městské bloky)'],['linf','Čebyševova (maximum)'],['mah','Mahalanobisova (společná kovariance tříd)']]},
  {id:'n',type:'check',label:'normalizovat příznaky (÷ σ)',value:V.n,when:v=>v.m!=='rule'&&v.z!=='mah'},
  sl('a',TR.f,TR.t,`Uzel 1: ${FN[TR.f]} <`),sl('b',TR.g,TR.s,`Uzel 2 (větev ${TR.sd?'ne':'ano'}): ${FN[TR.g]} <`)],()=>draw())};
 gen('def',17);fit();build();
 const tree=()=>({f:TR.f,t:V.a,sd:TR.sd,g:TR.g,s:V.b});
 const px=x=>PL+(x-X0)/(X1-X0)*(PR-PL),py=y=>PB-(y-Y0)/(Y1-Y0)*(PB-PT),ix=X=>X0+(X-PL)/(PR-PL)*(X1-X0),iy=Y=>Y0+(PB-Y)/(PB-PT)*(Y1-Y0),f1=v=>v.toFixed(1);
 /* distance space: raw units, each feature divided by its standard deviation, or whitened by the pooled covariance */
 const MX=()=>V.z==='mah'?CH:V.n?[[1/sd[0],0],[0,1/sd[1]]]:[[1,0],[0,1]];
 /* the norm in that space: L2, L1 (Manhattan) or L∞ (Chebyshev); Mahalanobis = L2 after whitening */
 const nrm=d=>V.z==='l1'?Math.abs(d[0])+Math.abs(d[1]):V.z==='linf'?Math.max(Math.abs(d[0]),Math.abs(d[1])):Math.hypot(d[0],d[1]),lin=()=>V.z==='eu'||V.z==='mah';
 const fw=(M,x,y)=>[M[0][0]*x+M[0][1]*y,M[1][0]*x+M[1][1]*y],inv=M=>{const d=M[0][0]*M[1][1]-M[0][1]*M[1][0];return [[M[1][1]/d,-M[0][1]/d],[-M[1][0]/d,M[0][0]/d]]};
 /* Sutherland–Hodgman clip of a polygon by a·u + b·v ≤ c; every vertex remembers which constraint made the edge that starts at it */
 const clip=(P,a,b,c,id)=>{const O=[];for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],fp=a*p.u+b*p.v-c,fq=a*q.u+b*q.v-c,pin=fp<=0,qin=fq<=0;
   if(pin)O.push(p);if(pin!==qin){const t=fp/(fp-fq),I={u:p.u+(q.u-p.u)*t,v:p.v+(q.v-p.v)*t};O.push(pin?{...I,e:id}:{...I,e:p.e})}}return O};
 const cells=sites=>{const M=MX(),Mi=inv(M),box=[[X0,Y0],[X1,Y0],[X1,Y1],[X0,Y1]].map(([x,y])=>{const[u,v]=fw(M,x,y);return {u,v,e:-1}});
  return sites.map((s,i)=>{const si=fw(M,s[0],s[1]);let P=box;sites.forEach((t,j)=>{if(j===i||!P.length)return;const sj=fw(M,t[0],t[1]);
    P=clip(P,2*(sj[0]-si[0]),2*(sj[1]-si[1]),sj[0]**2+sj[1]**2-si[0]**2-si[1]**2,j)});return P.map(p=>{const[x,y]=fw(Mi,p.u,p.v);return {x,y,e:p.e}})})};
 /* k-NN vote; a tie goes to the tied class with the nearest member */
 const knn=(p,M)=>{const d=T.map((t,i)=>[nrm(fw(M,t[0]-p[0],t[1]-p[1])),i]).sort((a,b)=>a[0]-b[0]).slice(0,V.k),vo=[0,0,0];d.forEach(([,i])=>vo[T[i][2]]++);
  const mx=Math.max(...vo),tie=vo.filter(v=>v===mx).length>1,c=T[d.find(([,i])=>vo[T[i][2]]===mx)[1]][2];return {c,d,vo,tie}};
 /* rule leaves take the majority class of the training samples that fall into them (an empty leaf keeps the task's default) */
 /* leaf classes are set when the tree is learned; the sliders then move only the thresholds (no colour flips while dragging) */
 const leafLab=()=>TR.L;
 const classify=(p,LL)=>{if(V.m==='rule')return (LL||leafLab())[leafOf(p,tree())];const M=MX();if(V.m==='nn')return knn(p,M).c;let b=0,bd=1e9;mean.forEach(s=>{const d=nrm(fw(M,s[0]-p[0],s[1]-p[1]));if(d<bd){bd=d;b=s[2]}});return b};
 /* regions without straight bisectors (k-NN with k > 1, Manhattan, Chebyshev): class labels on a 4-unit grid, every grid edge with a label change bisected to the true boundary, cells cut along those points (shared edges → watertight) */
 const grid=()=>{const s=4,nx=(PR-PL)/s,ny=(PB-PT)/s,lab=(X,Y)=>classify([ix(X),iy(Y)]),G=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)G.push(lab(PL+i*s,PT+j*s));const g=(i,j)=>G[j*(nx+1)+i],E=new Map(),F=[[],[],[]];let B='';
  const cr=(key,a,b,la)=>{if(E.has(key))return E.get(key);for(let n=0;n<10;n++){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(lab(m[0],m[1])===la)a=m;else b=m}const p=[(a[0]+b[0])/2,(a[1]+b[1])/2];E.set(key,p);return p};
  const poly=P=>'M'+P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z';
  for(let j=0;j<ny;j++){let run=null;const fl=()=>{if(run){F[run.l].push(`M${PL+run.i*s} ${PT+j*s}h${run.n*s}v${s}h${-run.n*s}z`);run=null}};
   for(let i=0;i<nx;i++){const L=[g(i,j),g(i+1,j),g(i+1,j+1),g(i,j+1)];if(L[0]===L[1]&&L[1]===L[2]&&L[2]===L[3]){if(run&&run.l===L[0])run.n++;else{fl();run={l:L[0],i,n:1}}continue}fl();
    const x=PL+i*s,y=PT+j*s,C=[[x,y],[x+s,y],[x+s,y+s],[x,y+s]],K=['h'+i+','+j,'v'+(i+1)+','+j,'h'+i+','+(j+1),'v'+i+','+j],
     /* bisection always runs left→right or top→bottom so that both neighbouring cells get the same point */
     X=e=>{const[a,b]=e===0?[0,1]:e===1?[1,2]:e===2?[3,2]:[0,3];return cr(K[e],C[a],C[b],L[a])},per=[];
    for(let e=0;e<4;e++){per.push({p:C[e],l:L[e]});if(L[e]!==L[(e+1)%4])per.push({p:X(e),x:1})}
    const xi=per.map((q,k)=>q.x?k:-1).filter(k=>k>=0),n=xi.length,cen=n>2?[xi.reduce((a,k)=>a+per[k].p[0],0)/n,xi.reduce((a,k)=>a+per[k].p[1],0)/n]:null;
    for(let t=0;t<n;t++){const a=xi[t],b=xi[(t+1)%n],P=[];let l=-1;for(let k=a;;k=(k+1)%per.length){P.push(per[k].p);if(!per[k].x&&l<0)l=per[k].l;if(k===b&&k!==a||P.length>per.length)break}
     if(cen)P.push(cen);if(l>=0)F[l].push(poly(P))}
    if(n===2)B+=`M${f1(per[xi[0]].p[0])} ${f1(per[xi[0]].p[1])}L${f1(per[xi[1]].p[0])} ${f1(per[xi[1]].p[1])}`;else xi.forEach(k=>B+=`M${f1(per[k].p[0])} ${f1(per[k].p[1])}L${f1(cen[0])} ${f1(cen[1])}`)}fl()}
  return {reg:F.map((d,c)=>d.length?`<path d="${d.join('')}" fill="${COL[c]}" stroke="${COL[c]}" stroke-width=".8" stroke-linejoin="round"/>`:'').join(''),bnd:`<path d="${B}" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round" fill="none"/>`}};
 const regions=LL=>{const key=[ver,V.m,V.k,V.z,V.n,V.a,V.b].join('|');if(cache.key===key)return cache;let reg='',bnd='';const pts=P=>P.map(q=>`${f1(px(q.x))},${f1(py(q.y))}`).join(' ');
  if(V.m==='rule'){const tr=tree(),B=[[X0,X1],[Y0,Y1]],cl=(j,v)=>Math.max(B[j][0],Math.min(B[j][1],v)),
    rect=(b,c)=>`<rect x="${f1(px(b[0][0]))}" y="${f1(py(b[1][1]))}" width="${f1(px(b[0][1])-px(b[0][0]))}" height="${f1(py(b[1][0])-py(b[1][1]))}" fill="${COL[c]}"/>`,
    cut=(b,j,v,lo)=>b.map((r,k)=>k!==j?r:lo?[r[0],cl(j,v)]:[cl(j,v),r[1]]),
    line=(b,j,v)=>j?`M${f1(px(b[0][0]))} ${f1(py(cl(1,v)))}H${f1(px(b[0][1]))}`:`M${f1(px(cl(0,v)))} ${f1(py(b[1][0]))}V${f1(py(b[1][1]))}`;
   /* node 1 splits the box, node 2 splits only its branch */
   const yes=cut(B,tr.f,tr.t,1),no=cut(B,tr.f,tr.t,0),sp=tr.sd?no:yes,keep=tr.sd?yes:no;
   reg=rect(keep,LL[0])+rect(cut(sp,tr.g,tr.s,1),LL[1])+rect(cut(sp,tr.g,tr.s,0),LL[2]);
   bnd=`<path d="${line(B,tr.f,tr.t)}${line(sp,tr.g,tr.s)}" stroke="var(--ink)" stroke-width="1.6" fill="none"/>`}
  else if(V.m==='nn'&&V.k>1||!lin())({reg,bnd}=grid());
  else{const S0=V.m==='md'?mean:T,C=cells(S0);C.forEach((P,i)=>{if(P.length<3)return;reg+=`<polygon points="${pts(P)}" fill="${COL[S0[i][2]]}" stroke="${COL[S0[i][2]]}" stroke-width="1" stroke-linejoin="round"/>`;
    P.forEach((q,k)=>{const j=q.e;if(j>i&&S0[j][2]!==S0[i][2]){const n=P[(k+1)%P.length];bnd+=`<path d="M${f1(px(q.x))} ${f1(py(q.y))}L${f1(px(n.x))} ${f1(py(n.y))}"/>`}})});
   bnd=`<g stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round" fill="none">${bnd}</g>`}
  return cache={key,reg,bnd}};
 function draw(){const LL=leafLab(),{reg,bnd}=regions(LL);
  let h=`<defs><clipPath id="clsClip"><rect x="${PL}" y="${PT}" width="${PR-PL}" height="${PB-PT}"/></clipPath></defs><g opacity=".16">${reg}</g>${bnd}`;
  /* axes, grid, ticks */
  for(const x of [12,16,20,24,28,32])h+=`<path d="M${px(x)} ${PT}V${PB}" stroke="var(--line)" stroke-width=".7"/><text x="${px(x)}" y="${PB+16}" text-anchor="middle" font-size="12" fill="var(--ink)">${x}</text>`;
  for(const y of [.6,.7,.8,.9,1])h+=`<path d="M${PL} ${py(y)}H${PR}" stroke="var(--line)" stroke-width=".7"/><text x="${PL-6}" y="${py(y)+4}" text-anchor="end" font-size="12" fill="var(--ink)">${String(y).replace('.',',')}</text>`;
  h+=`<path d="M${PL} ${PT}V${PB}H${PR}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`;
  h+=`<text x="${(PL+PR)/2}" y="${PB+34}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)">kompaktnost obvod²/plocha [–]</text><text transform="translate(14 ${(PT+PB)/2}) rotate(-90)" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)">konvexnost [–]</text>`;
  h+=T.map(t=>`<circle cx="${f1(px(t[0]))}" cy="${f1(py(t[1]))}" r="4.5" fill="${COL[t[2]]}" stroke="var(--bg)" stroke-width="1.2"/>`).join('');
  if(V.m==='md')h+=mean.map(m=>`<circle cx="${px(m[0])}" cy="${py(m[1])}" r="9" fill="none" stroke="${COL[m[2]]}" stroke-width="3"/><circle cx="${px(m[0])}" cy="${py(m[1])}" r="9" fill="none" stroke="var(--bg)" stroke-width="1" opacity=".8"/>`).join('');
  /* the test point and WHY it got its class: distances to the etalons, the k nearest samples inside their neighbourhood (a circle in the chosen metric), or the path through the rules */
  const u=U,cu=classify(u,LL),X=px(u[0]),Y=py(u[1]),M=MX(),dist=s0=>nrm(fw(M,s0[0]-u[0],s0[1]-u[1]));let why='';
  if(V.m==='md'){const D=mean.map(dist);mean.forEach((m,i)=>{const best=i===cu;h+=`<path d="M${X} ${Y}L${px(m[0])} ${py(m[1])}" stroke="${COL[i]}" stroke-width="${best?3:1.6}" stroke-dasharray="${best?'':'5 4'}" opacity="${best?1:.8}"/>`});
   why=`vzdálenost k etalonům: ${mean.map((m,i)=>`${NM[i]} ${nv(D[i],2,{w:5})}`).join(' · ')} → nejmenší má <b>${NM[cu]}</b>`}
  else if(V.m==='nn'){const K=knn(u,M),rk=K.d[K.d.length-1][0],Mi=inv(M);
   h+=`<path clip-path="url(#clsClip)" d="M${Array.from({length:73},(_,k)=>{const a=k/72*2*Math.PI,c=Math.cos(a),s0=Math.sin(a),e=rk/nrm([c,s0]),[dx,dy]=fw(Mi,e*c,e*s0);return f1(px(u[0]+dx))+' '+f1(py(u[1]+dy))}).join('L')}Z" fill="var(--ink)" fill-opacity=".05" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="4 4"/>`;
   K.d.forEach(([,i])=>{const t=T[i];h+=`<path d="M${X} ${Y}L${f1(px(t[0]))} ${f1(py(t[1]))}" stroke="${COL[t[2]]}" stroke-width="2.2"/><circle cx="${f1(px(t[0]))}" cy="${f1(py(t[1]))}" r="8" fill="none" stroke="${COL[t[2]]}" stroke-width="2.5"/>`});
   why=V.k===1?`nejbližší trénovací vzor je ${NM[cu]} ve vzdálenosti ${nv(rk,2,{w:5})} → <b>${NM[cu]}</b>`
    :`hlasy ${V.k} nejbližších: ${NM.map((n,i)=>`${n} ${nv(K.vo[i],0)}`).join(' · ')} → ${K.tie?'remíza, rozhodne nejbližší':'většina'} <b>${NM[cu]}</b>`}
  else{const tr=tree(),c1=u[tr.f]<tr.t,two=(c1?0:1)===tr.sd,c2=u[tr.g]<tr.s,q=(j,v)=>j?nv(v,2):nv(v,1,{w:4}),
    hit=(j,v)=>j?`M${X} ${Y}V${py(Math.max(Y0,Math.min(Y1,v)))}`:`M${X} ${Y}H${px(Math.max(X0,Math.min(X1,v)))}`;
   h+=`<path d="${hit(tr.f,tr.t)}${two?hit(tr.g,tr.s):''}" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="2 3"/>`;
   why=`${FN[tr.f]} ${q(tr.f,u[tr.f])} < ${q(tr.f,tr.t)}? ${c1?'ano':'ne'} → `+(two?`${FN[tr.g]} ${q(tr.g,u[tr.g])} < ${q(tr.g,tr.s)}? ${c2?'ano':'ne'} → <b>${NM[cu]}</b>`:`<b>${NM[cu]}</b>`)}
  h+=`<path d="M${X-7} ${Y-7}L${X+7} ${Y+7}M${X+7} ${Y-7}L${X-7} ${Y+7}" stroke="var(--bg)" stroke-width="6" stroke-linecap="round"/><path d="M${X-7} ${Y-7}L${X+7} ${Y+7}M${X+7} ${Y-7}L${X-7} ${Y+7}" stroke="${COL[cu]}" stroke-width="3" stroke-linecap="round"/>`;
  h+=`<g transform="translate(${PR-104} ${PT+8})"><rect x="-8" y="-6" width="104" height="${NM.length*20+22}" rx="6" fill="var(--bg)" opacity=".9" stroke="var(--line)"/>${NM.map((c,i)=>`<circle cx="4" cy="${8+i*20}" r="5" fill="${COL[i]}"/><text x="16" y="${12+i*20}" font-size="12" fill="var(--ink)">${c}</text>`).join('')}<path d="M-1 ${NM.length*20+3}l8 8m0 -8l-8 8" stroke="var(--ink)" stroke-width="2"/><text x="16" y="${NM.length*20+12}" font-size="12" fill="var(--ink)">testovaný vzor</text></g>`;
  sv.innerHTML=h;
  const ok=T.filter(t=>classify(t,LL)===t[2]).length;$('#clsOut').innerHTML=`úspěšnost na trénovacích vzorech ${nv(100*ok/T.length,0,{w:3})} % · testovaný vzor (${nv(u[0],1,{w:4})}; ${nv(u[1],2)}) → <b>${NM[cu]}</b>`;$('#clsWhy').innerHTML=why}
 /* data buttons: every click on a random set draws new clusters */
 const btn=[...$('#clsB').querySelectorAll('button')],mark=()=>btn.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===kind));mark();
 $('#clsB').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;kind=b.dataset.k;gen(kind,kind==='def'?17:1+Math.floor(Math.random()*2147483646));fit();build();mark();draw()});
 /* click or drag moves the test point */
 const mv=e=>{const p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(sv.getScreenCTM().inverse());U=[ix(Math.max(PL,Math.min(PR,q.x))),iy(Math.max(PT,Math.min(PB,q.y)))];draw()};
 sv.addEventListener('pointerdown',e=>{e.preventDefault();sv.setPointerCapture(e.pointerId);mv(e)});sv.addEventListener('pointermove',e=>{if(sv.hasPointerCapture(e.pointerId))mv(e)});
 draw()}
/* ---------- Bayes ---------- */
{const f=()=>{const N={P:[4,2],W:[3,1],C:[4,1],D:[3,2]},Ti=[7,3],T=10,M=+$('#bM').value,b=$('#bB').value,k=$('#bK').value;
  const pc=i=>M?(Ti[i]+1)/(T+M):Ti[i]/T,pcv=(i,v)=>{const n=N[v][i],tj=N[v][0]+N[v][1];return M?(n+M*pc(i))/(tj+M):n/tj};
  const p=[0,1].map(i=>pc(i)*pcv(i,b)/pc(i)*pcv(i,k)/pc(i));
  $('#bOut').innerHTML=`P(+ | ${b}, ${k}) = ${nv(100*p[0],1)} % · P(− | ${b}, ${k}) = ${nv(100*p[1],1)} % → ${p[0]>p[1]?'nastartuje':'nenastartuje'}`};if($('#bB')){['bB','bK','bM'].forEach(i=>on(i,f));f()}}
/* ---------- Markov chain ---------- */
{const A={D:{D:.4,Z:.3,S:.3},Z:{D:.2,Z:.6,S:.2},S:{D:.1,Z:.1,S:.8}};const f=()=>{const s=$('#mkS').value.toUpperCase().replace(/[^DZS]/g,'');if(s.length<2){$('#mkOut').textContent='Zadej aspoň dva dny.';return}
  let p=1;const parts=[];for(let i=1;i<s.length;i++){const a=A[s[i-1]][s[i]];p*=a;parts.push(String(a).replace('.',','))}$('#mkOut').innerHTML=`P = ${parts.join(' · ')} = <b class="nv">${p.toExponential(3).replace('.',',').replace('-','−')}</b>`};if($('#mkS')){on('mkS',f);f()}}
/* ---------- Motion detection ---------- */
if($('#mvIn')){const W=160,H=60,ci=$('#mvIn'),co=$('#mvOut'),cm=$('#mvModel'),SR=3,SC=7;
 /* top view of a road: the verge with a tree at the bottom, the car drives left → right in the right-hand (lower) lane */
 const BG=IMG.make(W,H,(x,y)=>{const yy=H-1-y;let v=yy<18?.75:.38;if(yy>=18&&Math.abs(yy-39)<1&&(x%16)<9)v=.9;if((x-20)**2+(yy-8)**2<36)v=.3;return v});
 const V=S.ui.controls($('#mvCtl'),[{id:'m',label:'Metoda',value:'dyn',options:[['two','oboustranný rozdíl f(t) − f(t−1)'],['one','jednostranný rozdíl'],['cum','kumulovaný (paměť N snímků)'],['stat','rozdíl s modelem – statický (1 snímek)'],['dyn','rozdíl s modelem – dynamický']]},
  {id:'r',label:'Model se aktualizuje',value:'full',when:v=>v.m==='dyn',options:[['full','celý snímek najednou'],['seg','po segmentech 3 × 7']]},
  {id:'u',label:'Aktualizovat, když je oblast',value:'noobj',when:v=>v.m==='dyn',options:[['still','v klidu'],['noobj','v klidu a nestojí v ní objekt']]},
  {id:'n',label:'Paměť N (snímků)',min:2,max:60,step:1,value:30,digits:2,when:v=>v.m==='cum'},{id:'e',label:'Práh ε',min:.02,max:.3,step:.01,value:.08,digits:2},{id:'a',label:'α (zapomínání)',min:.005,max:.3,step:.005,value:.1,digits:3,when:v=>v.m==='dyn'},{id:'v',label:'Rychlost auta',min:0,max:4,step:.5,value:2,unit:'px/snímek',digits:2}],()=>render());
 let t=0,x=-40,carStop=false,light=1,lightT=1,F=[],b0=null,timer=null,lastStatic=false;const MD={},ST={};
 const frame=()=>{const r=rng(1000+t),g=gn(r);return IMG.make(W,H,(px,py)=>{let v=BG.a[py*W+px];const cx=px-x,yy=H-1-py;if(cx>=0&&cx<36&&yy>=26&&yy<38){v=.62;if(yy<30&&cx>8&&cx<26)v=.85}return Math.max(0,Math.min(1,v*light+.015*g()))})};
 /* segment r,c covers rows/columns [y0,y1)×[x0,x1) */
 const seg=(r,c)=>[Math.round(c*W/SC),Math.round((c+1)*W/SC),Math.round(r*H/SR),Math.round((r+1)*H/SR)];
 function step(){t++;light+=(lightT-light)*.4;if(Math.abs(lightT-light)<.01)light=lightT;if(!carStop)x+=V.v;if(x>W+20)x=-40;
  const f=frame();F.push(f);if(F.length>61)F.shift();if(!b0){b0=new Float32Array(f.a);for(const k of ['fullstill','fullnoobj','segstill','segnoobj'])MD[k]=new Float32Array(f.a)}
  if(F.length>1){const p=F[F.length-2],mv=f.a.map((v,i)=>Math.abs(v-p.a[i])>=V.e?1:0);let n1=0;for(const m of mv)n1+=m;lastStatic=n1<20;
   /* four dynamic models: the area that decides (whole frame / each of 3 × 7 segments) × the rule.
      Step 1: the area is still (few pixels changed between the last two frames). Step 2 (only „noobj“): the frame against the model –
      a compact blob of differences = an object standing there → do not update; differences spread over the area (light) → update. */
   const areas={full:{R:[[0,W,0,H]],n:20,spread:.5},seg:{R:[],n:3,spread:.8}};for(let r=0;r<SR;r++)for(let c=0;c<SC;c++)areas.seg.R.push(seg(r,c));
   for(const A of ['full','seg'])for(const U of ['still','noobj']){const b=MD[A+U],ar=areas[A];ST[A+U]=ar.R.map(([xa,xb,ya,yb])=>{
     let k=0;for(let yy=ya;yy<yb;yy++)for(let xx=xa;xx<xb;xx++)k+=mv[yy*W+xx];if(k>=ar.n)return 'move';
     if(U==='noobj'){let loc=0,x0=xb,x1=xa-1,y0=yb,y1=ya-1;for(let yy=ya;yy<yb;yy++)for(let xx=xa;xx<xb;xx++)if(Math.abs(f.a[yy*W+xx]-b[yy*W+xx])>=V.e){loc++;x0=Math.min(x0,xx);x1=Math.max(x1,xx);y0=Math.min(y0,yy);y1=Math.max(y1,yy)}
      if(loc>=ar.n&&(x1-x0+1)*(y1-y0+1)<=ar.spread*(xb-xa)*(yb-ya))return 'obj'}
     for(let yy=ya;yy<yb;yy++)for(let xx=xa;xx<xb;xx++){const i=yy*W+xx;b[i]=V.a*f.a[i]+(1-V.a)*b[i]}return 'upd'})}}
  render()}
 const col=s=>s?'var(--ok)':'var(--no)',colJ=s=>{co.style.color=col(s);return getComputedStyle(co).color};/* the token resolved for the current theme (canvas does not understand var()/light-dark()) */
 function render(){if(!F.length)return;const f=F[F.length-1],p=F.length>1?F[F.length-2]:f;let o;
  switch(V.m){case'two':o=IMG.map(f,(v,i)=>Math.abs(v-p.a[i])>=V.e?1:0);break;case'one':o=IMG.map(f,(v,i)=>v-p.a[i]>=V.e?1:0);break;
   case'cum':{/* last N differences, newer ones weigh more → a fading trail that outlives the car leaving the frame */const n=Math.min(V.n,F.length-1),k0=F.length-1-n;o=IMG.map(f,(_,i)=>{let s=0;for(let k=1;k<=n;k++)if(Math.abs(F[k0+k].a[i]-F[k0+k-1].a[i])>=V.e)s+=k/n;return Math.min(1,s)});break}
   case'stat':o=IMG.map(f,(v,i)=>Math.abs(v-b0[i])>=V.e?1:0);break;default:{const b=MD[V.r+V.u];o=IMG.map(f,(v,i)=>Math.abs(v-b[i])>=V.e?1:0)}}
  IMG.draw(ci,f);IMG.draw(co,o);const n=o.a.reduce((a,c)=>a+(c>.5),0);
  /* frame around the result: green = still scene, red = motion */
  /* with segments each segment has its own outline – the frame for the whole scene would only add noise */
  const segMode=V.m==='dyn'&&V.r==='seg';co.style.boxShadow=segMode?'none':`0 0 0 3px ${col(lastStatic)}`;
  let extra='';
  const St=ST[V.r+V.u]||[];
  if(V.m==='dyn'&&V.r==='seg'&&St.length){/* segment outlines: green = updated, red = motion, amber = an object stands there */const g=co.getContext('2d'),sx=co.width/W,sy=co.height/H;let k=0;g.lineWidth=1.5;
   for(let r=0;r<SR;r++)for(let c=0;c<SC;c++){const[xa,xb,ya,yb]=seg(r,c),s0=St[k++];g.strokeStyle=s0==='upd'?colJ(1):s0==='move'?colJ(0):'#e0a020';g.globalAlpha=.85;g.strokeRect(xa*sx+1,ya*sy+1,(xb-xa)*sx-2,(yb-ya)*sy-2)}g.globalAlpha=1;
   extra=` · aktualizováno ${nv(St.filter(x=>x==='upd').length,0,{w:2})}/${SR*SC}`+(V.u==='noobj'?` · s objektem ${nv(St.filter(x=>x==='obj').length,0,{w:2})}`:'')}
  else if(V.m==='dyn'&&St.length)extra=` · model ${St[0]==='upd'?'aktualizován':St[0]==='obj'?'beze změny (v záběru stojí objekt)':'beze změny'}`;
  /* two fixed lines (the text column is half the width): numbers, then the state of the scene and of the model */
  $('#mvOut2').innerHTML=`snímek ${nv(t,0,{w:3})} · pixelů s pohybem ${nv(n,0,{w:5})}<br><b style="color:${col(lastStatic)}">scéna ${lastStatic?'statická':'dynamická'}</b>`+extra;
  $('#mvShot').hidden=V.m!=='stat';
  /* methods with a background model also show the model they compare with */
  const mdl=V.m==='stat'?b0:V.m==='dyn'?MD[V.r+V.u]:null;$('#mvModelW').hidden=!mdl;
  if(mdl){IMG.draw(cm,{W,H,a:mdl});$('#mvModelCap').textContent=V.m==='stat'?'model pozadí (pořízený snímek – neaktualizuje se)':'model pozadí (průběžně aktualizovaný)';
   /* was the model updated in this frame? whole frame: the outline; segments: each segment outlined (green = updated, red = motion, amber = an object stands there) */
   const amber='#e0a020',sc=x=>x==='upd'?colJ(1):x==='move'?colJ(0):amber;
   if(V.m==='stat')cm.style.boxShadow='0 0 0 3px var(--line)';
   else if(V.r==='full'){const x=St[0];cm.style.boxShadow=`0 0 0 3px ${x==='upd'?'var(--ok)':x==='obj'?amber:'var(--no)'}`}
   else{cm.style.boxShadow='none';const g=cm.getContext('2d'),sx=cm.width/W,sy=cm.height/H;let k=0;g.lineWidth=1.5;g.globalAlpha=.9;
    for(let r=0;r<SR;r++)for(let c=0;c<SC;c++){const[xa,xb,ya,yb]=seg(r,c);g.strokeStyle=sc(St[k++]);g.strokeRect(xa*sx+1,ya*sy+1,(xb-xa)*sx-2,(yb-ya)*sy-2)}g.globalAlpha=1}}}
 const play=()=>{if(timer){clearInterval(timer);timer=null;$('#mvPlay').textContent='▶ Přehrát'}else{timer=setInterval(step,90);$('#mvPlay').textContent='❚❚ Pozastavit'}};
 $('#mvPlay').addEventListener('click',play);
 /* the car stops (e.g. at a crossing) while the video and the models keep running */
 $('#mvCar').addEventListener('click',e=>{carStop=!carStop;e.currentTarget.textContent=carStop?'Rozjet auto':'Zastavit auto';if(!timer)step()});
 /* dim to 40 % (fades in ~4 frames while playing; when paused it switches at once so one click is visible) */
 $('#mvLight').addEventListener('click',e=>{lightT=lightT===1?.4:1;e.currentTarget.textContent=lightT===1?'Zhasnout scénu':'Rozsvítit scénu';if(!timer){light=lightT;step()}});
 /* static model = the frame taken now (with the car in it, the car stays in the model as a "ghost") */
 $('#mvShot').addEventListener('click',()=>{b0=new Float32Array(F[F.length-1].a);render()});
 /* start with the car in the middle of the view */
 for(let i=0;i<45;i++)step()}
/* ---------- Section speed ---------- */
{const f=()=>{const d=num('vD'),T=num('vT'),fps=num('vF');if(!(T>0&&d>0))return;const v=d/T,dt=1/fps,vmin=d/(T+dt),vmax=d/Math.max(T-dt,1e-6);
  $('#vOut').innerHTML=`v = ${nv(v,3)} m/s (${nv(v*3.6,2)} km/h) · s nejistotou ±1 snímek: ${nv(vmin,3)} až ${nv(vmax,3)} m/s`};if($('#vD')){['vD','vT','vF'].forEach(i=>on(i,f));f()}}
/* ---------- OCR template matching ---------- */
if($('#ocSv')){const F={'0':['01110','10001','10011','10101','11001','10001','01110'],'1':['00100','01100','00100','00100','00100','00100','01110'],'2':['01110','10001','00001','00010','00100','01000','11111'],
  '3':['11110','00001','00001','01110','00001','00001','11110'],'5':['11111','10000','11110','00001','00001','10001','01110'],'7':['11111','00001','00010','00100','01000','01000','01000'],'8':['01110','10001','10001','01110','10001','10001','01110'],'B':['11110','10001','10001','11110','10001','10001','11110']};
 const K=Object.keys(F),toA=k=>F[k].map(r=>[...r].map(Number));let U=toA('8');U[0][0]=1;U[3][2]=0;
 const P=[['8 se šumem',()=>{const a=toA('8');a[0][0]=1;a[3][2]=0;return a}],['3',()=>toA('3')],['B',()=>toA('B')],['1 posunutá',()=>toA('1').map(r=>[0,...r.slice(0,4)])],['prázdné',()=>toA('1').map(r=>r.map(()=>0))]];
 $('#ocB').innerHTML=P.map((p,i)=>`<button type="button" data-i="${i}">${p[0]}</button>`).join('');$('#ocB').addEventListener('click',e=>{const b=e.target.closest('button');if(b){U=P[+b.dataset.i][1]();draw()}});
 function draw(){let h='';for(let y=0;y<7;y++)for(let x=0;x<5;x++)h+=`<rect data-x="${x}" data-y="${y}" x="${8+x*23}" y="${6+y*23}" width="21" height="21" rx="3" fill="${U[y][x]?'var(--ink)':'var(--pan)'}" stroke="var(--line)" style="cursor:pointer"/>`;$('#ocSv').innerHTML=h;
  const d=K.map(k=>{const a=toA(k);let s=0;for(let y=0;y<7;y++)for(let x=0;x<5;x++)s+=Math.abs(a[y][x]-U[y][x]);return [k,s]}).sort((a,b)=>a[1]-b[1]);
  $('#ocRes').innerHTML=`<table class="stack"><thead><tr><th>Etalon</th><th>Δ (rozdílných pixelů)</th></tr></thead><tbody>${d.map((r,i)=>`<tr><td>${i?'':'<b>'}${r[0]}${i?'':' ← vítěz</b>'}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table>`+(d[1][1]-d[0][1]<=1?'<p class="src">Rozdíl mezi prvním a druhým je malý – rozhodnutí je nejisté (tady by pomohl slovník nebo jiný příznak).</p>':'')}
 $('#ocSv').addEventListener('click',e=>{const r=e.target.closest('rect');if(r){U[+r.dataset.y][+r.dataset.x]^=1;draw()}});draw()}
/* ---------- EAN-13 ---------- */
if($('#eanSv')){const L=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'],G=['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111'],R=L.map(c=>[...c].map(b=>b==='0'?'1':'0').join(''));
 const PAR=['AAAAAA','AABABB','AABBAB','AABBBA','ABAABB','ABBAAB','ABBBAA','ABABAB','ABABBA','ABBABA'];
 const f=()=>{const s=$('#eanIn').value.replace(/\D/g,'');if(s.length<12){$('#eanOut').textContent='Zadej 12 číslic.';$('#eanSv').innerHTML='';return}const d=[...s.slice(0,12)].map(Number);
  const ev=d.filter((_,i)=>i%2===1).reduce((a,b)=>a+b,0),od=d.filter((_,i)=>i%2===0).reduce((a,b)=>a+b,0),sum=3*ev+od,K=(10-sum%10)%10;
  let txt=`sudé pozice ${ev} · 3 = ${3*ev}, liché ${od}, součet ${sum} → K = ${K}`;if(s.length>=13)txt+=Number(s[12])===K?' · 13. číslice sedí ✓':` · zadaná 13. číslice ${s[12]} je ŠPATNĚ`;$('#eanOut').textContent=txt;
  const all=[...d,K],p=PAR[all[0]];let bits='101';for(let i=1;i<=6;i++)bits+=(p[i-1]==='A'?L:G)[all[i]];bits+='01010';for(let i=7;i<=12;i++)bits+=R[all[i]];bits+='101';
  let h='',x=10;const guard=i=>i<3||(i>=45&&i<50)||i>=92;[...bits].forEach((b,i)=>{if(b==='1')h+=`<rect x="${x+i*2.2}" y="6" width="2.2" height="${guard(i)?70:62}" fill="var(--ink)"/>`});
  h+=`<text x="4" y="82" font-size="11" fill="var(--ink)">${all[0]}</text><text x="${10+3*2.2+46.2}" y="82" text-anchor="middle" font-size="11" fill="var(--ink)" letter-spacing="2">${all.slice(1,7).join('')}</text><text x="${10+50*2.2+46.2}" y="82" text-anchor="middle" font-size="11" fill="var(--ink)" letter-spacing="2">${all.slice(7).join('')}</text>`;
  $('#eanSv').innerHTML=h};on('eanIn',f);f()}
/* ---------- Section speed uncertainty ---------- */
if($('#sgPlot')){const V=S.ui.controls($('#sgCtl'),[{id:'v',label:'Rychlost',min:30,max:150,step:5,value:90,unit:'km/h',digits:3},{id:'ds',label:'Nejistota polohy Δs',min:0,max:5,step:.1,value:1,unit:'m',digits:2},{id:'dt',label:'Nejistota okamžiku Δt',min:0,max:.2,step:.01,value:.04,unit:'s',digits:2},{id:'s',label:'Délka úseku',min:50,max:5000,step:50,value:500,unit:'m',digits:4}],()=>draw());
 const P=S.plot($('#sgPlot'),{h:220,x:{label:'délka úseku s [m]',min:50,max:5000,ticks:[1000,2000,3000,4000]},y:{label:'Δv [km/h]',min:0},series:[]});const sig=1e-5;
 const dv=(s,v)=>{const t=s/v;return (V.ds/t+s/(t*t)*(V.dt+sig*t))*3.6};
 function draw(){const v=V.v/3.6,xs=S.linspace(50,5000,200),ys=xs.map(s=>dv(s,v)),cur=dv(V.s,v);
  P.update({h:220,x:{label:'délka úseku s [m]',min:50,max:5000,ticks:[1000,2000,3000,4000]},y:{label:'Δv [km/h]',min:0,max:Math.min(30,Math.max(...ys))*1.05},series:[{data:xs.map((s,i)=>[s,Math.min(ys[i],40)]),c:1}],marks:[{x:V.s,y:Math.min(cur,40),shape:'o',c:2}]});
  $('#sgOut').innerHTML=`úsek ${nv(V.s,0,{w:5})} m projede za ${nv(V.s/v,2,{w:6})} s · nejistota ±${nv(cur,2,{w:4})} km/h (${nv(100*cur/V.v,2,{w:5})} %)`}
 draw()}
/* ---------- Bottle axis ---------- */
if($('#dfCv')){const W=160,H=85,cv=$('#dfCv'),g=cv.getContext('2d');
 const V=S.ui.controls($('#dfCtl'),[{id:'a',label:'Naklonění',min:-12,max:12,step:1,value:5,unit:'°',digits:3},{id:'d',label:'Posun',min:-15,max:15,step:1,value:4,unit:'px',digits:3},{id:'n',label:'Šum',min:0,max:.15,step:.01,value:.04,digits:2},{id:'k',label:'Krok',min:4,max:20,step:1,value:10,unit:'px',digits:3}],()=>draw());
 function draw(){const a=V.a*Math.PI/180,c=Math.cos(a),s=Math.sin(a),cx=70,cy=42+V.d,r=rng(4),gg=gn(r);
  const im=IMG.make(W,H,(x,y)=>{const u=(x-cx)*c+(y-cy)*s,v=-(x-cx)*s+(y-cy)*c;let R=u<40?24:u<60?24-(u-40)*.7:10;let val=.92;
   if(u>-62&&u<88&&Math.abs(v)<R){val=Math.abs(v)>R-3?.22:.5}if(u>70&&u<74&&Math.abs(v)<11)val=.3;return val+V.n*gg()});
  const xmin=20,xmax=100,mask=[1,1,1,0,-1,-1,-1],pts=[];
  for(let x=xmin;x<=xmax;x+=V.k){let best=[-1e9,0],worst=[1e9,0];for(let y=3;y<H-3;y++){let sum=0;for(let j=-3;j<=3;j++)sum+=mask[j+3]*im.a[(y+j)*W+x];if(sum>best[0])best=[sum,y];if(sum<worst[0])worst=[sum,y]}
   pts.push([x,best[1],worst[1]])}
  const C=pts.map(p=>[p[0],(p[1]+p[2])/2]),n=C.length,mx=C.reduce((a,p)=>a+p[0],0)/n,my=C.reduce((a,p)=>a+p[1],0)/n;let sxy=0,sxx=0;C.forEach(p=>{sxy+=(p[0]-mx)*(p[1]-my);sxx+=(p[0]-mx)**2});const k=sxy/sxx,q=my-k*mx;
  IMG.draw(cv,im);const sc=cv.width/W,css=getComputedStyle(document.documentElement),red=S.color('red');
  g.strokeStyle='#36c3d1';g.lineWidth=1;g.setLineDash([3,3]);for(const x of [xmin,xmax]){g.beginPath();g.moveTo(x*sc,0);g.lineTo(x*sc,cv.height);g.stroke()}g.setLineDash([]);
  g.fillStyle='#3a9b4a';pts.forEach(p=>{g.fillRect(p[0]*sc-3,p[1]*sc-3,6,6);g.fillRect(p[0]*sc-3,p[2]*sc-3,6,6)});g.fillStyle=red;C.forEach(p=>{g.beginPath();g.arc(p[0]*sc,p[1]*sc,3,0,7);g.fill()});
  g.strokeStyle=red;g.lineWidth=2;g.beginPath();g.moveTo(0,q*sc);g.lineTo(cv.width,(k*W+q)*sc);g.stroke();
  $('#dfOut').innerHTML=`${nv(n,0,{w:2})} kroků · osa y = ${nv(k,3,{sign:true})}·x ${q<0?'−':'+'} ${nv(Math.abs(q),1,{w:5})} → úhel ${nv(Math.atan(k)*180/Math.PI,1,{sign:true,w:5})}° (skutečně ${nv(+V.a,0,{sign:true,w:3})}°)`}
 draw()}

/* ---------- Aliasing ---------- */
if($('#alPlot')){const V=S.ui.controls($('#alCtl'),[{id:'f',label:'Frekvence vzoru',min:.02,max:1.5,step:.01,value:.85,unit:'cyklu/px',digits:2}],()=>draw());
 const P=S.plot($('#alPlot'),{h:220,x:{label:'poloha [px]',min:0,max:24},y:{label:'jas [–]',min:-1.2,max:1.2},series:[]});
 function draw(){const f=V.f,k=Math.round(f),fa=f-k,xs=S.linspace(0,24,800),n=[...Array(25).keys()];
  P.update({h:220,legend:true,x:{label:'poloha [px]',min:0,max:24},y:{label:'jas [–]',min:-1.2,max:1.2},
   series:[{data:xs.map(x=>[x,Math.sin(2*Math.PI*f*x)]),c:3,thin:true,label:'skutečný vzor'},{data:xs.map(x=>[x,Math.sin(2*Math.PI*fa*x)]),c:1,dash:'dash',label:'co vidí kamera'}],
   marks:n.map(i=>({x:i,y:Math.sin(2*Math.PI*f*i),shape:'dot',c:2}))});
  $('#alOut').innerHTML=f<=.5?`f = ${nv(f,2)} cyklu/px ≤ 0,5 (Nyquist): vzorky vzor věrně zachytí.`:`f = ${nv(f,2)} > 0,5: aliasing – vzorky vypadají jako vzor s frekvencí ${nv(Math.abs(fa),2)} cyklu/px${fa<0?' (a obrácenou fází)':''}.`}
 draw()}
/* ---------- Manual convolution: 5×5 image, 3×3 mask, 3×3 (valid) result; one output cell explained ---------- */
if($('#cvGrid')){const MK={sh:[[-1,-2,-1],[0,0,0],[1,2,1]],sv:[[-1,0,1],[-2,0,2],[-1,0,1]],lap:[[0,1,0],[1,-4,1],[0,1,0]],avg:[[1,1,1],[1,1,1],[1,1,1]],gau:[[1,2,1],[2,4,2],[1,2,1]]},DV={avg:9,gau:16};
 const PRE={h:[[10,10,10,10,10],[10,10,20,10,10],[30,30,30,30,30],[60,60,70,60,60],[60,60,60,60,60]],v:[...Array(5)].map(()=>[10,10,40,80,80])};
 let F=PRE.h.map(r=>[...r]),sel=[1,1];
 const V=S.ui.controls($('#cvCtl'),[{id:'m',label:'Maska',value:'sh',options:[['sh','Sobel – horizontální hrana'],['sv','Sobel – vertikální hrana'],['lap','Laplacián h₄'],['avg','průměr (÷ 9)'],['gau','Gauss (÷ 16)']]},{id:'p',label:'Obraz',value:'h',options:[['h','vodorovná hrana (balíček)'],['v','svislá hrana'],['r','náhodný']]}],(v,id)=>{if(id==='p')F=PRE[v.p]?PRE[v.p].map(r=>[...r]):[...Array(5)].map(()=>[...Array(5)].map(()=>Math.round(Math.random()*25)*10));draw()});
 const m=v=>{const r=Math.round(v*100)/100;return String(r).replace('.',',').replace('-','−')};
 const tb=(A,o={})=>`<table class="cvt${o.out?' out':''}">${A.map((r,i)=>`<tr>${r.map((v,j)=>{const c=[o.win&&o.win(i,j)?'win':'',o.sel&&o.sel(i,j)?'sel':''].join(' ').trim();
  return `<td${c?` class="${c}"`:''}${o.out?` data-i="${i}" data-j="${j}" tabindex="0" role="button" aria-label="výsledek ${i+1},${j+1}"`:''}>${o.edit?`<input type="number" data-i="${i}" data-j="${j}" value="${v}" aria-label="pixel ${i+1},${j+1}">`:m(v)}</td>`}).join('')}</tr>`).join('')}</table>`;
 const res=(h,flip)=>[0,1,2].map(a=>[0,1,2].map(b=>{let t=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)t+=F[a+i][b+j]*(flip?h[2-i][2-j]:h[i][j]);return t/(DV[V.m]||1)}));
 function draw(){const h=MK[V.m],d=DV[V.m]||1,[a,b]=sel,C=res(h,false),K=res(h,true),P=[0,1,2].map(i=>[0,1,2].map(j=>F[a+i][b+j]*h[i][j]));
  const inWin=(i,j)=>i>=a&&i<a+3&&j>=b&&j<b+3;
  $('#cvGrid').innerHTML=`<div class="cvw"><div><b>obraz f (5 × 5)</b>${tb(F,{edit:true,win:inWin})}</div><div class="op">⊗</div><div><b>maska h${d>1?` (÷ ${d})`:''}</b>${tb(h)}</div><div class="op">=</div>
   <div><b>korelace (3 × 3)</b>${tb(C,{out:true,sel:(i,j)=>i===a&&j===b})}</div><div><b>konvoluce (3 × 3)</b>${tb(K,{sel:(i,j)=>i===a&&j===b})}</div></div>
   <div class="cvw"><div><b>součiny ve zvýrazněném okně</b>${tb(P,{win:()=>true})}</div></div>`;
  $('#cvGrid').querySelectorAll('input').forEach(e=>e.addEventListener('change',()=>{F[+e.dataset.i][+e.dataset.j]=+e.value||0;draw()}));
  $('#cvGrid').querySelectorAll('.out td').forEach(e=>{const go=()=>{sel=[+e.dataset.i,+e.dataset.j];draw()};e.addEventListener('click',go);e.addEventListener('keydown',x=>{if(x.key==='Enter'||x.key===' '){x.preventDefault();go()}})});
  const sum=P.flat().map(m).join(' + ').replace(/\+ −/g,'− ');
  $('#cvOut').innerHTML=`Pozice (${nv(a+1,0)}, ${nv(b+1,0)}) výsledku = okno řádků ${a+1}–${a+3} a sloupců ${b+1}–${b+3} obrazu: ${d>1?'(':''}${sum}${d>1?`) / ${d}`:''} = <b class="nv">${m(C[a][b])}</b>`+(C[a][b]!==K[a][b]?` · konvoluce (maska otočená o 180°) = <b class="nv">${m(K[a][b])}</b>`:' · konvoluce dá totéž (symetrická maska)')}
 draw()}
/* ---------- Histogram descriptors: draw h(q) with the mouse (16 levels), descriptors update live ---------- */
if($('#hdSv')){const L=16,HM=20,sv=$('#hdSv'),X0=34,X1=332,Y0=146,Y1=24,bw=(X1-X0)/L,yv=v=>Y0-(Y0-Y1)*v/HM;
 let h=[0,0,1,2,4,7,10,12,10,7,4,2,1,0,0,0],last=null;
 const PRE={one:()=>h.map((_,q)=>q===9?HM:0),uni:()=>h.map(()=>6),zero:()=>h.map(()=>0),
  gau:(m=7.5,sd=2.2,a=18)=>h.map((_,q)=>Math.round(a*Math.exp(-((q-m)**2)/(2*sd*sd)))),
  bi:(m1=4,m2=11,sd=1.4,a=16,b=11)=>h.map((_,q)=>Math.min(HM,Math.round(a*Math.exp(-((q-m1)**2)/(2*sd*sd))+b*Math.exp(-((q-m2)**2)/(2*sd*sd)))))};
 const rnd=()=>{const r=Math.random,k=Math.floor(r()*4);if(k===0)return PRE.gau(3+r()*9,.8+r()*3,8+r()*12);if(k===1)return PRE.bi(2+r()*4,9+r()*5,.8+r()*1.6,6+r()*14,6+r()*14);
  if(k===2)return h.map((_,q)=>Math.round(Math.max(0,(r()*.4+.8)*(q<4+r()*6?2+r()*4:12-q*.6))));return h.map((_,q)=>Math.min(HM,Math.round(HM*Math.exp(-q/(1+r()*4)))))};
 function draw(){const N=h.reduce((a,b)=>a+b,0),p=N?h.map(v=>v/N):h,m=N?p.reduce((a,v,q)=>a+q*v,0):0,con=N?p.reduce((a,v,q)=>a+(q-m)**2*v,0):0,en=N?p.reduce((a,v)=>a+v*v,0):0,et=N?-p.reduce((a,v)=>a+(v>0?v*Math.log2(v):0),0):0,sd=Math.sqrt(con);
  let t='';for(let v=0;v<=HM;v+=5)t+=`<line x1="${X0}" x2="${X1}" y1="${yv(v)}" y2="${yv(v)}" stroke="var(--line)" stroke-width="1"/><text x="${X0-5}" y="${yv(v)+4}" font-size="11" text-anchor="end" fill="var(--mut)">${v}</text>`;
  if(N){const xm=X0+(m+.5)*bw;t+=`<rect x="${Math.max(X0,xm-sd*bw)}" y="${Y1}" width="${Math.min(X1,xm+sd*bw)-Math.max(X0,xm-sd*bw)}" height="${Y0-Y1}" fill="var(--acc2)" opacity=".12"/>`}
  h.forEach((v,q)=>{t+=`<rect x="${X0+q*bw+1.5}" y="${yv(v)}" width="${bw-3}" height="${Y0-yv(v)}" rx="2" fill="var(--acc)" opacity=".85"/><text x="${X0+(q+.5)*bw}" y="${Y0+14}" font-size="10.5" text-anchor="middle" fill="var(--mut)">${q}</text>`});
  t+=`<line x1="${X0}" x2="${X1}" y1="${Y0}" y2="${Y0}" stroke="var(--ink)" stroke-width="1.2"/><text x="${X1}" y="${Y0+27}" font-size="11" text-anchor="end" fill="var(--mut)">jas q</text><text x="4" y="11" font-size="11" fill="var(--mut)">h(q)</text>`;
  if(N){const xm=X0+(m+.5)*bw;t+=`<line x1="${xm}" x2="${xm}" y1="${Y1}" y2="${Y0}" stroke="var(--acc2)" stroke-width="2" stroke-dasharray="4 3"/><text x="${xm+4}" y="${Y1+10}" font-size="11" font-weight="700" fill="var(--acc2)">průměr ± σ</text>`}
  sv.innerHTML=t;
  $('#hdOut').innerHTML=N?`N = ${nv(N,0,{w:3})} · průměr ${nv(m,2,{w:5})} · kontrast ${nv(con,2,{w:5})} · energie ${nv(en,3)} · entropie ${nv(et,2)} bit (max ${nv(Math.log2(L),0)})`:`N = ${nv(0,0,{w:3})} · histogram je prázdný – nakresli sloupce`}
 /* pointer → (bin, level); while the button is held, every bin between the last and the current one is set (drawing) */
 const at=e=>{const r=sv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*340,y=(e.clientY-r.top)/r.height*176;return [Math.max(0,Math.min(L-1,Math.floor((x-X0)/bw))),Math.max(0,Math.min(HM,Math.round((Y0-y)/(Y0-Y1)*HM)))]};
 const set=e=>{const [q,v]=at(e);if(last){const [q0,v0]=last,n=Math.abs(q-q0);for(let k=1;k<=n;k++){const qq=q0+Math.sign(q-q0)*k;h[qq]=Math.round(v0+(v-v0)*k/n)}}h[q]=v;last=[q,v];draw()};
 sv.addEventListener('pointerdown',e=>{e.preventDefault();sv.setPointerCapture(e.pointerId);last=null;set(e)});
 sv.addEventListener('pointermove',e=>{if(sv.hasPointerCapture(e.pointerId))set(e)});
 const up=e=>{last=null;if(sv.hasPointerCapture(e.pointerId))sv.releasePointerCapture(e.pointerId)};sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);
 $('#hdB').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;h=k==='rnd'?rnd():PRE[k]();draw()});
 draw()}
}
