/* Each row connects a skill and a review question to the same explanation. */
{
  const topics = {
    signaly: 'Signály a vzorkování', rady: 'Časové řady a statistika',
    konvoluce: 'Konvoluce', korelace: 'Korelace',
    fourier: 'Fourierova transformace', spektrum: 'Spektrální analýza',
    filtry: 'Číslicové filtry', vlnky: 'Vlnky a časově-frekvenční analýza',
    kresleni: 'Čtení a kreslení'
  };
  const goals = {
    signaly: [
      ['deleni', 'Rozlišit čas, úroveň a předvídatelnost', 'Může mít vzorkovaný signál spojité hodnoty?'],
      ['energie', 'Spočítat energii, výkon a efektivní hodnotu', 'Jak se liší výkon trvalého tónu a konečného impulzu?'],
      ['stacionarita', 'Odlišit stacionaritu od ergodicity', 'Kdy lze průměrovat v čase místo přes realizace?'],
      ['retezec', 'Sestavit měřicí řetězec', 'Kam zařadit filtr proti aliasingu a proč?'],
      ['vzorkovani', 'Určit zdánlivou frekvenci po vzorkování', 'Které různé tóny dají stejné vzorky kosinu?']
    ],
    rady: [
      ['rozklad', 'Rozdělit řadu na složky', 'Jak se změní sezónní výkyv, když roste trend?'],
      ['modely', 'Rozlišit modely časové řady', 'Co v modelu vysvětluje čas a co minulá pozorování?'],
      ['regrese', 'Vysvětlit kritérium nejmenších čtverců', 'Co minimalizuje přímka proložená měřením?'],
      ['statistika', 'Zvolit míru polohy a rozptýlení', 'Kdy popíše střed dat lépe medián než průměr?'],
      ['momenty', 'Rozlišit obecné a centrální momenty', 'Jak od sebe odlišit výkon, rozptyl a šikmost?']
    ],
    konvoluce: [
      ['lti', 'Ověřit linearitu a časovou invarianci', 'Proč pro popis LTI systému stačí impulzní odezva?'],
      ['vypocet-konvoluce', 'Sečíst příspěvky k výstupnímu vzorku', 'Proč se při konvoluci jedna posloupnost obrací?'],
      ['vypocet-konvoluce', 'Určit délku lineární konvoluce', 'Jak souvisejí první a poslední index vstupů a výstupu?'],
      ['periodicka', 'Vysvětlit kruhový posun', 'Kam se přičte konec výsledku při příliš krátké periodě?'],
      ['periodicka', 'Převést konvoluci na součin spekter', 'Kolik nul doplnit před výpočtem pomocí FFT?']
    ],
    korelace: [
      ['zpozdeni', 'Spočítat korelaci pro zvolený posun', 'Jak závisí znaménko zpoždění na pořadí vstupů?'],
      ['autokorelace', 'Rozpoznat periodicitu z autokorelace', 'Kde hledat další maximum za nulovým posunem?'],
      ['kovariance', 'Odlišit korelaci a kovarianci', 'Co se změní po odečtení středních hodnot?'],
      ['pearson', 'Vyložit rozsah Pearsonova koeficientu', 'Proč nulová lineární korelace nemusí znamenat nezávislost?']
    ],
    fourier: [
      ['baze', 'Vysvětlit ortogonalitu a normování', 'Jak projekce izoluje jedinou složku signálu?'],
      ['dvojice', 'Rozlišit Fourierovu řadu a transformaci', 'Jak periodicita souvisí s čárovým spektrem?'],
      ['dft', 'Převést index DFT na frekvenci', 'Kde jsou v DFT uložené záporné frekvence?'],
      ['fft', 'Porovnat rozklady DIT a DIF', 'Co se při rychlém výpočtu rozdělí na dvě poloviny?'],
      ['hilbert', 'Sestavit analytický signál', 'Jak z Hilbertovy transformace získat obálku?']
    ],
    spektrum: [
      ['unik', 'Rozpoznat únik a chybu odečtu amplitudy', 'Co se stane, když záznam neobsahuje celý počet period?'],
      ['okna', 'Zvolit okno podle cíle měření', 'Kdy vadí široký hlavní lalok a kdy vysoké postranní laloky?'],
      ['doplneni', 'Odlišit hustotu mřížky a rozlišení', 'Proč doplnění nul nenahradí delší měření?'],
      ['psd', 'Přejít od hustoty výkonu k výkonu v pásmu', 'Co vyjadřuje plocha pod křivkou PSD?'],
      ['modulace', 'Rozlišit změnu amplitudy, fáze a frekvence', 'Co nese informaci u jednotlivých druhů modulace?'],
      ['kepstrum', 'Najít opakování ve spektru', 'Co říká poloha vrcholu v kepstru o rozestupu harmonických?']
    ],
    filtry: [
      ['prenos-filtru', 'Popsat filtr v čase a ve frekvenci', 'Jak spolu souvisejí impulzní odezva a frekvenční charakteristika?'],
      ['fir-iir', 'Rozlišit konečnou a nekonečnou odezvu', 'Která část rovnice vrací minulé výstupy na vstup výpočtu?'],
      ['skupinove-zpozdeni', 'Vyložit sklon fázové charakteristiky', 'Kdy se složky signálu zpozdí stejně?'],
      ['navrh', 'Stanovit pásma, zvlnění a útlum', 'Jak ovlivní šířka přechodového pásma návrh filtru?'],
      ['navrh', 'Vybrat metodu návrhu FIR a prototyp IIR', 'Které vlastnosti při návrhu vyměňuješ za strmější přechod?'],
      ['drift', 'Odstranit drift a šum s ohledem na tvar pulzu', 'Které řešení funguje i bez budoucích vzorků?']
    ],
    vlnky: [
      ['stft', 'Odvodit spektrogram z krátkodobé transformace', 'Co zobrazují osy a barva ve spektrogramu?'],
      ['stft', 'Zvolit délku časového okna', 'Proč dlouhé okno ztíží určení okamžiku rázu?'],
      ['vlnka', 'Vysvětlit posun a měřítko vlnky', 'Jak se mění sledovaná frekvence při roztažení vlnky?'],
      ['cwt-dwt', 'Porovnat spojitou a diskrétní transformaci', 'Které posuny a měřítka vybírá dyadický rozklad?'],
      ['cwt-dwt', 'Rozdělit dvojici na aproximaci a detail', 'Co vrátí detail Haarovy transformace pro stejné vzorky?']
    ],
    kresleni: [
      ['cary', 'Přejít mezi jednostranným a oboustranným spektrem', 'Které čáry při převodu nesmíš zdvojnásobit?'],
      ['soucin', 'Zakreslit spektrum součinu tónů', 'Co uděláš, když se dva komplexní příspěvky sejdou v jednom bodě?'],
      ['predfiltr', 'Porovnat spektra s předfiltrem a bez něj', 'Která čára se po vzorkování přeloží do základního pásma?'],
      ['cteni-dft', 'Odvodit vzorkování a trvání bloku z os grafu', 'Proč někdy dvojnásobek krajní frekvence dá chybný výsledek?'],
      ['zpet-do-casu', 'Načrtnout možný průběh podle spektra', 'Co musíš znát kromě amplitud pro přesnou rekonstrukci?']
    ]
  };
  const groups = column => Object.entries(goals).map(([key, rows]) =>
    [topics[key], rows.map(row => [row[column], row[0]])]);
  Studovna.guide = {
    required: groups(1), exam: groups(2), cardTopics: topics,
    cards: [
      ['signaly', 1, 'Kolik vzorků za sekundu dá perioda 2 ms?', '500. Vzorkovací frekvence je převrácená hodnota periody v sekundách.'],
      ['signaly', 1, 'Jak se při vzorkování 100 Hz projeví kosinus 72 Hz?', 'Stejně jako kosinus 28 Hz. Oba mají v okamžicích odběru shodné hodnoty.'],
      ['signaly', 1, 'Co udělá zdvojnásobení amplitudy s výkonem?', 'Výkon vzroste čtyřikrát, protože průměruješ druhé mocniny.'],
      ['signaly', 1, 'Proč nelze aliasing odstranit běžným digitálním filtrem?', 'Původní a přeložená složka už ve vzorcích zabírají stejnou frekvenci.'],
      ['rady', 1, 'Jak poznáš multiplikativní sezónnost?', 'Při dvojnásobné úrovni řady se přibližně zdvojnásobí i velikost sezónních výkyvů.'],
      ['rady', 1, 'Medián hodnot 2, 3, 5 a 90?', '4. U sudého počtu vezmi průměr dvou prostředních hodnot po seřazení.'],
      ['rady', 1, 'Jak se změní rozptyl při přičtení 5 ke všem vzorkům?', 'Nezmění se. O stejnou hodnotu se posune i průměr.'],
      ['rady', 1, 'Proč se v regresi čtvercují rezidua?', 'Chyby opačných znamének se nevyruší a velké odchylky mají větší váhu.'],
      ['konvoluce', 1, 'Kolik pozic má plná lineární konvoluce posloupností délek 4 a 6?', '9. Poslední možný index při číslování od nuly je 3 + 5 = 8.'],
      ['konvoluce', 1, 'Co udělá konvoluce s jednotkovým impulzem v počátku?', 'Vrátí původní posloupnost beze změny.'],
      ['konvoluce', 1, 'Co pošle LTI systém na výstup po impulzu o velikosti dvě v čase nula?', 'Při nulovém počátečním stavu dvojnásobek impulzní odezvy.'],
      ['konvoluce', 1, 'Co vznikne po inverzní DFT součinu dvou stejně dlouhých DFT?', 'Kruhová konvoluce s periodou rovnou délce transformace.'],
      ['korelace', 1, 'Co měří autokorelace při nulovém posunu bez normování u konečné posloupnosti?', 'Součet čtverců absolutních hodnot, tedy energii posloupnosti.'],
      ['korelace', 1, 'Jak se zpoždění o 6 vzorků při 2 kHz převede na čas?', '6 / 2000 s = 3 ms.'],
      ['korelace', 1, 'Je Pearsonův koeficient definovaný pro konstantní vstup?', 'Ne. Ve jmenovateli by byla nulová směrodatná odchylka.'],
      ['korelace', 1, 'Co dělá centrování dat?', 'Odečte od každé řady její průměr. Zůstávají odchylky kolem nuly.'],
      ['fourier', 1, 'Jaký je krok DFT při 800 Hz a 400 vzorcích bez doplnění nul?', '2 Hz. Vzorkovací frekvenci dělíš délkou transformace.'],
      ['fourier', 1, 'Který koeficient DFT zachytí konstantní složku?', 'Koeficient s indexem 0. U nenormované DFT je to součet vzorků.'],
      ['fourier', 1, 'Jaký je vztah FFT a DFT?', 'FFT je účinný postup výpočtu DFT. Oba dávají stejné spektrum.'],
      ['fourier', 1, 'Jak získáš obálku úzkopásmového signálu?', 'Vezmi absolutní hodnotu analytického signálu. Jeho imaginární část tvoří Hilbertova transformace.'],
      ['spektrum', 1, 'Co způsobí doplnění 64 vzorků na 256 bodů DFT?', 'Čtyřikrát hustší frekvenční mřížku při stejném pozorování.'],
      ['spektrum', 1, 'Které okno volit pro přesný odečet amplitudy izolovaného tónu?', 'Flat top. Malou chybu mezi čarami vykoupíš širokým hlavním lalokem.'],
      ['spektrum', 1, 'V jakých jednotkách je PSD napětí?', 'V²/Hz. Integrací přes frekvenční pásmo získáš střední kvadrát napětí v tomto pásmu.'],
      ['spektrum', 1, 'Které dvě postranní frekvence vytvoří tón 30 Hz při klasické AM nosné 500 Hz?', '470 a 530 Hz. Od frekvence nosné odečteš a přičteš modulační frekvenci.'],
      ['filtry', 1, 'Jaký řád má FIR s 9 koeficienty a nenulovým posledním členem?', 'Osmý. První člen patří aktuálnímu vzorku, poslední zpoždění o osm vzorků.'],
      ['filtry', 1, 'Co propustí dolní propust se ziskem 1 v nule z konstantního vstupu?', 'Po odeznění přechodového děje tutéž konstantu.'],
      ['filtry', 1, 'Jaké je skupinové zpoždění symetrického FIR délky 7?', 'Tři vzorky. Osa symetrie leží uprostřed mezi indexy 0 a 6.'],
      ['filtry', 1, 'Proč se kontrolují póly kauzálního IIR?', 'U přenosu po vykrácení musí pro stabilitu ležet všechny uvnitř jednotkové kružnice.'],
      ['vlnky', 1, 'Jak vznikne spektrogram ze STFT?', 'Pro každý časový rámec a frekvenci zobrazíš druhou mocninu absolutní hodnoty STFT.'],
      ['vlnky', 1, 'Co zlepší kratší okno STFT?', 'Přesněji lokalizuješ změnu v čase, ale hůře oddělíš blízké tóny.'],
      ['vlnky', 1, 'Jak zareaguje vlnka s nulovým průměrem na konstantní úsek?', 'Při úplném překrytí konstantním úsekem se kladné a záporné příspěvky vyruší.'],
      ['vlnky', 1, 'Co se v běžném víceúrovňovém DWT rozkládá dál?', 'Nízkofrekvenční aproximace. Detaily se uloží pro danou úroveň.'],
      ['kresleni', 1, 'Čáry na −7 a +7 Hz mají po 3 V. Jaká je amplituda skutečného tónu?', '6 V. Dvě protilehlé čáry tvoří jednu reálnou harmonickou složku.'],
      ['kresleni', 1, 'Jaké tóny vzniknou násobením dvou kosinů o frekvencích 4 a 11 Hz?', '7 Hz a 15 Hz. V oboustranném spektru uvidíš i jejich záporné protějšky.'],
      ['kresleni', 1, 'Úplná DFT má 13 různých binů s roztečí 4 Hz. Jaké je vzorkování?', '52 Hz. Nejvyšší kladný bin má jen 24 Hz, protože délka je lichá.'],
      ['kresleni', 1, 'Lze ze samotného modulu DFT jednoznačně určit první vzorek?', 'Obecně ne. Chybí fáze složek, tedy i informace o časovém posunutí.']
    ]
  };
}

/* Build plots only when the guide activates their chapter. */
{
  const S = Studovna, tau = 2 * Math.PI;
  const number = (v, d = 0, w = 1, sign = false) => S.nv(v, d, {w, sign});
  const axis = (label, min, max, step) => ({label, min, max, step});
  const point = (x, y, c) => ({x, y, shape: 'dot', c});
  function demo(name, control, model) {
    const host = document.getElementById('demo-' + name);
    S.whenHot(host, () => {
      host.classList.add('card');
      const [input, graph, result] = ['div', 'div', 'p'].map(tag => host.appendChild(document.createElement(tag)));
      result.setAttribute('aria-live', 'polite');
      const plots = [];
      function draw({value}) {
        const {output, ...spec} = model(control.int ? Math.round(value) : value);
        if (spec.panels) graph.classList.add('proc');
        (spec.panels || [spec]).forEach((panel, i) => {
          if (plots[i]) plots[i].update(panel);
          else plots.push(S.plot(graph.appendChild(document.createElement('div')), panel));
        });
        result.innerHTML = output;
      }
      draw(S.ui.controls(input, [{id: 'value', ...control}], draw));
    });
  }

  demo('signaly', {label: 'Frekvence kosinu', min: 0, max: 100, step: 0.1, value: 80, unit: 'Hz'}, f => {
    const alias = Math.min(f, 100 - f);
    const signal = hz => t => Math.cos(tau * hz * t / 1000);
    return {
      x: axis('t [ms]', 0, 100, 20), y: axis('x(t)', -1.2, 1.2, 0.5),
      series: [
        {fn: signal(f), n: 600, c: 1, label: 'vstup'},
        {fn: signal(alias), n: 600, c: 2, dash: 'dash', label: 'obraz do 50 Hz'}
      ],
      marks: Array.from({length: 11}, (_, i) => point(10 * i, signal(f)(10 * i), 3)),
      output: 'Frekvence v základním pásmu ' + number(alias, 1, 4) + ' Hz. Body označují vzorky po 10 ms.'
    };
  });

  demo('rady', {label: 'Třetí měření', min: 0, max: 6, step: 0.1, value: 5}, y => {
    const slope = (y - 1) / 2, offset = (3 + y) / 3 - slope;
    const line = x => slope * x + offset;
    const values = [1, 2, y];
    return {
      x: axis('čas', -0.1, 2.1, 1), y: axis('hodnota', -0.5, 6.5, 1),
      series: [
        {data: [[0, line(0)], [2, line(2)]], c: 1, label: 'regresní přímka'},
        ...values.map((v, i) => ({data: [[i, v], [i, line(i)]], c: 2, dash: 'dash', label: i === 0 ? 'odchylka' : ''}))
      ],
      marks: values.map((v, i) => point(i, v, 3)),
      output: 'Směrnice ' + number(slope, 2, 5, true) + ' · součet čtverců odchylek ' +
        number(values.reduce((sum, v, i) => sum + (v - line(i)) ** 2, 0), 2, 4)
    };
  });

  /* The two operations differ in the direction of indexing the second signal. */
  function overlap(name, second, min, max, start, reverse) {
    demo(name, {label: reverse ? 'Index výstupu k' : 'Posun k', min, max, step: 1, int: true, value: start}, k => {
      const first = [1, 2, 1];
      const shifted = i => second[reverse ? k - i : i + k] ?? 0;
      const products = first.map((v, i) => v * shifted(i));
      const lo = reverse ? -2 : -5, hi = reverse ? 5 : 10;
      const steps = fn => Array.from({length: hi - lo + 1}, (_, i) => [lo + i, fn(lo + i)]);
      return {
        x: axis('index n', lo, hi, reverse ? 1 : 2), y: axis('hodnota', -1.3, 2.4, 1),
        series: [
          {data: steps(i => first[i] ?? 0), step: true, c: 1, label: 'x[n]'},
          {data: steps(shifted), step: true, c: 2, dash: 'dash', label: reverse ? 'h[k − n]' : 'y[n + k]'}
        ],
        output: 'Součiny pro n od 0 do 2<br>' + products.map(p => reverse ? '(' + number(p, 0, 2, true) + ')' : number(p)).join(' + ') +
          ' = ' + number(products.reduce((a, b) => a + b), 0, 2, reverse)
      };
    });
  }
  overlap('konvoluce', [1, -1], 0, 3, 1, true);
  overlap('korelace', [0, 0, 1, 2, 1], -4, 4, 1, false);

  const spectrumAxes = {
    x: axis('f [Hz]', 0, 32, 4), y: axis('amplituda', 0, 1.1, 0.25)
  };
  demo('fourier', {label: 'Frekvence tónu', min: 1, max: 30, value: 8, int: true, step: 1, unit: 'Hz'}, f => ({
    ...spectrumAxes, tip: false,
    series: [{data: [[f, 0], [f, 1]], c: 1, label: 'jednostranné spektrum'}],
    marks: [point(f, 1, 1)],
    output: 'Indexy v oboustranné DFT ' + number(f, 0, 2) + ' a ' + number(64 - f, 0, 2) + ' · krok 1 Hz'
  }));

  /* One-sided amplitude, corrected for each window's coherent gain. */
  function amplitudes(f, hann) {
    const N = 64;
    const weights = Array.from({length: N}, (_, n) => hann ? (1 - Math.cos(tau * n / N)) / 2 : 1);
    const sum = weights.reduce((a, b) => a + b);
    const samples = weights.map((w, n) => w * Math.cos(tau * f * n / N));
    return Array.from({length: N / 2 + 1}, (_, k) => {
      let re = 0, im = 0;
      samples.forEach((v, n) => {
        re += v * Math.cos(tau * k * n / N);
        im -= v * Math.sin(tau * k * n / N);
      });
      const scale = k === 0 || k === N / 2 ? 1 : 2;
      return [k, scale * Math.hypot(re, im) / sum];
    });
  }
  demo('spektrum', {label: 'Frekvence tónu', min: 6, max: 24, step: 0.01, value: 12.5, unit: 'Hz'}, f => {
    const rect = amplitudes(f, false), hann = amplitudes(f, true);
    const peak = data => number(Math.max(...data.map(p => p[1])), 3, 5);
    // Keep both stems at the actual DFT frequency.
    const stems = (data, c, label) => data.map(([k, a]) => ({
      data: [[k, 0], [k, a]], c, dash: c === 2 ? 'dash' : undefined, label: k === 0 ? label : ''
    }));
    return {
      ...spectrumAxes, tip: false,
      series: [...stems(rect, 1, 'obdélník'), ...stems(hann, 2, 'Hann')],
      // Tiny dots at the baseline conceal adjacent bins on a phone. Keep every stem.
      marks: [...rect, ...hann].flatMap(([x, y], i) => y < 0.035 ? [] : [{
        x, y, c: i < rect.length ? 1 : 2, shape: i < rect.length ? 'dot' : 'o', size: 3
      }]),
      output: 'Nejvyšší čára po korekci zisku okna<br>Obdélník ' + peak(rect) + ' · Hann ' + peak(hann)
    };
  });

  demo('modulace', {label: 'Frekvence zprávy', min: 5, max: 40, step: 0.1, value: 15, unit: 'Hz'}, f => {
    const lines = [[500, 1, 1], [500 - f, 0.3, 2], [500 + f, 0.3, 2]];
    return {
      x: axis('f [Hz]', 450, 550, 20), y: axis('amplituda [V]', 0, 1.1, 0.2), tip: false,
      series: lines.map(([x, y, c], i) => ({
        data: [[x, 0], [x, y]], c, label: ['nosná', 'postranní složky', ''][i]
      })),
      marks: lines.map(([x, y, c]) => point(x, y, c)),
      output: 'Postranní čáry ' + number(500 - f, 1, 5) + ' a ' + number(500 + f, 1, 5) + ' Hz'
    };
  });

  demo('filtry', {label: 'Délka průměru M', min: 2, max: 12, value: 5, step: 1, int: true}, m => ({
    x: axis('f [Hz]', 0, 50, 10), y: axis('|H|', 0, 1.1, 0.25),
    series: [{fn: f => {
      const u = Math.PI * f / 100;
      return u === 0 ? 1 : Math.abs(Math.sin(m * u) / (m * Math.sin(u)));
    }, n: 1200, label: 'klouzavý průměr', c: 1}],
    marks: [point(100 / m, 0, 2)],
    output: 'První nula ' + number(100 / m, 2, 5) + ' Hz · zpoždění ' + number((m - 1) * 5, 0, 2) + ' ms'
  }));

  demo('vlnky', {label: 'Druhý vzorek b', min: 0, max: 8, value: 2, step: 0.1}, b => {
    const low = (4 + b) / Math.SQRT2, high = (4 - b) / Math.SQRT2;
    return {
      x: axis('index vzorku n', 0, 2, 1), y: axis('hodnota', -0.5, 8.5, 2),
      series: [
        {data: [[0, 4], [1, b], [2, b]], c: 1, step: true, label: 'vzorky'},
        {data: [[0, (4 + b) / 2], [2, (4 + b) / 2]], c: 2, dash: 'dash', label: 'průměr'}
      ],
      output: 'Aproximace ' + number(low, 2, 4) + ' · detail ' + number(high, 2, 5, true)
    };
  });

  // A pair of panels shares the same input so the effect stays directly comparable.
  const lines = (title, bins, x, y, color) => ({
    title, x, y, tip: false, left: 52, h: 238,
    series: bins.map(([f, a]) => ({data: [[f, 0], [f, a]], c: color})),
    marks: bins.map(([f, a]) => ({...point(f, a, color), size: 3}))
  });
  const symmetric = (f, a) => [[-f, a], [f, a]];
  demo('soucin', {label: 'Frekvence prvního tónu', min: 2, max: 9, step: 1, value: 4, int: true, unit: 'Hz'}, f => {
    const x = axis('f [Hz]', -24, 24, 8), y = axis('velikost', 0, 2.4, 1);
    return {
      panels: [
        lines('Součet v čase', [...symmetric(f, 1), ...symmetric(12, 2)], x, y, 1),
        lines('Součin v čase', [...symmetric(12 - f, 2), ...symmetric(12 + f, 2)], x, y, 2)
      ],
      output: 'Kladné frekvence součinu ' + number(12 - f, 0, 2) + ' a ' + number(12 + f, 0, 2) + ' Hz'
    };
  });

  demo('predfiltr', {label: 'Rušivý tón', min: 70, max: 100, step: 0.1, value: 90, unit: 'Hz'}, f => {
    const x = axis('f [Hz]', 0, 60, 10), y = axis('amplituda [V]', 0, 2.4, 1);
    return {
      panels: [
        lines('Bez filtru', [[12, 2], [120 - f, 1]], x, y, 2),
        lines('S filtrem před odběrem', [[12, 2]], x, y, 1)
      ],
      output: 'Zdánlivá frekvence rušení ' + number(120 - f, 1, 4) + ' Hz'
    };
  });

  // An odd length has no Nyquist bin. Compute the sampled spectrum, including leakage.
  demo('mrizka', {label: 'Frekvence tónu', min: 4, max: 10, step: 0.1, value: 6, unit: 'Hz'}, f => {
    const N = 15;
    const bins = Array.from({length: N}, (_, i) => {
      const k = i - 7;
      let re = 0, im = 0;
      for (let n = 0; n < N; n++) {
        const sample = 1 + 2 * Math.cos(tau * f * n / 30);
        re += sample * Math.cos(tau * k * n / N);
        im -= sample * Math.sin(tau * k * n / N);
      }
      return [2 * k, Math.hypot(re, im) / N];
    });
    return {
      ...lines('Oboustranná DFT', bins, axis('f [Hz]', -15, 15, 4), axis('|X| / N [V]', -0.08, 1.35, 0.3), 1),
      output: 'Period v bloku ' + number(f / 2, 2, 4) + ' · krok 2 Hz'
    };
  });

  demo('faze', {label: 'Počáteční fáze', min: -180, max: 180, step: 1, int: false, value: 0, unit: '°'}, deg => {
    const wave = t => 1 + 2 * Math.cos(tau * (6 * t + deg / 360));
    return {
      panels: [
        lines('Velikost spektra', [[-6, 1], [0, 1], [6, 1]], axis('f [Hz]', -12, 12, 6), axis('|X| / N [V]', 0, 1.3, 0.5), 1),
        {
          title: 'Průběh a vzorky', h: 238, left: 52,
          x: axis('t [s]', 0, 0.5, 0.1), y: axis('x [V]', -1.3, 3.3, 1),
          series: [{fn: wave, c: 2, n: 300}],
          marks: Array.from({length: 15}, (_, n) => point(n / 30, wave(n / 30), 1))
        }
      ],
      output: 'První vzorek ' + number(wave(0), 2, 5, true) + ' V · průměr 1 V'
    };
  });
}
