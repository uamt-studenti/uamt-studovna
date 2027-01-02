/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-sab',
  code: 'MPC-SAB',
  name: 'Funkční bezpečnost v průmyslové automatizaci',
  status: 'done',
  description: 'Od posouzení rizik k ověření stroje. Kryty a závory, PL a SIL, SISTEMA, bezpečnostní PLC, dokumentace a provoz.',
  exam: {
    scope: 'topics',
    format: 'Zápočet 30 b (min. 15 b), ústní zkouška 70 b (min. 35 b).',
    note: '30 otázek od vyučujících s odpověďmi a příklady.'
  },
  required: false,
  group: 'industrial-automation',
  study: { level: 'mgr', year: 1, semester: 'winter', kind: 'elective-required' },
  tags: ['funkční bezpečnost', 'sil', 'pl', 'posouzení rizik'],
  colors: {
    acc:    ['#bb4c0c', '#ee6517'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#087d65', '#12edc1'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2027-01'
});
