/* Data for the shared parts of the guide (rendered by engine/guide.js).
   The second value of each item is an anchor = element id in guide.html. */
Studovna.guide={
required:[],
exam:[],
cardTopics:{hledani:'Prohledávání',meta:'Metaheuristiky',site:'Neuronové sítě'},
cards:[
 ['hledani',1,'Kdy existuje otevřený eulerovský tah?','Když jsou v souvislém grafu právě dva uzly lichého stupně. V jednom začíná, ve druhém končí.'],
 ['hledani',0,'Euler, nebo Hamilton: co prochází hrany?','Euler hrany (snadné), Hamilton uzly (NP-úplné).'],
 ['hledani',0,'Co znamená NP-úplné?','Řešení lze ověřit v polynomiálním čase, polynomiální algoritmus pro jeho nalezení není znám.'],
 ['hledani',0,'Co je kostra grafu?','Podgraf se všemi uzly, který je souvislý a nemá kružnice. Má n − 1 hran.'],
 ['hledani',0,'Kolik hran a hamiltonovských kružnic má Kₙ?','n(n − 1)/2 hran a (n − 1)!/2 kružnic.'],
 ['hledani',1,'Co si pamatuje BFS a co IDS?','BFS celé patro, O(b^d). IDS jen aktuální větev, lineárně v hloubce.'],
 ['hledani',0,'Jaká struktura je OPEN u BFS a DFS?','BFS fronta (FIFO), DFS zásobník (LIFO).'],
 ['hledani',1,'Přípustná heuristika?','Nikdy nepřecení: h(n) ≤ h*(n) ve všech uzlech.'],
 ['hledani',1,'Jak ověřit konzistenci v neorientovaném grafu?','Na každé hraně musí být rozdíl h nejvýš cena hrany a h(cíl) = 0.'],
 ['hledani',1,'Co plyne z čeho: přípustná a konzistentní?','Konzistentní je vždy přípustná. Opačně ne.'],
 ['hledani',1,'Kdy testuje A* cíl?','Až když ho vyjímá z OPEN, ne když ho objeví.'],
 ['hledani',0,'Kdy se uzel vrací z CLOSED do OPEN?','U A* s nekonzistentní heuristikou, když se do něj najde levnější cesta.'],
 ['hledani',1,'Která metrika pro 8 směrů s diagonálou √2?','Octile: max + 0,41 · min.'],
 ['meta',1,'Co říká No Free Lunch?','V průměru přes všechny možné funkce jsou si algoritmy rovny. Algoritmus se volí podle třídy úloh.'],
 ['meta',0,'Explorace a exploatace?','Explorace prohledává nové oblasti, exploatace zlepšuje nalezená řešení.'],
 ['meta',1,'Pořadí kroků GA?','Inicializace → ohodnocení → podmínka → selekce → křížení → mutace → nová generace → zpět na ohodnocení.'],
 ['meta',0,'Která selekce nesnese zápornou fitness?','Ruletová (a SUS). Pořadové a turnajové to nevadí.'],
 ['meta',1,'Gray → binárně: význam bitů 0 a 1?','První bit se opíše. 0 = opiš předchozí bit výsledku, 1 = invertuj ho.'],
 ['meta',0,'Co dělá F a CR v DE?','F je délka kroku, CR podíl složek převzatých z mutanta.'],
 ['meta',0,'Co je bází u DE/best/1?','Nejlepší jedinec celé populace, ne nejlepší z vylosovaných.'],
 ['meta',0,'pbest a gbest?','Nejlepší poloha jedné částice a nejlepší poloha celého hejna.'],
 ['meta',0,'Kolik sousedů má HC12 pro n bitů?','n + n(n − 1)/2.'],
 ['meta',0,'Kdy SA přijme zhoršení?','Když R < exp(−Δf/T), kde R je náhodné číslo mezi 0 a 1.'],
 ['meta',0,'Tři náhradní modely?','Polynomiální plocha odezvy, kriging, RBF.'],
 ['site',1,'Váhy z přímky přes (p; 0) a (0; q)?','w₁ = q, w₂ = p, b = −p·q. Pak zkontroluj stranu bodem.'],
 ['site',1,'Čím se liší ADALINE od perceptronu?','Chybu bere ze součtu před prahem, ne z výstupu 0/1.'],
 ['site',1,'δ výstupního neuronu se sigmoidou?','(y* − y) · y*(1 − y*).'],
 ['site',1,'δ skrytého neuronu?','Součet δ následujících neuronů krát váhy k nim, krát h(1 − h).'],
 ['site',1,'Gradient podle váhy?','δ neuronu krát vstup, který do váhy přichází.'],
 ['site',1,'Proč sigmoida způsobuje mizení gradientu?','Její derivace je nejvýš 0,25 a přes vrstvy se násobí.'],
 ['site',1,'Co udělá softmax, když ke všem logitům přičtu 5?','Výstup se nezmění.'],
 ['site',0,'k v k-means a v k-NN?','Počet shluků a počet sousedů.'],
 ['site',0,'Co se v SOM upravuje?','Vítěz a jeho sousedé na mřížce.'],
 ['site',1,'Rozměr výstupu konvoluce?','⌊(n + 2p − k)/s⌋ + 1, u same ⌈n/s⌉.'],
 ['site',1,'Na čem nezávisí počet parametrů konvoluce?','Na výšce a šířce vstupu.'],
 ['site',0,'Kolik bran má LSTM a GRU?','LSTM tři, GRU dvě.'],
 ['site',0,'Proč attention dělí √d_k?','Aby se softmax nenasytil a gradient nezmizel.'],
 ['site',0,'K tříd s celočíselnými cíli: jaká ztráta v Kerasu?','sparse_categorical_crossentropy a softmax na K neuronech.']
]
};

/* ---------- interactive widgets ---------- */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];

/* graph search with a trace table (same algorithm as in questions.js) */
const F=(x,d=4)=>{let s=(+x).toFixed(d);if(d>0)s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s.replace('.',',').replace('-','−')};
const eq=(a,b)=>Math.abs(a-b)<1e-9;
const MET={
 euklidd:['euklidovská, zaokrouhlená dolů',(a,b)=>Math.floor(Math.hypot(a[0]-b[0],a[1]-b[1])+1e-9)],
 euklid:['euklidovská (na 2 des. místa)',(a,b)=>Math.round(100*Math.hypot(a[0]-b[0],a[1]-b[1]))/100],
 manh:['Manhattan',(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])],
 octile:['octile (na 2 des. místa)',(a,b)=>{const x=Math.abs(a[0]-b[0]),y=Math.abs(a[1]-b[1]);return Math.round(100*(Math.max(x,y)+(Math.SQRT2-1)*Math.min(x,y)))/100}],
 ceb:['Čebyšev',(a,b)=>Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))],
 nula:['h = 0 (A* = UCS)',()=>0]};

function randGraph(){
 const big=Math.random()<.4;
 const pos=big?{S:[0,ri(1,3)],A:[ri(2,3),ri(4,5)],B:[ri(2,3),ri(-1,0)],C:[ri(5,6),ri(3,4)],D:[ri(5,6),ri(-2,-1)],E:[ri(7,8),ri(0,1)],G:[10,ri(2,4)]}
  :{S:[0,ri(1,3)],A:[ri(2,4),ri(4,5)],B:[ri(2,4),ri(-1,0)],C:[ri(6,7),ri(3,4)],D:[ri(6,7),ri(-2,0)],G:[9,ri(1,3)]};
 let ed=big?[['S','A'],['S','B'],['A','B'],['A','C'],['B','D'],['B','C'],['C','E'],['C','G'],['D','E'],['E','G']]
  :[['S','A'],['S','B'],['A','B'],['A','C'],['B','C'],['B','D'],['C','D'],['C','G'],['D','G']];
 const opt=ed.map((x,i)=>i).filter(i=>['AB','BC','CD'].includes(ed[i].join('')));
 if(Math.random()<.5)ed.splice(pick(opt),1);
 return{pos,e:ed.map(([a,b])=>[a,b,Math.ceil(Math.hypot(pos[a][0]-pos[b][0],pos[a][1]-pos[b][1])-1e-9)+pick([0,0,1,1,2,3])])};
}
const nb=(g,u)=>g.e.filter(x=>x[0]===u||x[1]===u).map(x=>[x[0]===u?x[1]:x[0],x[2]]).sort((a,b)=>a[0]<b[0]?-1:1);
function hstar(g){const d={};Object.keys(g.pos).forEach(k=>d[k]=k==='G'?0:Infinity);
 for(let i=0;i<20;i++)g.e.forEach(([a,b,c])=>{d[a]=Math.min(d[a],d[b]+c);d[b]=Math.min(d[b],d[a]+c)});return d}
function hprops(g,h){const hs=hstar(g),bad=Object.keys(h).filter(n=>h[n]>hs[n]+1e-9),inc=[];
 g.e.forEach(([a,b,c])=>{if(h[a]>c+h[b]+1e-9)inc.push([a,b,c]);if(h[b]>c+h[a]+1e-9)inc.push([b,a,c])});
 return{hs,adm:!bad.length,bad,con:!inc.length&&h.G===0,inc}}
/* alg: ucs | greedy | astar; returns the rows of the trace table */
function search(g,alg,h){
 const f=(n,gv)=>alg==='ucs'?gv:alg==='greedy'?h[n]:gv+h[n];
 const open={S:{g:0,p:null}},closed={},steps=[],clo=[];
 const show=()=>Object.keys(open).sort((a,b)=>f(a,open[a].g)-f(b,open[b].g)||(a<b?-1:1)).map(n=>{const o=open[n],p=o.p||'–';
  return alg==='ucs'?`${n} ${F(o.g)}/${p}`:alg==='greedy'?`${n} h=${F(h[n],2)}/${p}`:`${n} ${F(o.g)}+${F(h[n],2)}=${F(o.g+h[n],2)}/${p}`}).join(', ')||'–';
 steps.push(['–','inicializace',show(),'–']);
 while(Object.keys(open).length){
  const n=Object.keys(open).sort((a,b)=>{const d=f(a,open[a].g)-f(b,open[b].g);return Math.abs(d)>1e-9?d:(a<b?-1:1)})[0];
  const o=open[n];delete open[n];closed[n]=o;clo.push(n);
  const lab=alg==='ucs'?`${n} (${F(o.g)})`:alg==='greedy'?`${n} (h=${F(h[n],2)})`:`${n} (${F(o.g)} / ${F(o.g+h[n],2)})`;
  if(n==='G'){steps.push([lab,'<b class="or">cíl, konec</b>',show(),'']);
   const path=['G'];let q=o.p;while(q){path.unshift(q);q=closed[q].p}
   return{steps,path,cost:o.g,exp:steps.length-1}}
  const msg=[];
  nb(g,n).forEach(([m,c])=>{const ng=o.g+c;
   if(closed[m]){if(alg==='astar'&&ng<closed[m].g-1e-9){msg.push(`<b class="or">${m}: ${F(ng)} &lt; ${F(closed[m].g)}, vrací se z CLOSED do OPEN</b>`);delete closed[m];clo.splice(clo.indexOf(m),1);open[m]={g:ng,p:n}}return}
   if(!open[m]){open[m]={g:ng,p:n};msg.push(`vloženo ${m} ${F(ng)}`)}
   else if(alg!=='greedy'&&ng<open[m].g-1e-9){msg.push(`<b class="or">${m}: ${F(ng)} &lt; ${F(open[m].g)}, aktualizace</b>`);open[m]={g:ng,p:n}}
   else msg.push(alg==='greedy'?`${m} už je v OPEN`:`${m}: ${F(ng)} ${eq(ng,open[m].g)?'=':'&gt;'} ${F(open[m].g)}, ponechat`)});
  steps.push([lab,msg.join('; ')||'nic nového',show(),clo.join(', ')]);
 }
 return{steps,path:[],cost:Infinity,exp:steps.length-1}}
function svgGraph(g,{axes=true,path=[]}={}){
 const xs=Object.values(g.pos).map(p=>p[0]),ys=Object.values(g.pos).map(p=>p[1]);
 const x0=Math.min(...xs)-.8,x1=Math.max(...xs)+.8,y0=Math.min(...ys)-.8,y1=Math.max(...ys)+.8,k=44,W=(x1-x0)*k+26,H=(y1-y0)*k+22;
 const X=x=>(x-x0)*k+24,Y=y=>(y1-y)*k+2;let s=`<svg class="uin-g" viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="Zadaný graf">`;
 if(axes){for(let x=Math.ceil(x0);x<=x1;x++)s+=`<line class="gr" x1="${X(x)}" x2="${X(x)}" y1="0" y2="${H-20}"/><text class="ax" x="${X(x)}" y="${H-5}">${x}</text>`;
  for(let y=Math.ceil(y0);y<=y1;y++)s+=`<line class="gr" x1="22" x2="${W}" y1="${Y(y)}" y2="${Y(y)}"/><text class="ax" x="9" y="${Y(y)+4}">${y<0?'−'+-y:y}</text>`}
 const on=(a,b)=>path.some((p,i)=>i&&((path[i-1]===a&&p===b)||(path[i-1]===b&&p===a)));
 g.e.forEach(([a,b])=>{const p=g.pos[a],q=g.pos[b];s+=`<line class="ed${on(a,b)?' on':''}" x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}"/>`});
 g.e.forEach(([a,b,c])=>{if(c==null)return;const p=g.pos[a],q=g.pos[b],mx=X(p[0]*.5+q[0]*.5),my=Y(p[1]*.5+q[1]*.5);s+=`<rect class="lb" x="${mx-10}" y="${my-10}" width="20" height="20" rx="4"/><text class="ec" x="${mx}" y="${my+5}">${c}</text>`});
 Object.entries(g.pos).forEach(([n,p])=>s+=`<circle class="nd ${n==='S'?'st':n==='G'&&g.pos.S?'go':''}" cx="${X(p[0])}" cy="${Y(p[1])}" r="15"/><text class="nt ${(n==='S'||(n==='G'&&g.pos.S))?'w':''}" x="${X(p[0])}" y="${Y(p[1])+5}">${n}</text>`);
 return s+'</svg>'}

if($('#uOut')){let g={pos:{S:[0,2],A:[3,4],B:[4,-1],C:[7,3],D:[7,-1],G:[9,3]},e:[["S","A",6],["S","B",8],["A","B",7],["A","C",8],["B","C",5],["B","D",4],["C","D",7],["C","G",2],["D","G",6]]},shown=1,res;
 const draw=()=>{const alg=$('#uAlg').value,m=$('#uMet').value,h={};for(const n in g.pos)h[n]=MET[m][1](g.pos[n],g.pos.G);res=search(g,alg,h);const p=hprops(g,h),best=hstar(g).S,done=shown>=res.steps.length;
  const N=Object.keys(g.pos),tb=(hd,rows)=>`<div class="scroll"><table><thead><tr>${hd.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  $('#uMet').disabled=alg==='ucs';
  $('#uOut').innerHTML=`<div class="two"><div>${svgGraph(g,{path:done?res.path:[]})}</div><div>${alg==='ucs'?'':tb(['n',...N],[['h(n)',...N.map(n=>F(h[n],2))],['h*(n)',...N.map(n=>F(p.hs[n]))]])+`<p>Přípustná: <b>${p.adm?'ano':'ne'}</b>${p.adm?'':` (přeceňuje ${p.bad.join(', ')})`}, konzistentní: <b>${p.con?'ano':'ne'}</b>.</p>`}${done?`<p class="out">${res.path.join(' → ')}, cena ${F(res.cost)}</p><p>Počet expanzí: ${res.exp}. ${res.cost>best?`Není to optimum, nejlevnější cesta stojí ${best}.`:'Je to nejlevnější cesta.'}</p>`:''}</div></div>`+tb(['Krok','Expanduji','Co se stalo','OPEN po kroku','CLOSED'],res.steps.slice(0,shown).map((s,i)=>[i,...s]))};
 $('#uNext').onclick=()=>{shown=shown>=res.steps.length?1:shown+1;draw()};$('#uAll').onclick=()=>{shown=99;draw()};$('#uNew').onclick=()=>{g=randGraph();shown=1;draw()};$('#uAlg').onchange=$('#uMet').onchange=()=>{shown=1;draw()};draw()}

/* Gray code converter with the rule applied to every bit */
if($('#gOut')){const run=()=>{const s=$('#gIn').value.trim(),toGray=$('#gDir').value==='b',out=$('#gOut');if(!/^[01]{1,12}$/.test(s)){out.innerHTML='<p>Zadej 1 až 12 bitů, jen nuly a jedničky.</p>';return}
 let r=s[0];const why=['opiš'];for(let i=1;i<s.length;i++){if(toGray){r+=s[i-1]^s[i];why.push(`${s[i-1]}, ${s[i]}: ${s[i-1]===s[i]?'stejné':'různé'}`)}else{why.push(s[i]==='1'?'otoč '+r[i-1]:'opiš '+r[i-1]);r+=r[i-1]^s[i]}}
 const tr=(t,a)=>`<tr><th>${t}</th>${a.map(x=>`<td>${x}</td>`).join('')}</tr>`;out.innerHTML=`<div class="scroll"><table class="mx">${tr('Zadání',[...s])}${tr('Postup',why)}${tr('Výsledek',[...r].map(x=>`<b>${x}</b>`))}</table></div><p class="out">${r}</p><p>Desítkově ${parseInt(toGray?s:r,2)}.</p>`};
 $('#gIn').oninput=run;$('#gDir').onchange=run;run()}

/* landscape search: hill climbing, gradient descent, random and grid search */
if($('#mSvg')){const f=x=>x*x+8*(1-Math.cos(Math.PI*x)),d=x=>2*x+8*Math.PI*Math.sin(Math.PI*x),X=x=>(x+5)*66+10,Y=y=>275-y*6.2,c=v=>v.toFixed(2).replace('.',',').replace('-','−');let p,k,done,x,msg;
 const end=v=>{done=true;return Math.abs(v)<.3?' Globální minimum nalezeno.':' Uvázl v lokálním minimu.'},bestOf=()=>p.reduce((u,v)=>f(v)<f(u)?v:u);
 const draw=()=>{const m=$('#mSel').value;$('#mSo').textContent=c(+$('#mS').value);$('#mOo').textContent='±'+c(+$('#mO').value);$('#mS').disabled=m!=='hc'&&m!=='gd';$('#mO').disabled=m!=='hc';let a='';for(let i=0;i<=400;i++){const u=-5+i/40;a+=(i?'L':'M')+X(u).toFixed(1)+' '+Y(f(u)).toFixed(1)}let h='';
  if(m==='hc'){const o=+$('#mO').value,l=Math.max(-5,x-o),q=Math.min(5,x+o);h+=`<rect x="${X(l)}" y="8" width="${X(q)-X(l)}" height="271" fill="var(--pan)"/>`}
  h+=`<path d="${a}" fill="none" stroke="var(--c1)" stroke-width="2.5"/><line x1="10" x2="670" y1="280" y2="280" stroke="var(--line)"/>`;[-4,-2,0,2,4].forEach(v=>h+=`<text x="${X(v)}" y="296" text-anchor="middle" font-size="12" fill="var(--mut)">${String(v).replace('-','−')}</text>`);
  p.forEach(v=>h+=`<circle cx="${X(v)}" cy="${Y(f(v))}" r="4" fill="var(--mut)"/>`);const z=m==='hc'||m==='gd'?x:p.length?bestOf():null;if(z!==null)h+=`<circle cx="${X(z)}" cy="${Y(f(z))}" r="8" fill="var(--c4)"/>`;$('#mSvg').innerHTML=h;$('#mTxt').textContent=msg};
 const reset=()=>{const m=$('#mSel').value;p=[];k=0;done=false;x=+$('#mS').value;if(m==='hc'||m==='gd')p=[x];msg='Globální minimum je v x = 0.';draw()};
 $('#mNext').onclick=()=>{if(done)return;const m=$('#mSel').value;k++;
  if(m==='rs'){p.push(Math.random()*9.6-4.8);const b=bestOf();msg=`Pokusů ${k}, nejlepší x = ${c(b)}, výška ${c(f(b))}.`}
  if(m==='gr'){p.push(-4.5+(k-1)*.9);const b=bestOf();msg=`Bod mřížky ${k} z 11, nejlepší x = ${c(b)}, výška ${c(f(b))}.`;if(k===11){done=true;msg+=' Hotovo.'}}
  if(m==='gd'){const g=d(x);x-=.008*g;p.push(x);msg=`Krok ${k}: sklon ${c(g)}, posun proti sklonu na x = ${c(x)}.`;if(Math.abs(d(x))<.4)msg+=end(x)}
  if(m==='hc'){const n=Math.round(+$('#mO').value*10);let b=x;for(let i=-n;i<=n;i++){const v=Math.round((x+i/10)*10)/10;if(v>=-5&&v<=5&&f(v)<f(b)-1e-9)b=v}if(Math.abs(b-x)<1e-9)msg=`V okolí není bod s nižší hodnotou, konec v x = ${c(x)}.`+end(x);else{x=b;p.push(b);msg=`Krok ${k}: nejnižší bod okolí je x = ${c(b)}.`}}draw()};
 $('#mReset').onclick=reset;['mSel','mS','mO'].forEach(i=>$('#'+i).addEventListener('input',reset));reset()}

/* surrogate models: least-squares parabola, RBF interpolation, kriging with an uncertainty band */
if($('#sSvg')){const xs=[0,1,3,4,6.5],ys=[8,4,6,3,7],mu=5.6,X=x=>40+x*88,Y=y=>250-y*18,k=(a,b)=>Math.exp(-((a-b)**2)/2);
 const solve=(A,b)=>{A=A.map((r,i)=>[...r,b[i]]);const m=b.length;for(let i=0;i<m;i++){let p=i;for(let j=i+1;j<m;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[i],A[p]]=[A[p],A[i]];for(let j=0;j<m;j++)if(j!==i){const q=A[j][i]/A[i][i];for(let c=i;c<=m;c++)A[j][c]-=q*A[i][c]}}return A.map((r,i)=>r[m]/r[i])};
 const K=xs.map(a=>xs.map(b=>k(a,b))),w=solve(K,ys.map(y=>y-mu)),S=p=>xs.reduce((s,x)=>s+x**p,0),U=p=>xs.reduce((s,x,i)=>s+ys[i]*x**p,0),q=solve([[S(0),S(1),S(2)],[S(1),S(2),S(3)],[S(2),S(3),S(4)]],[U(0),U(1),U(2)]);
 const par=x=>q[0]+q[1]*x+q[2]*x*x,rbf=x=>mu+w.reduce((s,v,i)=>s+v*k(x,xs[i]),0),sd=x=>{const u=xs.map(a=>k(x,a)),z=solve(K,u);return 1.7*Math.sqrt(Math.max(0,1-u.reduce((s,v,i)=>s+v*z[i],0)))},path=f=>{let d='';for(let i=0;i<=140;i++)d+=(i?'L':'M')+X(i/20).toFixed(1)+' '+Y(f(i/20)).toFixed(1);return d};
 const txt=['Polynom: jediná parabola proložená všemi body metodou nejmenších čtverců, body obecně neprochází.','RBF: čárkovaně jednotlivé radiální funkce se středy ve změřených bodech, plně jejich součet, který prochází všemi body.','Kriging: podobná křivka doplněná pásem nejistoty, který je ve změřených bodech nulový a mezi nimi se rozšiřuje.'];
 const draw=m=>{let h='<line x1="40" x2="660" y1="268" y2="268" stroke="var(--line)"/>';for(let i=0;i<=7;i++)h+=`<text x="${X(i)}" y="302" text-anchor="middle" font-size="12" fill="var(--mut)">${i}</text>`;
  if(m===2){let a='',z='';for(let i=0;i<=140;i++){const x=i/20;a+=(i?'L':'M')+X(x)+' '+Y(rbf(x)+2*sd(x));z='L'+X(x)+' '+Y(rbf(x)-2*sd(x))+z}h+=`<path d="${a+z}Z" fill="var(--c1)" opacity=".2"/>`}
  if(m===1)xs.forEach((c,i)=>h+=`<path d="${path(x=>mu+w[i]*k(x,c))}" fill="none" stroke="var(--mut)" stroke-dasharray="5 4"/>`);
  h+=`<path d="${path(m?rbf:par)}" fill="none" stroke="var(--c1)" stroke-width="3"/>`;xs.forEach((x,i)=>h+=`<circle cx="${X(x)}" cy="${Y(ys[i])}" r="6" fill="var(--ink)"/>`);$('#sSvg').innerHTML=h;$('#sTxt').textContent=txt[m];$$('[data-sur]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sur===m));$$('[data-sur]').forEach(b=>b.style.borderColor=+b.dataset.sur===m?'var(--acc)':'')};
 $$('[data-sur]').forEach(b=>b.onclick=()=>draw(+b.dataset.sur));draw(0)}

/* one neuron: type weights and bias, watch the decision line move */
if($('#nSvg')){const f=(v,d=2)=>{const s=String(+(+v).toFixed(d));return s.replace('.',',').replace('-','−')},pr=v=>v<0?`(${f(v)})`:f(v),num=s=>{const v=parseFloat(String(s).replace(/−/g,'-').replace(',','.'));return Number.isFinite(v)?v:null};
 const ids=[['#nW1','#nR1'],['#nW2','#nR2'],['#nB','#nR3']],LOG={and:[[0,0,0,1],[1,1,-1.5]],or:[[0,1,1,1],[1,1,-.5]],nand:[[1,1,1,0],[-1,-1,1.5]],xor:[[0,1,1,0],null]};
 let w=[1,1,-2],pts=[],sol=null,lo=0,hi=1,q=null,msg='';
 const z=(x,y)=>w[0]*x+w[1]*y+w[2],out=(x,y)=>z(x,y)>=-1e-9?1:0,X=x=>30+(x-lo)/(hi-lo)*360,Y=y=>370-(y-lo)/(hi-lo)*360;
 /* points [x, y, wanted output]; the line task keeps a margin around its hidden line */
 const task=()=>{const t=$('#nTask').value;q=null;msg='';if(LOG[t]){lo=-.5;hi=1.5;pts=[[0,0],[0,1],[1,0],[1,1]].map((p,i)=>[...p,LOG[t][0][i]]);sol=LOG[t][1]}
  else{lo=-1;hi=6;const a=ri(3,6),c=ri(2,5),s=pick([1,1,-1]);sol=[s*c,s*a,-s*a*c];pts=[];for(let i=0;i<900&&pts.length<12;i++){const x=ri(0,11)/2,y=ri(0,11)/2,v=sol[0]*x+sol[1]*y+sol[2],k=v>0?1:0;if(Math.abs(v)<a*c*.15||pts.filter(p=>p[2]===k).length>5||pts.some(p=>Math.hypot(p[0]-x,p[1]-y)<.8))continue;pts.push([x,y,k])}}
  $('#nNew').disabled=!!LOG[t]};
 const clip=()=>{const c=[[lo,lo],[hi,lo],[hi,hi],[lo,hi]],o=[];c.forEach((p,i)=>{const n=c[(i+1)%4],a=z(...p),b=z(...n);if(a>=0)o.push(p);if((a>=0)!==(b>=0)){const t=a/(a-b);o.push([p[0]+t*(n[0]-p[0]),p[1]+t*(n[1]-p[1])])}});return o};
 const edge=()=>{const c=[[lo,lo],[hi,lo],[hi,hi],[lo,hi]],o=[];c.forEach((p,i)=>{const n=c[(i+1)%4],a=z(...p),b=z(...n);if((a>=0)!==(b>=0)){const t=a/(a-b);o.push([p[0]+t*(n[0]-p[0]),p[1]+t*(n[1]-p[1])])}});return o};
 const draw=()=>{let h='';const A=clip(),E=edge(),st=hi-lo>3?1:.5;if(A.length>2)h+=`<polygon points="${A.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' ')}" style="fill:var(--c6);opacity:.18"/>`;
  for(let v=lo;v<=hi+1e-9;v+=st)h+=`<line class="gr" x1="${X(v)}" x2="${X(v)}" y1="${Y(lo)}" y2="${Y(hi)}"${Math.abs(v)<1e-9?' style="stroke:var(--mut)"':''}/><line class="gr" x1="${X(lo)}" x2="${X(hi)}" y1="${Y(v)}" y2="${Y(v)}"${Math.abs(v)<1e-9?' style="stroke:var(--mut)"':''}/><text class="ax" x="${X(v)}" y="388">${f(v)}</text><text class="ax" x="14" y="${Y(v)+4}">${f(v)}</text>`;
  if(E.length===2)h+=`<line class="ed on" x1="${X(E[0][0])}" y1="${Y(E[0][1])}" x2="${X(E[1][0])}" y2="${Y(E[1][1])}"/>`;
  let ok=0;pts.forEach(([x,y,t])=>{const g=out(x,y)===t;ok+=g;if(!g)h+=`<circle cx="${X(x)}" cy="${Y(y)}" r="14" style="fill:none;stroke:var(--acc);stroke-width:3"/>`;h+=t?`<circle class="pa" cx="${X(x)}" cy="${Y(y)}" r="7"/>`:`<path class="pb" d="M${X(x)} ${Y(y)-8}l8 14h-16z"/>`});
  if(q)h+=`<rect class="pq" x="${X(q[0])-7}" y="${Y(q[1])-7}" width="14" height="14"/>`;$('#nSvg').innerHTML=h;
  $('#nOk').textContent=ok===pts.length?`Všechny body jsou správně.`:`Správně ${ok} z ${pts.length} bodů.`;
  const [a,c,b]=w;$('#nEq').innerHTML=a||c?`<b>Přímka:</b> ${pr(a)}·x₁ + ${pr(c)}·x₂ + ${pr(b)} = 0<br>${a?`osu x₁ protíná v ${f(-b/a)}`:'osu x₁ neprotíná'}, ${c?`osu x₂ v ${f(-b/c)}`:'osu x₂ neprotíná'}`:`Obě váhy jsou 0, přímka neexistuje. Výstup je všude ${b>=0?1:0}.`;
  $('#nPt').innerHTML=q?`<b>Bod (${f(q[0])}; ${f(q[1])}):</b> z = ${pr(a)}·${pr(q[0])} + ${pr(c)}·${pr(q[1])} + ${pr(b)} = ${f(z(...q))} → výstup <b>${out(...q)}</b>`:'<span class="gn">● má dát 1</span>, <span class="or">▲ má dát 0</span>. Špatně zařazené body jsou v kroužku.';
  $('#nMsg').innerHTML=msg};
 const put=(n,skip)=>{w=n;ids.forEach(([t,r],i)=>{if(skip!==t)$(t).value=f(w[i]);$(r).value=w[i]});draw()};
 ids.forEach(([t,r],i)=>{$(t).oninput=()=>{const v=num($(t).value);$(t).setAttribute('aria-invalid',v===null);if(v===null)return;msg='';const n=[...w];n[i]=v;put(n,t)};$(r).oninput=()=>{msg='';const n=[...w];n[i]=+$(r).value;put(n)}});
 $('#nTask').onchange=()=>{task();draw()};$('#nNew').onclick=()=>{task();draw()};
 $('#nSol').onclick=()=>{if(sol){msg='Správný je i každý kladný násobek těchto čísel.';put([...sol])}else{msg='Řešení neexistuje, funkce XOR není lineárně separabilní.';draw()}};
 /* one perceptron update on a misclassified point, eta = 0.5 */
 $('#nStep').onclick=()=>{const bad=pts.filter(p=>out(p[0],p[1])!==p[2]);if(!bad.length){msg='Všechny body jsou zařazeny správně, perceptron váhy nemění.';draw();return}
  const [x,y,t]=pick(bad),d=.5*(2*t-1);q=[x,y];const n=[w[0]+d*x,w[1]+d*y,w[2]+d];msg=`Bod (${f(x)}; ${f(y)}) měl dát ${t} a dal ${1-t}. S η = 0,5: w₁ ${d>0?'+':'−'} ${f(Math.abs(d*x))}, w₂ ${d>0?'+':'−'} ${f(Math.abs(d*y))}, b ${d>0?'+':'−'} 0,5.`;put(n)};
 /* one ADALINE epoch (LMS) over all points, targets -1 / +1 so that net = 0 is the boundary */
 $('#nAda').onclick=()=>{const e=hi-lo>3?.01:.1,n=[...w],mse=v=>pts.reduce((s,[x,y,t])=>s+((t?1:-1)-v[0]*x-v[1]*y-v[2])**2,0)/pts.length,m0=mse(n);if(m0>1e6){msg='Váhy jsou moc velké, zmenši je.';draw();return}
  pts.forEach(([x,y,t])=>{const d=e*((t?1:-1)-n[0]*x-n[1]*y-n[2]);n[0]+=d*x;n[1]+=d*y;n[2]+=d});const r=n.map(v=>+v.toFixed(3));msg=`Prošly všechny body, cíle −1 a +1, η = ${f(e)}. Průměrná kvadratická chyba: ${f(m0,3)} → ${f(mse(r),3)}. `;put(r)};
 $('#nSvg').onclick=e=>{const r=$('#nSvg').getBoundingClientRect(),k=400/r.width,g=hi-lo>3?10:20,c=v=>Math.round(Math.min(hi,Math.max(lo,v))*g)/g;q=[c(lo+((e.clientX-r.left)*k-30)/360*(hi-lo)),c(lo+(370-(e.clientY-r.top)*k)/360*(hi-lo))];draw()};
 task();put(w)}
}
