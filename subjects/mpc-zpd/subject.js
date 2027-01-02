/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-zpd',
  code: 'MPC-ZPD',
  name: 'Sběr, analýza a zpracování dat',
  status: 'done',
  description: 'Vzorkování, časové řady, konvoluce, korelace, DFT a FFT, spektrální analýza, filtry FIR a IIR, vlnky a spektrogramy.',
  exam: {
    scope: 'required',                // 'required' | 'topics' | 'summary'
    format: 'písemná, 70 b (min. 35)',
    note: 'Cvičení 30 b (min. 15) a uznaná zadání ze všech hodin.'
  },
  group: 'measurement',
  study: { level: 'mgr', year: 1, semester: 'winter', kind: 'required', state: true },
  tags: ['zpracování signálů', 'dft', 'fft', 'digitální filtry'],
  colors: {
    acc:    ['#17798c', '#21bede'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#d5233a', '#e86475'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2027-01'
});
