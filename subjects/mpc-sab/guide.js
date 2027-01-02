Studovna.guide={
required:[],
exam:[],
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

/* Use the numbered chapters as the single source for the exam index. */
const examChapters=Array.from(document.querySelectorAll('section.exam-question'));
const examGroups=['Spolehlivost a vzdálenost','Rizika a bezpečnostní funkce','Kryty a ochranná opatření','Dokumentace a shoda','Elektro a robotická buňka','Provoz a integrace'];
Studovna.guide.exam=examGroups.map((title,index)=>[
 title,examChapters.slice(index*5,index*5+5).map(section=>[
  section.querySelector('.exam-prompt').textContent.trim(),section.id
 ])
]);
document.addEventListener('DOMContentLoaded',()=>{
 let first=1;
 for(const list of document.querySelectorAll('#qList ol')){
  list.start=first;
  first+=list.children.length;
 }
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
