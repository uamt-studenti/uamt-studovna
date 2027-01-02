/* MPC-ZPD. All questions refer to topics in Penzum znalostí v1.1. */
{
const {topics,sections,add,R,pick,sample,shuf,mtx,NU,TB,MT,M,OR,S,tfPool,DR,ltiFig} = Studovna.drill;
const chapters = {
  signaly:'Signál a jeho vlastnosti', rady:'Časové řady', konvoluce:'Konvoluce',
  korelace:'Korelace', fourier:'Fourierova transformace', spektrum:'Spektrální analýza',
  filtry:'Filtry', vlnky:'Vlnky a časově-frekvenční analýza',
  kresleni:'Čtení a kreslení'
};
topics(chapters);
sections({...chapters,
  cary:'Výšky čar', soucin:'Součet a součin', predfiltr:'Aliasing a předfiltr',
  'cteni-dft':'Čtení úplné DFT', 'zpet-do-casu':'Od spektra k průběhu',
  drift:'Potlačení driftu a šumu', 'volba-analyzy':'Pomalé kmity a rázy',
  baze:'Ortogonální báze', dvojice:'Fourierova řada a transformace', hilbert:'Hilbertova transformace',
  unik:'Spektrální únik', 'zesileni-okna':'Zesílení okna', doplneni:'Doplnění nulami',
  psd:'Výkonová spektrální hustota', welch:'Welchova metoda', 'rady-otacek':'Řádová analýza',
  'popis-filtru':'Popis filtru', 'skupinove-zpozdeni':'Skupinové zpoždění',
  'filtrace-obema-smery':'Filtrace oběma směry', bilinearni:'Bilineární transformace',
  vlnka:'Vlastnosti vlnky', 'cwt-dwt':'Spojitá a diskrétní vlnková transformace', reprezentace:'Časově-frekvenční reprezentace',
  deleni:'Dělení signálů', stacionarita:'Stacionarita a ergodicita', retezec:'Měřicí řetězec',
  energie:'Energie a výkon', vzorkovani:'Vzorkování a aliasing', rozklad:'Rozklad řady',
  modely:'Modely časových řad', regrese:'Regrese', statistika:'Popisná statistika', momenty:'Momenty',
  lti:'Systém LTI', 'vypocet-konvoluce':'Výpočet konvoluce', periodicka:'Periodická konvoluce',
  zpozdeni:'Zpoždění', kovariance:'Kovariance', autokorelace:'Autokorelace', pearson:'Pearsonův koeficient',
  dft:'Diskrétní Fourierova transformace', fft:'Rychlý výpočet DFT', okna:'Spektrální okna',
  modulace:'Modulace', kepstrum:'Kepstrum', 'fir-iir':'FIR a IIR', navrh:'Návrh filtru', stft:'Krátkodobá Fourierova transformace'
});

const group = topic => (anchor,weight,make) => add(topic,1,weight,anchor,make);
const int = (min,max) => min+R(max-min+1);
const power = (min,max) => 2**int(min,max);
const digits = x => String(+x.toFixed(3)).replace('.',',');
const vector = (name,a) => `\\[${name}=${mtx([a])}\\]`;
const cell = (v,tol=.005) => ({v,tol});
const table = (q,rows,expl) => TB(q,['Veličina','Hodnota'],rows.map(([label,value])=>[label,cell(value)]),expl);
// Several prompts may describe the same category. Use each answer only once per draw.
const match = (q,pairs,expl) => {
  const unique = new Map(shuf(pairs).map(pair => [pair[1], pair]));
  return MT(q,shuf([...unique.values()]).slice(0,4),expl);
};
const multiple = (q,yes,no,why) => M(q,yes,no,why,{n:5,minGood:2});
const sum = a => a.reduce((s,x)=>s+x,0);
const dot = (a,b) => sum(a.map((x,i)=>x*b[i]));
const samples = (n=3) => sample([2,3,4,5,6,7,8],n);

// 1. Sampling and signal properties
const signal = group('signaly');
signal('deleni',2,()=>match('Spoj popis s vlastností signálu.',[
  ['Čas nabývá pouze celočíselných indexů','diskrétní v čase'],
  ['Převodník zaokrouhluje na jednu z konečně mnoha úrovní','kvantovaný v amplitudě'],
  ['Celý průběh je přesně dán předpisem a známými parametry','deterministický'],
  ['Další vzorek má při dané historii nenulovou podmíněnou varianci','náhodný'],
  ['Existuje kladný posun, po kterém se celý průběh přesně opakuje','periodický']
],'Vzorkování určí okamžiky měření, kvantování úrovně. Předvídatelnost a opakování jsou další dvě samostatná hlediska.'));
signal('deleni',3,()=>{
  const [a,b]=sample([2,3,5,7],2),f=int(2,12);
  return NU(`Signál je součet sinusovek o frekvencích ${f*a} a ${f*b} Hz s amplitudami ${a} a ${b} V. Jaká je základní frekvence součtu?`,f,.01,'Hz',
    `Obě složky se musí vrátit do původní fáze. Největší společný dělitel ${f*a} a ${f*b} je ${f} Hz. Amplitudy periodu nemění.`);
});
signal('stacionarita',2,()=>multiple('Které vlastnosti vyžaduje slabá stacionarita reálného procesu?',[
  'Střední hodnota se časem nemění','Rozptyl je konečný','Autokovariance závisí jen na rozdílu časů','Rozptyl nezávisí na okamžiku měření'
],['Každá realizace je periodická','Průměr musí být nula','Vzorky jsou nezávislé','Rozdělení je normální'],
'Slabá stacionarita omezuje první dva momenty. Pro nulový posun dává autokovariance stále stejný rozptyl.'));
signal('stacionarita',2,()=>tfPool([
  ['Každá realizace je časově konstantní, ale její úroveň je náhodně +1 nebo −1 se stejnou pravděpodobností. Proces je ergodický ve střední hodnotě.',0,'Časový průměr je vždy +1 nebo −1, souborový průměr je nula.'],
  ['Proces s konečným rozptylem, jehož střední hodnota s časem roste, nemůže být slabě stacionární.',1,'Slabá stacionarita vyžaduje konstantní střední hodnotu.'],
  ['U procesu ergodického ve střední hodnotě lze střední hodnotu odhadovat časovým průměrem jediné dostatečně dlouhé realizace.',1,'Právě pro tuto charakteristiku se časový průměr v limitě shoduje se souborovým.'],
  ['Konstantní střední hodnota sama stačí ke slabé stacionaritě.',0,'Může se měnit rozptyl nebo závislost mezi vzorky vzdálenými o stejný čas.']
]));
signal('retezec',2,()=>OR(`Seřaď kroky digitalizace. Snímač dává analogové napětí úměrné ${pick(['tlaku','rychlosti','teplotě','síle'])}. Filtr je před převodníkem.`,
  ['Převod fyzikální veličiny na napětí','Analogová antialiasingová filtrace','Odběr vzorku napětí','Přiřazení nejbližší úrovně','Zápis čísla úrovně v binárním kódu'],
  'Vysoké frekvence je třeba potlačit už před odběrem vzorků. Vybraný vzorek se zaokrouhlí a zakóduje.'));
signal('retezec',3,()=>{
  const bits=int(8,12),range=pick([2,4,5,10]),levels=2**bits;
  return table(`Ideální rovnoměrný převodník má ${bits} bitů a rozsah od −${range} do +${range} V rozdělený do stejně širokých intervalů. Výstup reprezentuje střed intervalu. Urči parametry bez přebuzení.`,
    [['Počet intervalů',levels],['Šířka intervalu [mV]',2000*range/levels],['Největší absolutní chyba [mV]',1000*range/levels]],
    `Počet intervalů je \\(2^{${bits}}=${levels}\\). Rozpětí ${2*range*1000} mV vyděl počtem intervalů. Chyba je nejvýše polovina této šířky.`);
});
signal('energie',4,()=>{
  const a=samples(4),e=dot(a,a);
  return table(`Pro čtyři stejně vážené vzorky napětí ve voltech spočítej charakteristiky záznamu. Energii vyjádři diskrétním součtem bez periody vzorkování.${vector('u',a)}`,
    [['Energie záznamu',e],['Střední kvadrát',e/4],['Efektivní hodnota [V]',Math.sqrt(e/4)]],
    `Součet čtverců je ${a.map(x=>x*x).join(' + ')} = ${e}. Dělením čtyřmi vyjde ${digits(e/4)}, po odmocnění ${digits(Math.sqrt(e/4))} V.`);
});
signal('energie',3,()=>{
  const a=int(1,9),n=int(4,12),k=int(1,n-1);
  return NU(`V každé periodě ${n} vzorků má proud po ${k} vzorků hodnotu ${a} A a jindy je nulový. Jaký je střední výkon na odporu 1 Ω?`,a*a*k/n,.005,'W',
    `Během impulzu je výkon ${a*a} W. Podíl aktivní části periody je ${k}/${n}, takže průměr je ${digits(a*a*k/n)} W.`);
});
signal('energie',2,()=>tfPool([
  ['Nenulová sinusovka trvající neomezeně dlouho má konečnou celkovou energii.',0,'Každá perioda přidá stejnou kladnou energii.'],
  ['Konečný impulz s omezenou amplitudou má při průměrování přes stále delší interval nulový limitní výkon.',1,'Konečná energie se dělí délkou intervalu, která roste bez omezení.'],
  ['Změna znaménka všech reálných vzorků zachová energii i efektivní hodnotu.',1,'Obě veličiny vycházejí ze čtverců.'],
  ['Při zdvojnásobení všech nenulových vzorků napětí se střední výkon na stejném odporu zdvojnásobí.',0,'Výkon roste s druhou mocninou amplitudy, tedy čtyřikrát.']
]));
signal('vzorkovani',5,()=>{
  const fs=int(4,20)*100,alias=int(1,fs/20-1)*10,f=fs*int(1,3)+pick([-1,1])*alias;
  return NU(`Snímač kmitá na ${f} Hz. Měříš ${fs} vzorků za sekundu bez antialiasingového filtru. Na jaké frekvenci v základním pásmu se objeví tento tón?`,alias,.01,'Hz',
    `Nejbližší násobek vzorkovací frekvence je ${Math.round(f/fs)*fs} Hz. Absolutní rozdíl ${alias} Hz leží pod ${fs/2} Hz.`);
});
signal('vzorkovani',4,()=>{
  const rate=pick([2,4,5,8,10,20]),n=int(2,16)*100;
  return table(`Blok má ${n} vzorků při rychlosti ${rate} kHz. Rozliš interval bloku a vzdálenost mezi prvním a posledním vzorkem.`,
    [['Perioda vzorkování [µs]',1000/rate],['Délka bloku [ms]',n/rate],['Od prvního k poslednímu [ms]',(n-1)/rate]],
    `Za milisekundu připadá ${rate} vzorků. Blok pokryje ${n} period, ale mezi krajními vzorky je jen ${n-1} mezer.`);
});
signal('vzorkovani',3,()=>{
  const f=int(3,30)*10;
  return S(`Čidlo měří celé pásmo od nuly do ${f} Hz včetně. Která rychlost splní přísnou podmínku pro vzorkování bez překryvu spekter?`,
    `${2*f+int(1,8)*10} Hz`,[f,2*f,f/2,2*f-5,f+5].map(x=>`${x} Hz`),`Vzorkovací frekvence musí být větší než ${2*f} Hz. Při rovnosti mohou vzorky sinusovky s nevhodnou fází vyjít samé nuly.`);
});
signal('vzorkovani',2,()=>multiple('Co pomáhá zabránit aliasingu při digitalizaci širokopásmového signálu?',[
  'Analogová dolní propust před vzorkováním','Zvýšení vzorkovací frekvence nad dvojnásobek horní meze omezeného spektra','Rezerva pro přechodové pásmo analogového filtru'
],['Více bitů při stejné vzorkovací frekvenci','Doplnění nul za záznam','Výpočet delší FFT po převodu','Použití Hannova okna na odebrané vzorky'],
'Rozhoduje šířka spektra při odběru vzorků a vzdálenost jeho kopií. Už překryté příspěvky běžným zpracováním nerozlišíme.'));

// 2. Time series and moments
const series = group('rady');
series('rady',2,()=>match('Jaký druh řady poskytne měření?',[
  ['Teplota každé poledne','okamžiková'],['Spotřeba plynu za každý den','intervalová'],
  ['Týdenní klouzavý průměr teplot','odvozená'],['Stav nádrže v 8 hodin','okamžiková'],
  ['Počet vyrobených kusů za směnu','intervalová'],['První diference hladiny','odvozená']
],'Stav popisuje jediný okamžik. Spotřebu nebo výrobu sčítáme za interval. Zpracováním původní řady získáme řadu odvozenou.'));
series('rozklad',2,()=>match('Přiřaď složku aditivního rozkladu.',[
  ['Pomalý růst odporu vlivem stárnutí','trend'],['Pravidelný denní cyklus osvětlení','periodická složka'],
  ['Nevysvětlený náhodný šum','reziduum'],['Pravidelný týdenní rytmus odběru','periodická složka'],
  ['Dlouhodobý pokles kapacity baterie','trend']
],'Trend vystihuje dlouhodobý vývoj, cyklus se vrací po periodě a zbytek tvoří reziduum.'));
series('rozklad',4,()=>{
  const t=int(10,25),p=pick([-5,-4,4,5]),r=pick([-2,-1,1,2]),y=t+p+r;
  return table(`Aditivní model dává trend ${t} a periodický příspěvek ${p}. Pozorování je ${y}. Urči odhad bez šumu a reziduum měření.`,
    [['Odhad',t+p],['Reziduum',r]],`Sečti trend a periodickou složku. Od měření odečti odhad, tedy ${y} − ${t+p} = ${r}.`);
});
series('modely',2,()=>match('Které označení patří k popisu modelu časové řady?',[
  ['Minulé hodnoty řady a nová inovace','AR'],['Současná i minulé inovace bez autoregrese','MA'],
  ['Autoregrese i klouzavé průměry inovací','ARMA'],['Integrační část modelu','I']
],'AR pracuje s historií řady, MA s historií náhodných inovací. Integrovanou řadu před modelováním diferencujeme.'));
series('modely',3,()=>{
  const a=pick([.2,.3,.4,.5,.6]),[x,y]=samples(2);
  return NU(`Model AR prvního řádu bez konstanty má koeficient ${digits(a)}. Poslední dvě hodnoty od starší jsou ${x} a ${y}. Jaká je předpověď na další krok při nulové očekávané inovaci?`,a*y,.005,'',
    `První řád využije jen poslední pozorování. Odhad je ${digits(a)} · ${y} = ${digits(a*y)}.`);
});
series('regrese',4,()=>{
  const [a,b,c]=samples(),k=(c-a)/2,d=(a+b+c)/3-k;
  return table(`Pro časy 0, 1, 2 s prolož výšky v metrech přímkou metodou nejmenších čtverců se stejnými váhami.${vector('y',[a,b,c])}`,
    [['Směrnice [m/s]',k],['Výška v čase 0 podle modelu [m]',d]],
    `Odchylky časů od průměru jsou −1, 0, 1. Směrnice je (${c} − ${a})/2 = ${digits(k)}. Přímka prochází těžištěm, proto od průměru výšek odečti směrnici krát 1 s.`);
});
series('regrese',3,()=>{
  const a=samples(),b=samples(),e=a.map((v,i)=>v+b[i]);
  return NU(`Vypočti součet čtverců reziduí pro měření y a předpověď p ve stejných časech.${vector('y',e)}${vector('p',a)}`,dot(b,b),.01,'',
    `Rozdíly jsou ${b.join(', ')}. Sečti jejich čtverce bez dělení počtem bodů, vyjde ${dot(b,b)}.`);
});
series('statistika',2,()=>match('Urči, co tato statistika charakterizuje.',[
  ['Medián','polohu'],['Modus','polohu'],['Směrodatná odchylka','variabilitu'],['Rozpětí','variabilitu'],
  ['Šikmost','nesouměrnost'],['Špičatost','tvar přes čtvrtý normovaný moment']
],'Poloha popisuje typickou hodnotu, variabilita rozptýlení. Třetí a čtvrtý normovaný centrální moment zachycují tvar.'));
series('statistika',4,()=>{
  const a=sample([...samples(4),int(15,35)],5),b=[...a].sort((x,y)=>x-y);
  return table(`V souboru měření je jedna extrémní hodnota. Zahrň ji do všech tří charakteristik.${vector('x',a)}`,
    [['Průměr',sum(a)/5],['Medián',b[2]],['Rozpětí',b[4]-b[0]]],
    `Seřazené hodnoty jsou ${b.join(', ')}. Prostřední je medián, rozdíl krajních je rozpětí. Průměr je ${sum(a)}/5.`);
});
series('statistika',3,()=>{
  const [a,b,c,d]=samples(4);
  return NU(`První skupina má ${a} měření s průměrem ${b} V, druhá ${c} měření s průměrem ${d} V. Jaký je průměr všech měření?`,(a*b+c*d)/(a+c),.005,'V',
    `Každý průměr násob počtem měření ve skupině. Celkem (${a*b} + ${c*d}) / ${a+c} = ${digits((a*b+c*d)/(a+c))} V.`);
});
series('momenty',4,()=>{
  const [a,b]=samples(2),u=(a+b)/2,m=(a*a+b*b)/2;
  return table(`Náhodná veličina nabývá hodnot ${a} a ${b} se stejnou pravděpodobností. Urči její momenty.`,
    [['Střední hodnota',u],['Obecný moment 2. řádu',m],['Rozptyl',m-u*u]],
    `Zprůměruj hodnoty a poté jejich čtverce. Rozptyl je rozdíl druhého obecného momentu a čtverce průměru, tedy ${digits(m)} − ${digits(u*u)}.`);
});
series('momenty',2,()=>match('Přiřaď význam momentu pro veličinu s konečnými momenty a kladným rozptylem.',[
  ['První obecný','střední hodnota'],['První centrální','vždy nula'],['Druhý centrální','rozptyl'],
  ['Třetí normovaný centrální','šikmost'],['Čtvrtý normovaný centrální','špičatost bez odečtení tří']
],'Centrální momenty používají odchylky od průměru. Při normování je dělíme příslušnou mocninou směrodatné odchylky.'));
series('momenty',3,()=>{
  const [a,b,u,d]=samples(4);
  return table(`Snímač má výstup \\(Y=${a}X+${b}\\). Vstup má střední hodnotu ${u} a směrodatnou odchylku ${d}.`,
    [['Střední hodnota Y',a*u+b],['Rozptyl Y',(a*d)**2]],
    `Průměr se změní na ${a} · ${u} + ${b}. Posun nemění odchylky, jejich nová směrodatná odchylka je ${a*d}, rozptyl ${(a*d)**2}.`);
});

// 3. Convolution
const conv=group('konvoluce');
conv('lti',2,()=>multiple('Která tvrzení platí pro diskrétní LTI systém s nulovým počátečním stavem?',
  ['Posun vstupu posune výstup stejně','Součet vstupů dá součet výstupů','Nulový vstup dá nulový výstup','Impulzní odezva určuje odezvu na konečnou posloupnost'],
  ['Je vždy stabilní','Je vždy kauzální','Nemůže obsahovat zpoždění','Musí mít konečnou impulzní odezvu'],
  'Linearita dovoluje sčítat a škálovat odezvy, časová invariance je posouvat. Stabilita i kauzalita jsou další samostatné požadavky.'));
conv('lti',3,()=>{
  const [a,b,c,d]=samples(4);
  return NU(`LTI systém má v témže okamžiku odezvu ${a} na vstup x a ${b} na vstup u. Jaká bude odezva na \\(${c}x+${d}u\\)?`,a*c+b*d,.01,'',`Ze superpozice vyjde ${c} · ${a} + ${d} · ${b} = ${a*c+b*d}.`);
});
conv('lti',3,()=>{
  const [d,a,b]=samples();
  return table(`Impulzní odezva LTI systému vrcholí jediným maximem ${a} v indexu ${d}. Na vstupu je jediný impulz výšky ${b} v indexu ${a}.`,
    [['Index maxima výstupu',d+a],['Velikost maxima',a*b]],`Posun přičti k indexu ${d}, amplitudou ${b} násob původní maximum ${a}.`);
});
conv('vypocet-konvoluce',4,()=>{
  const [a,b,c,d]=samples(4);
  return table(`Urči lineární konvoluci od indexu 0. Mimo zadání jsou nuly.${vector('x',[a,b])}${vector('h',[c,d])}`,
    [['y[0]',a*c],['y[1]',a*d+b*c],['y[2]',b*d]],`Na krajích dostaneš ${a} · ${c} a ${b} · ${d}. Uprostřed se sčítají křížové součiny ${a*d} + ${b*c}.`);
});
conv('vypocet-konvoluce',4,()=>{
  const n=int(5,30),m=int(3,14),i=int(-4,-1),j=int(5,10);
  return table(`První posloupnost má délku ${n} s počátkem ${i}, druhá délku ${m} s počátkem ${j}. Krajní vzorky jsou nenulové. Urči rozsah lineární konvoluce.`,
    [['První index',i+j],['Délka',n+m-1],['Poslední index',i+j+n+m-2]],
    `První index je součet počátků ${i+j}. Délka je ${n} + ${m} − 1. K prvnímu indexu pak přičti délku zmenšenou o jedna.`);
});
conv('vypocet-konvoluce',3,()=>{
  const n=int(6,14),m=int(2,5),a=int(2,7);
  return NU(`Obdélník délky ${n} a výšky ${a} konvolvuješ s obdélníkem délky ${m} a výšky 1. V kolika vzorcích dosahuje lineární konvoluce maxima?`,n-m+1,.01,'',
    `Kratší úsek se celý vejde do delšího od posunu 0 do ${n-m} včetně. Výška určuje hodnotu maxima, nikoli délku plošiny.`);
});
conv('konvoluce',2,()=>match('Rozpoznej vlastnost lineární konvoluce konečných posloupností.',[
  ['Záměna pořadí dvou vstupů','komutativita'],['Změna uzávorkování kaskády','asociativita'],['Roznásobení přes součet','distributivita'],['Konvoluce s jednotkovým impulzem v nule','identita']
],'V kaskádě LTI lze měnit pořadí i seskupení filtrů, v paralelních větvích se odezvy sčítají. Impulz v nule signál zachová.'));
conv('periodicka',4,()=>{
  const a=int(10,55),b=int(5,25),n=a+b-1,f=2**Math.ceil(Math.log2(n));
  return table(`Dvě posloupnosti délek ${a} a ${b} chceš lineárně konvolvovat jediným součinem spekter. Pro oba vstupy použiješ stejnou délku DFT.`,
    [['Nejmenší bezpečná délka DFT',n],['Nejmenší vyhovující mocnina dvou',f],['Nuly přidané k prvnímu vstupu pro tuto mocninu',f-a]],
    `Potřebuješ nejméně ${a} + ${b} − 1 = ${n} bodů. Zaokrouhli nahoru na mocninu dvou a odečti ${a}.`);
});
conv('periodicka',4,()=>{
  const [a,b,c,d]=samples(4);
  return table(`Urči jednu periodu dvoubodové kruhové konvoluce od indexu 0.${vector('x',[a,b])}${vector('h',[c,d])}`,
    [['y[0]',a*c+b*d],['y[1]',a*d+b*c]],`Poslední člen lineární konvoluce se přičte k prvnímu. Vyjde ${a*c} + ${b*d} a ${a*d} + ${b*c}.`);
});
conv('periodicka',3,()=>{
  const n=int(5,18),a=int(2,n-1),b=int(n-a,n-1);
  return NU(`Dvě periodické posloupnosti mají každá jediný jednotkový impulz za periodu délky ${n}, v indexech ${a} a ${b}. V jakém indexu od 0 do ${n-1} bude impulz jejich kruhové konvoluce?`,a+b-n,.01,'',`Indexy sečti modulo délka periody. Zbytek po dělení ${a+b} číslem ${n} je ${a+b-n}.`);
});
conv('periodicka',2,()=>OR(`Seřaď výpočet lineární konvoluce posloupností délek ${int(6,19)} a ${int(4,9)} pomocí DFT.`,
  ['Určit délku lineárního výsledku','Doplnit oba vstupy nulami na tuto délku','Vypočítat obě DFT','Vynásobit odpovídající komplexní koeficienty','Provést inverzní DFT'],
  'Doplnění před transformací brání kruhovému překryvu. Násobení ve spektru odpovídá konvoluci v čase.'));
conv('periodicka',3,()=>{
  const [a,b,c,d]=samples(4);
  return table(`Pro větve DFT se stejným indexem platí \\(X=${a}+${b}j\\) a \\(H=${c}+${d}j\\). Jaký je koeficient spektra kruhové konvoluce při neškálované přímé DFT?`,
    [['Reálná část',a*c-b*d],['Imaginární část',a*d+b*c]],`Násob komplexně. Reálná část je ${a*c} − ${b*d}, imaginární ${a*d} + ${b*c}.`);
});

// 4. Positive lag pairs x[n] with y[n+k].
const corr=group('korelace');
corr('korelace',2,()=>match('Zvol vhodnou charakteristiku dvou reálných procesů.',[
  ['Jeden proces se svou posunutou kopií bez centrování','autokorelace'],['Dva odlišné procesy bez centrování','vzájemná korelace'],
  ['Jeden proces po odečtení střední hodnoty se svou kopií','autokovariance'],['Dva procesy po odečtení jejich středních hodnot','vzájemná kovariance']
],'Předpona auto označuje jediný proces. Kovariance používá odchylky od středních hodnot.'));
corr('zpozdeni',4,()=>{
  const n=int(4,16),m=int(5,19);
  return table(`Posloupnosti x a y mají délky ${n} a ${m} a začínají v nule. U součtu součinů x[n] a y[n+k] urči všechny posuny k s alespoň jednou společnou dvojicí.`,
    [['Nejmenší k',1-n],['Největší k',m-1],['Počet posunů',m+n-1]],`Poslední x páruj s prvním y pro k = ${1-n}. První x páruj s posledním y pro k = ${m-1}. Oba krajní posuny se počítají.`);
});
corr('zpozdeni',4,()=>{
  const [a,b,c]=samples(),[d,e,f]=samples();
  return table(`Sečti součiny x[n] a y[n+k] bez normování. Obě řady začínají v nule a mimo rozsah jsou nulové.${vector('x',[a,b,c])}${vector('y',[d,e,f])}`,
    [['k = −1',b*d+c*e],['k = 0',a*d+b*e+c*f],['k = 1',a*e+b*f]],
    `Při −1 sčítáš ${b*d} + ${c*e}, v nule ${a*d} + ${b*e} + ${c*f}, při +1 pak ${a*e} + ${b*f}.`);
});
corr('zpozdeni',4,()=>{
  const [a,b]=samples(2),fs=int(2,20);
  return table(`Tentýž impulz přišel k čidlu x ve vzorku ${a} a k čidlu y ve vzorku ${b}. Obě vzorkují při ${fs} kHz. Kladné k páruje x[n] s pozdějším y[n+k].`,
    [['Posun maxima k',b-a],['Časový posun [ms]',(b-a)/fs]],`K prvnímu indexu přičti k tak, aby vyšel druhý. Rozdíl ${b-a} vyděl počtem vzorků za milisekundu, tedy ${fs}.`);
});
corr('autokorelace',4,()=>{
  const [a,b,c]=samples();
  return table(`Najdi nenormovanou autokorelaci reálné posloupnosti s nulami za oběma konci.${vector('x',[a,b,c])}`,
    [['R[0]',a*a+b*b+c*c],['R[1]',a*b+b*c],['R[−2]',a*c]],`V nule sečti čtverce. Sousední dvojice dají ${a*b} + ${b*c}. Pro posun −2 zbývá jen ${a} · ${c}.`);
});
corr('autokorelace',3,()=>{
  const fs=int(2,16)*1000,n=int(5,40);
  return NU(`Autokorelace periodického signálu má stejně vysoká maxima v posunech 0, ${n}, ${2*n} a dále vždy po ${n} vzorcích. Při ${fs} Hz vzorkování urči základní frekvenci.`,fs/n,.005,'Hz',`Perioda odpovídá nejmenšímu kladnému opakování. Převrácená hodnota ${n}/${fs} s dává ${digits(fs/n)} Hz.`);
});
corr('autokorelace',2,()=>multiple('Co platí pro nenormovanou autokorelaci konečné nenulové reálné posloupnosti s nulami mimo záznam?',
  ['Je sudá','V nule se rovná energii','V nule má maximum','Pro dost velký posun je nulová'],
  ['Je lichá','Vždy leží mezi −1 a 1','Musí být všude nezáporná','Změní znaménko při změně znaménka všech vzorků'],
  'Výměna dvojice vzorků nemění součin. Při úplném překrytí se sečtou čtverce, žádný posun tento součet nepřekoná.'));
corr('kovariance',4,()=>{
  const [a,b,c]=samples(),r=a*b+c;
  return NU(`Střední hodnoty X a Y jsou ${a} a ${b}. Střední hodnota jejich součinu je ${r}. Jaká je kovariance?`,c,.005,'',`Od smíšeného momentu odečti součin průměrů. ${r} − ${a*b} = ${c}.`);
});
corr('kovariance',3,()=>{
  const [a,b]=samples(2);
  return table(`Signál má střední hodnotu ${a} a směrodatnou odchylku ${b}. Použij definice přes střední hodnoty součinů.`,
    [['Autokovariance v nule',b*b],['Autokorelace v nule',b*b+a*a]],`V nule je autokovariance rovna rozptylu ${b*b}. Přičtením čtverce průměru ${a*a} získáš střední kvadrát.`);
});
corr('pearson',4,()=>{
  const [a,b]=samples(2),r=pick([-.8,-.4,.2,.6]),c=a*b*r;
  return NU(`Rozptyly jsou ${a*a} a ${b*b}, kovariance ${digits(c)}. Jaký je Pearsonův koeficient?`,r,.005,'',`Dělíš součinem směrodatných odchylek, tedy ${digits(c)} / (${a} · ${b}) = ${digits(r)}.`);
});
corr('pearson',2,()=>tfPool([
  ['Nulový Pearsonův koeficient vždy dokazuje nezávislost.',0,'Může přetrvat nelineární závislost.'],
  ['Silná korelace dvou řad sama určuje směr příčiny.',0,'Společným zdrojem může být třetí veličina.'],
  ['Přičtení konstanty ke všem hodnotám jedné řady zachová definovaný Pearsonův koeficient.',1,'Při centrování se posun odečte.'],
  ['U konstantní řady nelze Pearsonův koeficient vypočítat.',1,'Ve jmenovateli by byla nulová směrodatná odchylka.']
]));
corr('pearson',3,()=>{
  const a=pick([-4,-3,-2,2,3,4]),b=int(1,20);
  return NU(`Pro nekonstantní data platí přesně \\(Y=${a}X+${b}\\). Urči Pearsonův koeficient.`,Math.sign(a),.001,'',`Přímka bez rozptylu kolem ní znamená absolutní hodnotu 1. Směrnice ${a} určuje znaménko, posun ${b} se při centrování zruší.`);
});

// 5. Fourier analysis
const ft=group('fourier');
ft('baze',3,()=>{
  const [a,b]=samples(2);
  return NU(`Doplň reálné číslo t tak, aby dvojice vektorů byla ortogonální.${vector('u',[a,b])}${vector('v',[b,'t'])}`,-a,.005,'',`Skalární součin musí být nulový. Z ${a*b} + ${b} · t = 0 plyne t = −${a}.`);
});
ft('baze',2,()=>multiple('Co platí pro ortonormální bázi reálného euklidovského prostoru?',
  ['Různé bázové vektory mají nulový skalární součin','Každý bázový vektor má jednotkovou délku','Souřadnice získáš skalárními součiny s bázovými vektory','Vektory jsou lineárně nezávislé'],
  ['Všechny složky vektorů musí být kladné','Každý vektor je kolmý sám na sebe','Báze musí obsahovat nulový vektor'],
  'Ortogonalita oddělí příspěvky jednotlivých směrů. Jednotková norma zajistí správné měřítko projekcí.'));
ft('fourier',2,()=>match('Přiřaď metodu k úloze.',[
  ['Rozklad spojitého periodického signálu na harmonické','Fourierova řada'],['Spojité spektrum integrabilního pulzu','spojitá Fourierova transformace'],
  ['Převod N vzorků na N komplexních koeficientů','DFT'],['Rozklad do reálné kosinové báze','DCT'],['Kvadraturní složka analytického signálu','Hilbertova transformace']
],'Rozhoduje spojitost a periodicita dat i zvolená báze. Hilbertova transformace vytváří fázově posunutou složku.'));
ft('dft',4,()=>{
  const n=power(5,10),s=int(2,20),k=int(1,n/2-1);
  return table(`Záznam má ${n} vzorků při vzorkování ${n*s} Hz. U neprohozené DFT od indexu 0 najdi frekvenci binu ${k} a index jeho protějšku pro reálná data.`,
    [['Krok [Hz]',s],['Frekvence [Hz]',s*k],['Index protějšku',n-k]],`Krok je ${n*s}/${n} Hz. Násob indexem ${k}. Protějšek má index ${n} − ${k}.`);
});
ft('dft',4,()=>{
  const [a,b,c,d]=samples(4);
  return table(`Spočítej stejnosměrnou a Nyquistovu složku čtyřbodové neškálované DFT od nuly.${vector('x',[a,b,c,d])}`,
    [['X[0]',a+b+c+d],['X[2]',a-b+c-d]],`V nule všechno sečti. Pro polovinu vzorkovací frekvence se střídají znaménka, tedy ${a} − ${b} + ${c} − ${d}.`);
});
ft('dft',4,()=>{
  const n=power(4,9),[a,b]=samples(2);
  return table(`Neškálovaná DFT ${n} reálných vzorků má X[0] = ${a*n} a velikost X[3] je ${b*n/2}. Tón leží přesně v binu. Urči jednostranné amplitudy bez okna navíc.`,
    [['Stejnosměrná složka',a],['Amplituda tónu',b]],`Obě hodnoty děl ${n}. Jen bin 3 má samostatný protějšek, proto jeho podíl vynásob dvěma.`);
});
ft('dft',3,()=>{
  const n=power(5,10),k=int(1,14),[a,b]=samples(2);
  return table(`DFT reálné posloupnosti délky ${n} obsahuje \\(X[${k}]=${a}+${b}j\\). Doplň koeficient v binu ${n-k}.`,
    [['Reálná část',a],['Imaginární část',-b]],'Komplexní sdružení zachová reálnou část a obrátí znaménko imaginární části.');
});
ft('dvojice',3,()=>{
  const f=int(3,25),a=int(2,15);
  return table(`Pro kosinus s nulovou fází, amplitudou ${a} V a frekvencí ${f} Hz urči zápornou frekvenci a váhu jejího impulzu ve dvoustranném spektru s osou v Hz.`,
    [['Frekvence [Hz]',-f],['Váha',a/2]],`Kosinus tvoří dvojice komplexních exponenciál na ±${f} Hz. Každé náleží polovina amplitudy, tedy ${digits(a/2)}.`);
});
ft('fft',4,()=>{
  const m=int(3,13),n=2**m;
  return table(`Urči počet stupňů a celkový počet motýlků v úplné komplexní radix-2 FFT délky ${n}.`,
    [['Stupně',m],['Motýlky ve všech stupních',m*n/2]],`Délka je dvě na ${m}. V každém stupni se zpracuje ${n/2} dvojic, celkem ${m*n/2}.`);
});
ft('fft',4,()=>{
  const [a,b]=samples(2);
  return table(`Motýlek DIT dostane a = ${a}, b = ${b} a rotační faktor −1. Doplň horní výstup se součtem a dolní s rozdílem.`,
    [['Horní',a-b],['Dolní',a+b]],`Nejprve otoč druhý vstup na −${b}. Poté ho přičti k ${a} a ve druhé větvi jej odečti.`);
});
ft('fft',2,()=>tfPool([
  ['Radix-2 DIT dělí vstup podle sudých a lichých indexů.',1,'Jde o rozklad v čase.'],
  ['DIF vynásobí rotačním faktorem rozdílovou větev po odečtení.',1,'U DIF vzniká nejprve součet a rozdíl.'],
  ['FFT dává pro stejný vstup a normalizaci zásadně jiné spektrum než DFT.',0,'FFT je rychlý algoritmus pro výpočet DFT.'],
  ['FFT délky N doplní měření o nové časové vzorky.',0,'Algoritmus jen účelně sdílí mezivýsledky.']
]));
ft('hilbert',3,()=>{
  const [a,b]=samples(2);
  return NU(`Okamžitá hodnota signálu je ${a} V a hodnota jeho Hilbertovy transformace −${b} V. Kolik ukazuje obálka z analytického signálu?`,Math.hypot(a,b),.005,'V',
    `Modul komplexního čísla je odmocnina ze součtu čtverců ${a*a} + ${b*b}, tedy ${digits(Math.hypot(a,b))} V.`);
});
ft('hilbert',2,()=>match('Přiřaď operaci nad analytickým signálem.',[
  ['Reálná část','původní signál'],['Imaginární část','Hilbertova transformace'],['Modul','obálka'],
  ['Argument mimo nuly','okamžitá fáze modulo celá otočení'],['Derivace rozbalené fáze podle času','okamžitá úhlová frekvence']
],'Analytický signál kombinuje původní průběh a jeho kvadraturní složku. Délka komplexního vektoru dává obálku, úhel fázi.'));

// 6. Practical spectrum estimation
const spec=group('spektrum');
spec('unik',4,()=>{
  const k=int(4,40),s=pick([4,8,12,16]),f=k*s+s/4;
  return table(`Kosinus ${f} Hz sleduješ v bloku 256 vzorků při ${256*s} Hz bez doplnění nulami. Urči počet period v bloku a vzdálenost tónu od nejbližšího binu.`,
    [['Počet period',f/s],['Rozdíl [Hz]',s/4]],`Krok je ${s} Hz. Podíl ${f}/${s} není celé číslo. Tón leží čtvrt kroku od binu ${k}.`);
});
spec('okna',2,()=>match('Přiřaď jev ve spektru.',[
  ['Energie samostatného tónu se rozlije do okolí','spektrální únik'],['Čára mezi biny má podhodnocenou amplitudu při odečtu z nejbližšího binu','scalloping loss'],
  ['Hustší síť frekvencí bez dalších měření','doplnění nulami'],['Potlačení okrajů záznamu váhováním','okénkování'],['Překryv kopií spektra při vzorkování','aliasing']
],'Konečný výřez určuje tvar čáry, poloha rastru ovlivňuje odečet. Aliasing vzniká již při vzorkování.'));
spec('okna',2,()=>multiple('Které vlastnosti frekvenční odezvy okna posuzuješ pro rozlišení blízkých tónů a omezení úniku?',
  ['Šířka hlavního laloku','Úroveň nejvyššího postranního laloku','Rychlost poklesu postranních laloků'],
  ['Bitová hloubka převodníku','Počet kanálů snímače','Počet stupňů použité FFT','Velikost stejnosměrné složky měření'],
  'Šířka rozhoduje o rozlišení sousedních čar. Postranní laloky mohou zakrýt slabý tón.'));
spec('zesileni-okna',4,()=>{
  const n=power(5,10),a=int(1,10);
  return NU(`Periodické Hannovo okno délky ${n} má součet vah ${n/2}. Přesně v binu 5 leží izolovaný kosinus s velikostí neškálované DFT ${a*n/4}. Urči jeho amplitudu.`,a,.005,'',
    `Zdvojenou velikost ${a*n/2} vyděl součtem vah ${n/2}, ne délkou bloku. Výsledek je ${a}.`);
});
spec('doplneni',4,()=>{
  const n=power(5,10),s=int(2,10),k=power(1,3);
  return table(`Při vzorkování ${n*s} Hz změříš ${n} hodnot a doplníš nuly na délku ${k*n}. Urči kroky frekvenční mřížky před doplněním a po něm.`,
    [['Původní [Hz]',s],['Po doplnění [Hz]',s/k]],`Vzorkovací frekvenci děl nejprve ${n}, poté ${k*n}. Mřížka zhoustne ${k}krát, délka měření se nezmění.`);
});
spec('doplneni',2,()=>tfPool([
  ['Samotné přidání nul za blok zúží hlavní lalok použitého okna v Hz.',0,'Tvar laloku určuje původní váhovaný úsek.'],
  ['Doplnění nul může zpřesnit odečet polohy vrcholu z diskrétní mřížky.',1,'Získáme více hodnot stejného spojitého spektra výřezu.'],
  ['Delší měření při stejném vzorkování a typu okna zpravidla zlepší rozlišení stacionárních tónů.',1,'Delší časové okno zúží hlavní lalok v Hz.'],
  ['Doplnění nul odstraní aliasing vzniklý před výpočtem DFT.',0,'Při aliasingu se složky smísily už ve vzorcích.']
]));
spec('psd',4,()=>{
  const s=int(2,10),p=int(1,12),n=int(3,8);
  return NU(`V pásmu je ${n} celých binů jednostranné PSD, každý o šířce ${s} Hz s hodnotou ${p} mV²/Hz. Jaká je efektivní hodnota napětí v tomto pásmu?`,Math.sqrt(s*n*p),.005,'mV',
    `Součet hustot násob šířkou binu. Střední kvadrát je ${s*n*p} mV², jeho odmocnina ${digits(Math.sqrt(s*n*p))} mV.`);
});
spec('welch',2,()=>OR(`Seřaď odhad PSD Welchovou metodou pro záznam délky ${power(9,13)} vzorků a poloviční překryv.`,
  ['Vybrat překrývající se úseky','Vynásobit každý úsek oknem','Spočítat DFT úseků','Vytvořit správně škálované čtverce velikostí','Zprůměrovat dílčí odhady PSD'],
  'Průměrují se výkonové odhady. Při průměrování komplexních koeficientů by se mohly různé fáze rušit.'));
spec('modulace',4,()=>{
  const c=int(4,20)*100,m=int(1,15)*10;
  return table(`Nosná ${c} Hz je amplitudově modulována sinusovkou ${m} Hz. Najdi obě postranní čáry v kladné části spektra.`,
    [['Dolní [Hz]',c-m],['Horní [Hz]',c+m]],`Součin kosinusů vytvoří rozdílovou a součtovou frekvenci, tedy ${c} ± ${m} Hz.`);
});
spec('modulace',2,()=>match('Přiřaď operaci ke zpracování signálu.',[
  ['Mění amplitudu nosné','AM'],['Mění okamžitou frekvenci podle zprávy','FM'],['Mění fázi úměrně zprávě','PM'],
  ['Sleduje velikost analytického signálu','detekce obálky'],['Sleduje úhel analytického signálu','odhad okamžité fáze']
],'AM mění délku komplexního vektoru. PM mění jeho úhel a FM rychlost jeho otáčení.'));
spec('kepstrum',3,()=>{
  const n=int(2,18),fs=pick([2,4,8,16]);
  return table(`V reálném kepstru je vrchol v indexu ${n*fs} při vzorkování ${fs} kHz. Odpovídá pravidelnému rozestupu harmonických. Urči periodu a rozestup.`,
    [['Perioda [ms]',n],['Rozestup [Hz]',1000/n]],`Podíl indexu a počtu vzorků za milisekundu dává ${n} ms. Rozestup je 1000 / ${n} Hz.`);
});
spec('kepstrum',2,()=>OR(`Seřaď výpočet reálného kepstra pro ${power(6,12)} bodů s nenulovým spektrem ve všech binech.`,
  ['Vypočítat komplexní DFT','Vzít moduly koeficientů','Logaritmovat moduly','Provést zpětnou DFT logaritmů'],
  'Logaritmus převádí součiny velikostí na součty. Zpětná transformace odhalí opakování ve spektru.'));
spec('rady-otacek',4,()=>{
  const f=int(10,55),o=int(2,9);
  return NU(`Při ${60*f} otáčkách za minutu měříš tón ${o*f} Hz. Jakému řádu otáček odpovídá?`,o,.005,'',`Jedna otáčka se opakuje ${f}krát za sekundu. Poměr ${o*f}/${f} dává řád ${o}.`);
});

// 7. Filter response and design
const filter=group('filtry');
filter('filtry',2,()=>match('Přiřaď typ filtru podle propouštěné části spektra.',[
  ['Od nuly po mezní frekvenci','dolní propust'],['Nad mezní frekvencí','horní propust'],
  ['Pouze mezi dvěma vnitřními hranicemi','pásmová propust'],['Všude kromě úzkého okolí rušivého tónu','pásmová zádrž']
],'Propust označuje zachované pásmo, zádrž potlačené pásmo.'));
filter('popis-filtru',2,()=>match('Přiřaď způsob popisu lineárního digitálního filtru.',[
  ['Odezva na jednotkový impulz','impulzní charakteristika'],['Pravidlo pro výpočet výstupu ze vzorků','diferenční rovnice'],
  ['Poměr Z-transformací při nulovém počátečním stavu','přenos'],['Závislost zesílení na frekvenci','amplitudová charakteristika'],
  ['Závislost fázového posunu na frekvenci','fázová charakteristika']
],'Stejný filtr lze popsat v čase, pomocí Z-transformace i chováním vůči harmonickým složkám.'));
filter('fir-iir',2,()=>multiple('Které vlastnosti má FIR filtr s konečnými koeficienty?',
  ['Konečnou impulzní odezvu','Stabilitu při omezeném vstupu','Možnost realizace bez zpětné vazby','Možnost přesné lineární fáze při vhodné symetrii'],
  ['Vždy nulové zpoždění','Vždy jednotkové zesílení pro konstantu','Nutnost rekurze přes minulé výstupy','Vždy menší řád než IIR'],
  'Výstup získáš konečným váženým součtem vstupů. Zesílení i fáze závisejí na vahách.'));
filter('fir-iir',4,()=>{
  const [a,b,c,d]=samples(4);
  return table(`Kauzální FIR má od indexu 0 koeficienty ${a}, −${b}. Na vstup přijde dvojice ${c}, ${d}, jinde nuly. Doplň odezvu.`,
    [['y[0]',a*c],['y[1]',a*d-b*c],['y[2]',-b*d]],`Aktuální vstup násob ${a}, minulý odečti ${b}krát. Uprostřed vyjde ${a*d} − ${b*c}, poslední vzorek je −${b*d}.`);
});
filter('fir-iir',4,()=>{
  const k=pick([.2,.3,.4,.5,.6,.8]),a=int(2,12);
  return table(`Filtr k aktuálnímu vstupu přičte předchozí výstup vynásobený číslem ${digits(k)}. Z klidu dostane jediný impulz velikosti ${a} v nule.`,
    [['y[1]',a*k],['y[2]',a*k*k]],`V nule vyjde ${a}. V dalších krocích vždy násob předchozí výsledek ${digits(k)}, tedy ${digits(a*k)} a ${digits(a*k*k)}.`);
});
filter('fir-iir',4,()=>{
  const m=int(3,14),f=int(5,35);
  return NU(`Klouzavý průměr přes ${m} vzorků pracuje při ${f*m} Hz. Kde leží jeho první kladná frekvenční nula?`,f,.005,'Hz',`Do okna se vejde právě jedna perioda. Vzorkovací frekvenci vyděl délkou okna, tedy ${f*m}/${m} = ${f} Hz.`);
});
filter('skupinove-zpozdeni',4,()=>{
  const m=int(5,40),fs=int(2,12);
  return table(`Symetrický FIR má ${m} koeficientů s nenulovými konci a pracuje při ${fs} kHz. Urči skupinové zpoždění v propustném pásmu.`,
    [['Řád',m-1],['Zpoždění ve vzorcích',(m-1)/2],['Zpoždění [ms]',(m-1)/(2*fs)]],
    `Řád je ${m-1}. Střed symetrie leží v jeho polovině, tu vyděl počtem vzorků za milisekundu ${fs}.`);
});
filter('filtrace-obema-smery',3,()=>{
  const a=int(2,15),h=int(1,9)/10;
  return NU(`Uložený tón amplitudy ${a} V projde dopřednou a zpětnou filtrací stejným reálným filtrem. Při jednom průchodu je modul přenosu ${digits(h)}. Urči výslednou amplitudu mimo okraje.`,a*h*h,.005,'V',
    `Fáze se vyruší, moduly se násobí. Amplituda je ${a} · ${digits(h)} · ${digits(h)} = ${digits(a*h*h)} V.`);
});
filter('navrh',2,()=>match('Vyber analogový prototyp podle jeho charakteristické vlastnosti.',[
  ['Maximálně plochá amplituda u nuly','Butterworth'],['Rovnoměrné zvlnění jen v propustném pásmu','Čebyšev I'],
  ['Rovnoměrné zvlnění jen v nepropustném pásmu','Čebyšev II'],['Zvlnění obou pásem','eliptický'],
  ['Maximálně ploché skupinové zpoždění u nuly','Bessel']
],'Rozhoduje, kde je povolené zvlnění a zda sleduješ hlavně amplitudu nebo zpoždění.'));
filter('navrh',2,()=>multiple('Které postupy přímo slouží k návrhu FIR?',
  ['Váhování zkrácené ideální impulzní odezvy oknem','Frekvenční vzorkování žádané charakteristiky','Optimalizace typu equiripple'],
  ['Převod analogového Butterworthova filtru bilineární transformací','Výpočet spektrogramu','Odhad PSD Welchovou metodou','Odhad zpoždění korelací'],
  'FIR získáš volbou konečné řady vah. Bilineární převod běžného analogového prototypu vede na IIR.'));
filter('navrh',3,()=>{
  const f=int(3,9)*100,d=int(2,9)*10,fs=int(3,8)*1000;
  return table(`Dolní propust má propouštět do ${f} Hz a splnit útlum od ${f+d} Hz. Při vzorkování ${fs} Hz urči přechod a jeho šířku vztaženou k Nyquistově frekvenci.`,
    [['Šířka [Hz]',d],['Šířka v % Nyquistovy frekvence',200*d/fs]],
    `Rozdíl mezí je ${d} Hz. Pro procenta jej vyděl ${fs/2} Hz a násob stem.`);
});
filter('bilinearni',2,()=>tfPool([
  ['Bilineární transformace převádí otevřenou levou polorovinu dovnitř jednotkové kružnice.',1,'Póly stabilního analogového prototypu zůstanou v oblasti stability.'],
  ['Bilineární transformace zachovává lineární měřítko celé frekvenční osy.',0,'Frekvenční osa se nelineárně deformuje.'],
  ['Předzkreslení umožňuje při bilineární transformaci přesně umístit zvolenou mezní frekvenci.',1,'Analogovou mez zvolíme podle inverzního frekvenčního zobrazení.'],
  ['Pól vně jednotkové kružnice odpovídá stabilnímu kauzálnímu racionálnímu filtru bez krácení.',0,'Takový pól vyvolá rostoucí odezvu.']
]));

// 8. Time-frequency representations
const wave=group('vlnky');
wave('vlnka',2,()=>multiple('Co charakterizuje běžnou analyzující vlnku v CWT?',
  ['Nulová střední hodnota','Konečná energie','Posun pro vyhledání časové polohy','Změna měřítka pro hledání různě rychlých dějů'],
  ['Musí být sudá','Musí být všude kladná','Musí mít tvar jediné nekonečné sinusovky','Musí mít konstantní nenulovou složku'],
  'Vlnka je lokalizovaná a potlačuje konstantu. Roztažením a posunutím vznikají analyzující funkce.'));
wave('vlnka',3,()=>{
  const k=int(2,8),f=int(3,50);
  return NU(`Při jednotkovém měřítku odpovídá vlnka frekvenci ${f*k} Hz. Ve stejných datech ji roztáhneš ${k}krát a posuneš o ${int(10,30)} ms. Jaké bude odpovídající frekvenční měřítko?`,f,.005,'Hz',
    `Roztažení sníží frekvenci na ${f*k}/${k} = ${f} Hz. Posun mění jen polohu.`);
});
wave('cwt-dwt',2,()=>match('Přiřaď pojem ve vlnkové analýze.',[
  ['Plynulá volba měřítka i polohy','CWT'],['Rozklad na diskrétní síti měřítek a posunů','DWT'],
  ['Nízkofrekvenční větev rozkladu','aproximace'],['Vysokofrekvenční větev rozkladu','detail'],['Změna časové šířky vlnky','dilatace']
],'Při běžném diskrétním rozkladu se v dalším stupni dělí aproximace. Detail zachycuje místní změny.'));
wave('cwt-dwt',4,()=>{
  const [a,b]=samples(2);
  return table(`Urči ortonormální Haarovu transformaci dvojice ${a}, ${b}. Pro detail použij první hodnotu minus druhou.`,
    [['Aproximace',(a+b)/Math.SQRT2],['Detail',(a-b)/Math.SQRT2]],`Součet ${a+b} a rozdíl ${a-b} vyděl odmocninou ze dvou. Znaménko detailu nese směr změny.`);
});
wave('cwt-dwt',4,()=>{
  const [a,b]=samples(2);
  return table(`Ortonormální Haarova transformace dala aproximaci \\(${a}\\sqrt{2}\\) a detail \\(${b}\\sqrt{2}\\). Detail vznikl z první hodnoty minus druhé. Obnov vstup.`,
    [['První vzorek',a+b],['Druhý vzorek',a-b]],`Aproximaci a detail sečti, potom odečti detail od aproximace. Po dělení odmocninou ze dvou zůstane ${a} ± ${b}.`);
});
wave('cwt-dwt',3,()=>{
  const n=power(7,12),k=int(2,5);
  return table(`Rozlož ${n} vzorků pomocí dyadické DWT bez prodloužení. V každém stupni se obě větve podvzorkují dvěma a dál se dělí jen aproximace. Počet stupňů je ${k}.`,
    [['Poslední aproximace',n/2**k],['Všechny detaily dohromady',n-n/2**k]],
    `Po každém stupni zbývá polovina aproximace. Z celkových ${n} koeficientů připadá na poslední aproximaci ${n/2**k}, zbytek tvoří detaily.`);
});
wave('stft',4,()=>{
  const fs=int(2,10),l=int(2,12)*10;
  return table(`STFT pracuje s oknem ${l} ms při vzorkování ${fs} kHz. Sousední okna se překrývají z poloviny. Nuly nedoplňuj.`,
    [['Vzorky v okně',fs*l],['Krok v čase [ms]',l/2],['Krok DFT [Hz]',1000/l]],
    `V milisekundě je ${fs} vzorků. Posun je půl okna. Převrácená délka celého okna v sekundách dává ${digits(1000/l)} Hz.`);
});
wave('stft',3,()=>{
  const m=power(5,8),k=int(3,20),n=m+k*m/2+int(1,m/2-1);
  return NU(`Z ${n} vzorků tvoříš okna délky ${m} s překryvem 50 %. První začíná na začátku záznamu. Kolik úplných sloupců spektrogramu získáš bez doplnění na konci?`,k+1,.01,'',
    `Po prvním okně zbude ${n-m} vzorků, tedy ${k} celých kroků délky ${m/2}. Připočti první sloupec.`);
});
wave('stft',2,()=>tfPool([
  ['Kratší okno STFT usnadní časové oddělení blízkých impulzů.',1,'Jeden sloupec pak shrnuje kratší čas.'],
  ['Větší překryv sám zúží hlavní lalok ve frekvenci.',0,'Překryv mění krok v čase, ne tvar ani délku okna.'],
  ['Při pevném vzorkování má delší okno bez doplnění nulami menší krok DFT.',1,'Krok je převrácenou hodnotou délky okna v sekundách.'],
  ['Pevné okno STFT se samo zkracuje pro vyšší frekvence.',0,'Všechny současně analyzované frekvence vidí tentýž časový výřez.']
]));
wave('reprezentace',2,()=>match('Urči typ časově-frekvenční reprezentace podle závislosti na vstupním signálu.',[
  ['Komplexní STFT','lineární'],['Spojitá vlnková transformace','lineární'],['Spektrogram','kvadratická'],
  ['Wignerova–Villeova distribuce','kvadratická'],['Gaborova transformace','lineární']
],'Lineární transformace zachová superpozici. Kvadratická reprezentace pracuje se součiny a může obsahovat křížové členy.'));
wave('reprezentace',3,()=>{
  const [a,b]=samples(2);
  return NU(`V jednom bodě STFT vyšel koeficient \\(${a}-${b}j\\). Jakou hodnotu má odpovídající bod spektrogramu bez logaritmu a dodatečného škálování?`,a*a+b*b,.005,'',
    `Čtverec modulu je součet čtverců obou částí, tedy ${a*a} + ${b*b} = ${a*a+b*b}.`);
});
wave('reprezentace',3,()=>{
  const [a,b]=sample([2,3,4,5,6,7],2);
  return table(`Původní modul STFT v daném bodě byl ${a}. Celý signál vynásobíš číslem −${b}. Okno zůstává stejné a spektrogram je v lineárním měřítku bez další normalizace.`,
    [['Nový modul STFT',a*b],['Nová hodnota spektrogramu',(a*b)**2]],
    `Modul se násobí absolutní hodnotou faktoru ${b}. Jeho druhá mocnina dává ${(a*b)**2}.`);
});

// 9. Place the peaks of an amplitude spectrum, or draw one period.
const sketch = group('kresleni');
const mirror = (f, height) => [[-f, height], [f, height]];
const spectrumAxes = (left, right, step) => ({
  x: {min:left, max:right, step, label:'f [Hz]'},
  y: {min:0, max:5, step:1, label:'amplituda [V]'}
});
const pointTask = (q,axes,pts,why) => DR(q,{
  axes,mode:'points',n:pts.length,target:{type:'points',pts,tol:.042}
},why);
const chart = (axes, bins) => ltiFig({
  kind:'xy', axes, h:246,
  curves:bins.filter(([,a])=>a>0).map(([f,a])=>({pts:[[f,0],[f,a]],c:1})),
  marks:bins.map(([x,y])=>({x,y,shape:'dot',c:1}))
});
const twoSided = () => spectrumAxes(-10,10,2);

sketch('cary',5,()=>{
  const f=pick([2,4,6,8]),h=int(1,4),dc=int(1,4)*pick([-1,1]),fn=pick(['sin','cos']);
  return pointTask(`Klikni na vrcholy všech nenulových čar oboustranného amplitudového spektra. Čas je v sekundách, napětí ve voltech.\\[x(t)=${dc}+${2*h}\\${fn}(2\\pi\\cdot${f}t)\\]`,
    twoSided(),[[0,Math.abs(dc)],...mirror(f,h)],
    `Konstanta má v nule velikost ${Math.abs(dc)} V. Amplitudu ${2*h} V rozděl na dvě čáry po ${h} V na ±${f} Hz. Znaménko konstanty se v modulu ztratí.`);
});
sketch('soucin',5,()=>{
  const a=pick([2,3]),b=pick([5,6,7]),u=int(1,3),v=int(1,Math.floor(4/u));
  const lo=b-a,hi=b+a;
  return pointTask(`Napětí \\(${2*u}\\sin(2\\pi\\cdot${a}t)\\) ve voltech násobíš bezrozměrným průběhem \\(${2*v}\\cos(2\\pi\\cdot${b}t)\\). Vyznač vrcholy čar oboustranného amplitudového spektra výsledku. Čas měříš v sekundách.`,
    spectrumAxes(-12,12,2),[...mirror(lo,u*v),...mirror(hi,u*v)],
    `Součin v čase odpovídá konvoluci komplexních spekter. Sečti všechny kombinace ±${a} a ±${b} Hz. Na ±${lo} a ±${hi} Hz vyjde velikost ${u} · ${v} = ${u*v} V. Záporné znaménko jedné sinusové složky mění fázi.`);
});
sketch('cary',4,()=>{
  const [a,b]=sample([2,4,6,8],2),[u,v]=sample([1,2,3,4],2);
  return pointTask(`Sčítáš tóny ${a} Hz s amplitudou ${u} V a ${b} Hz s amplitudou ${v} V. Vyznač vrcholy čar jejich <b>jednostranného</b> amplitudového spektra.`,
    spectrumAxes(0,10,1),[[a,u],[b,v]],
    `U součtu se zachovají obě původní frekvence. Na kladné straně jednostranného spektra čteš plné amplitudy ${u} a ${v} V.`);
});
for (const filtered of [false,true]) {
  sketch('predfiltr',5,()=>{
    const [f,g]=sample([10,20,30,40],2),[u,v]=sample([1,2,3,4],2);
    const high=100-g;
    const input=filtered?'Ideální analogová dolní propust před vzorkováním zachová složky do 45 Hz a vyšší zcela odstraní.':'Před vzorkováním není žádný filtr.';
    return pointTask(`Vzorkuješ 100 Hz po dobu jedné sekundy. Na vstupu je tón ${f} Hz s amplitudou ${u} V a tón ${high} Hz s amplitudou ${v} V. ${input} Vyznač vrcholy nenulových čar v jednostranném spektru vzorků.`,
      spectrumAxes(0,50,10),filtered?[[f,u]]:[[f,u],[g,v]],
      filtered?`Zbývá jen ${f} Hz s amplitudou ${u} V. Složka ${high} Hz se do vzorků nedostala, takže se neobjeví ani její obraz na ${g} Hz.`:
        `Tón ${f} Hz zůstane. Druhý se přeloží na 100 − ${high} = ${g} Hz a zachová amplitudu ${v} V. Ze vzorků už nezjistíš, zda byl na této frekvenci už na vstupu.`);
  });
}

sketch('zpet-do-casu',5,()=>{
  const freq=pick([2,4,6,8]),amp=pick([2,4]),dc=pick([-1,0,1]),sine=pick([true,false]);
  const bins=mirror(freq,amp/2);
  if(dc)bins.push([0,1]);
  const wave=u=>dc+amp*(sine?Math.sin:Math.cos)(2*Math.PI*u);
  const pts=Array.from({length:161},(_,i)=>[i/160,wave(i/160)]);
  const start=sine?'V počátku prochází signál střední hodnotou směrem nahoru.':'V počátku má signál maximum.';
  return DR(`Podle oboustranného amplitudového spektra načrtni souvisle jednu periodu od začátku do konce. Vodorovná osa je čas dělený periodou. Střední hodnota je ${dc} V. ${start}`,
    {axes:{x:{min:0,max:1,step:.25,label:'t / T'},y:{min:-6,max:6,step:2,label:'x [V]'}},
      mode:'free',target:{type:'fn',pts,tol:0.85,keys:[.25,.5,.75].map((x,i)=>({x,y:wave(x),tol:1,label:['T/4','T/2','3T/4'][i]}))}},
    `Čáry na ±${freq} Hz po ${amp/2} V dávají amplitudu ${amp} V. ${sine?'Začni na střední hodnotě a stoupej jako sinus.':'Začni v maximu jako kosinus.'} Rozsah je od ${dc-amp} do ${dc+amp} V. Fázi určuje dodatečná informace v zadání.`,
    {fig:chart(twoSided(),bins)});
});

sketch('zpet-do-casu',4,()=>{
  const f=pick([3,5,7]),a=pick([2,4]),phase=pick([0,1,2,3]);
  const seq=[a,0,-a,0],pts=seq.map((_,n)=>[n,seq[(n+phase)%4]]);
  return pointTask(`Vzorkuješ kosinus o amplitudě ${a} V a frekvenci ${f} Hz rychlostí ${4*f} Hz. Počáteční fáze je ${phase*90}°. Zakresli jednotlivé vzorky první periody od indexu 0 bez opakování krajního bodu.`,
    {x:{min:-.5,max:3.5,step:1,label:'index n'},y:{min:-5,max:5,step:1,label:'x[n] [V]'}},pts,
    `Za periodu vyjdou čtyři vzorky. Od fáze ${phase*90}° přidávej po 90°. Hodnoty ve voltech jsou ${pts.map(p=>p[1]).join(', ')}.`);
});

sketch('cteni-dft',5,()=>{
  const last=pick([4,5,6]),step=pick([1,2,4]),N=2*last+1,k=int(1,last-1),a=int(1,3);
  const bins=Array.from({length:N},(_,i)=>[(i-last)*step,Math.abs(i-last)===k?a:i===last?1:0]);
  return TB('Každý bod označuje jeden bin úplné oboustranné DFT bez doplnění nulami a bez opakování krajního bodu. Osa je v Hz. Urči parametry měření a frekvenci jediného tónu.',
    ['Veličina','Hodnota'],[['Počet vzorků',cell(N)],['Vzorkování [Hz]',cell(N*step)],['Délka bloku [s]',cell(1/step)],['Tón [Hz]',cell(k*step)]],
    `Od −${last*step} po ${last*step} Hz je ${N} bodů s krokem ${step} Hz včetně nuly. Vzorkuješ tedy ${N} · ${step} = ${N*step} Hz. Blok trvá ${digits(1/step)} s. Dvojice na ±${k*step} Hz patří témuž tónu.`,
    {fig:chart(spectrumAxes(-(last+.5)*step,(last+.5)*step,2*step),bins)});
});

sketch('cary',3,()=>{
  const k=pick([2,4,6,8]),a=int(1,4),dc=pick([1,2,3]);
  return S('Který popis odpovídá oboustrannému amplitudovému spektru reálného napětí? Výšky jsou už normalizované.',
    `Tón ${k} Hz o amplitudě ${2*a} V, velikost průměru ${dc} V`,[
      `Tón ${k} Hz o amplitudě ${a} V, velikost průměru ${dc} V`,
      `Tón ${2*k} Hz o amplitudě ${2*a} V, velikost průměru ${dc} V`,
      `Tón ${k} Hz o amplitudě ${2*a} V, velikost průměru ${2*dc} V`,
      `Tón ${2*k} Hz o amplitudě ${a} V bez posunutí`],
    `Pár na ±${k} Hz dává ${a} + ${a} V. Čára v nule je jediná a znaménko průměru z velikosti neurčíš.`,
    {fig:chart(twoSided(),[[0,dc],...mirror(k,a)])});
});
sketch('cteni-dft',3,()=>match('Co nejlépe vysvětluje pozorování?',[
  ['Dvě protilehlé čáry stejné velikosti u reálného kosinu','sdružená dvojice'],
  ['Tón mezi biny rozloží energii do okolních čar','spektrální únik'],
  ['Při pomalém vzorkování vypadá vysoký tón jako nízký','aliasing'],
  ['Čára v nule po přičtení konstanty ke střídavému tónu','stejnosměrná složka'],
  ['Vrchol mezi biny má nižší odečtenou výšku než při shodě s binem','scalloping loss']
],'Symetrie vychází z reálných vzorků. Únik a chybu odečtu způsobuje konečný záznam a mřížka DFT. Aliasing nastává už při vzorkování.'));
filter('drift',3,()=>multiple('Které kroky pomohou zachovat tvar pulzu při potlačení driftu a vysokofrekvenčního rušení mimo užitečné pásmo?',[
  'Zkontrolovat zvlnění amplitudy v užitečném pásmu','U živých dat ověřit zpoždění symetrického FIR','U uložených dat zvážit filtraci oběma směry a ověřit okraje','Vyhradit místo pro obě přechodová pásma'
],['U živých dat bez čekání využít i budoucí vzorky','Při dvojím průchodu předpokládat původní modul přenosu','Zachovat pouze frekvence pod dolní mezí užitečného pásma','Zanedbat změny skupinového zpoždění v pásmu'],
'Pásmová propust chrání užitečné frekvence. Pro tvar jsou podstatné velikost přenosu i fáze. Zpětný průchod potřebuje uložená data.'));
wave('volba-analyzy',3,()=>{
  const f=pick([2,4,5,8]),ms=int(3,12);
  return S(`Pomalý kmit ${f} Hz doprovázejí rázy dlouhé ${ms} ms. Který postup přizpůsobí časovou šířku analyzující funkce frekvenci?`,
    'Spojitá vlnková transformace s více měřítky',[
      'Jediná DFT celého záznamu','STFT s pevným dlouhým oknem a hustším překryvem','Přidání nul za celý záznam','Welchův odhad s průměrováním v čase'],
    `Perioda pomalé složky je ${1000/f} ms. Vlnku pro ni roztáhneš a pro krátký ráz zúžíš. Pevné okno STFT má při všech frekvencích stejnou délku.`);
});

// Display a complete grid. A single observed tone may light up many bins.
sketch('cteni-dft',4,()=>{
  const N=17,step=pick([1,2,4]),k=int(2,5),offGrid=pick([true,false]);
  const cycles=k+(offGrid?0.5:0),amp=pick([3,4,5,6]);
  const bins=Array.from({length:N},(_,i)=>{
    const bin=i-8;
    let re=0,im=0;
    for(let n=0;n<N;n++){
      const v=amp*Math.cos(2*Math.PI*cycles*n/N);
      re+=v*Math.cos(2*Math.PI*bin*n/N);
      im-=v*Math.sin(2*Math.PI*bin*n/N);
    }
    const a=Math.hypot(re,im)/N;
    return [bin*step,a<1e-10?0:a];
  });
  const clean='Do bloku se vešel celý počet period a tón leží přesně v binu.';
  const leaking='Tón leží mezi biny a obdélníkový výřez způsobil spektrální únik.';
  return S('Vidíš celou oboustrannou DFT jediného čistého kosinu pod Nyquistovou mezí. Blok má obdélníkové okno, bez doplnění nulami. Který popis sedí na obrázek?',
    offGrid?leaking:clean,[offGrid?clean:leaking,
      'Záporné frekvence znamenají, že nastal aliasing.',
      'Každá čára nutně patří jinému fyzickému tónu.',
      'Mřížka DFT dokazuje, že jde o náhodný šum.'],
    `Tón ${digits(cycles*step)} Hz při kroku ${step} Hz dává za blok ${digits(cycles)} ${offGrid || cycles<5?"periody":"period"}. ${offGrid?'V okolí obou vrcholů proto vidíš energii rozlitou do dalších binů.':'Zůstane jediná zrcadlová dvojice čar.'} Zrcadlení je vlastnost reálných dat.`,
    {fig:chart(spectrumAxes(-8.5*step,8.5*step,4*step),bins)});
});

sketch('zpet-do-casu',3,()=>{
  const f=pick([4,6,8]),a=int(1,3);
  return multiple(`Při měření reálného napětí vidíš jen dvě nenulové čáry na ±${f} Hz, každou výšky ${a} V. Které vlastnosti můžeš z tohoto úplného oboustranného amplitudového spektra určit?`,[
    'Amplitudu harmonické složky','Periodu harmonické složky','Nulovou střední hodnotu'
  ],['Znaménko prvního nenulového vzorku','Čas prvního maxima vůči začátku měření','Počáteční fázi','Zda křivka v čase nula právě stoupá'],
  `Amplituda je ${2*a} V, perioda 1/${f} s a v nule není čára. Počátek periody z velikostí nevyčteš.`);
});

}
