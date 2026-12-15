/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-uin',                     // = folder name; lowercase letters, digits and hyphens only
  code: 'BPC-UIN',
  name: 'Umělá inteligence',
  description: 'Prohledávání grafů a A*, genetické a další metaheuristické algoritmy, neuronové sítě od perceptronu po transformery.',
  exam: {
    scope: 'topics',                 // 'required' | 'topics' | 'summary'
    format: 'testy s více správnými odpověďmi, výpočty, nakresli a popiš',
    note: 'Nesprávná volba v testu body ubírá. Kalkulačka se hodí.'
  },
  // must-know set behind the shared filter = task types seen in the sample exam
  required: { name: 'Ukázka', tag: 'ukázka', dotTitle: 'typ úlohy z ukázkové zkoušky' },
  study: { level: 'bc', semester: 'winter' },
  tags: ['prohledávání', 'optimalizace', 'neuronové sítě'],
  // BPC-UIN accents: magenta + indigo; neutral tones are the shared defaults.
  colors: {
    acc:  ['#a3198f', '#ee86dc'],   // subject magenta
    onAcc: ['#ffffff', '#10191e'],
    acc2: ['#3f3fb5', '#8b92f6'],   // indigo
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
