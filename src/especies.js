export const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']

// Repeats one petal path n times around the icon center (24×24 viewBox).
const petalas = (d, n) => Array.from({ length: n }, (_, i) => `<path d="${d}" transform="rotate(${(360 / n) * i} 12 12)"/>`).join('')
const miolo = (r) => `<circle cx="12" cy="12" r="${r}"/>`
const PETALA = 'M12 10c-3.6-2-3.2-7.2 0-8 3.2.8 3.6 6 0 8z'

// One simple stroke icon per flower shape, in the same style as the Lucide icons used elsewhere.
const ICONES = {
  trombeta: '<path d="M12 22v-6"/><path d="M10.5 16 7.5 7.5h9l-3 8.5z"/><path d="M7.5 7.5C5.6 6.6 5.8 3.8 8 3.6c.8-1.8 7.2-1.8 8 0 2.2.2 2.4 3 .5 3.9"/>',
  funil: miolo(9.5) + petalas('M12 9.5v-5', 5) + miolo(1.5),
  pompom: petalas('M12 8V2.5', 12) + miolo(3),
  tufo: '<path d="M12 22v-7M7 11h10l-2 4H9zM8 11 5.5 4M10.5 11 9.5 3M13.5 11l1-8M16 11l2.5-7"/>',
  cinco: petalas(PETALA, 5) + miolo(1.5),
  quatro: petalas(PETALA, 4) + miolo(1.5),
  estames: petalas('M12 6.5c-2.4-1-2.4-3.8 0-4.5 2.4.7 2.4 3.5 0 4.5z', 5) + petalas('M12 10.5V8', 8),
  estreita: petalas('M12 9.5c-1.5-2.4-1.5-5 0-7.5 1.5 2.5 1.5 5.1 0 7.5z', 5) + miolo(1.5),
  ervilha: '<path d="M12 12C6 11 4 7.5 5.5 4c3.5-2.5 9.5-2.5 13 0C20 7.5 18 11 12 12z"/><path d="M12 12c-3.5 1-4.5 5-2 8 1 1.2 3 1.2 4 0 2.5-3 1.5-7-2-8z"/>',
  espiga: '<path d="M12 22V6"/><circle cx="12" cy="4" r="2"/><circle cx="8" cy="8.5" r="2"/><circle cx="16" cy="8.5" r="2"/><circle cx="8" cy="14" r="2"/><circle cx="16" cy="14" r="2"/>',
  rosa: petalas('M12 9c-3.5-1.5-3.5-6 0-7 3.5 1 3.5 5.5 0 7z', 6) + miolo(3),
}

// The team's survey (equipe, Dec 2026); sorted below by flowering season. `meses` uses 1–12.
// `oferece`, `abelhas` and `seca` only hold what the survey states; `conferir` is what the team still has to confirm.
// `foto` = src/img/plantas/<id>.webp, only for species whose identification is not in doubt.
export const especies = [
  { id: 'cipo-uva', nome: 'Cipó-uva', cientifico: 'Cissus sicyoides', floracao: 'janeiro a junho', meses: [1, 2, 3, 4, 5, 6], icone: ICONES.quatro, ambiente: 'bordas de mata, cercas e áreas arbustivas', foto: { autor: 'Célio Moura Neto', licenca: 'CC BY-NC 4.0', fonte: 'https://www.inaturalist.org/observations/181208538', alt: 'Cacho de botões e flores esverdeadas do cipó-uva' } },
  { id: 'feijao-bravo', nome: 'Feijão-bravo', cientifico: 'Cratylia argentea', floracao: 'janeiro a junho', meses: [1, 2, 3, 4, 5, 6], icone: ICONES.ervilha, abelhas: 'Trigona sp.', ambiente: 'áreas abertas, arbustos e cultivos', conferir: 'meses de floração', foto: { autor: 'Célio Moura Neto', licenca: 'CC BY-NC 4.0', fonte: 'https://www.inaturalist.org/observations/182953359', alt: 'Flores roxas do feijão-bravo' } },
  { id: 'cipo-de-ouro', nome: 'Cipó-de-ouro', cientifico: 'Stigmaphyllon ciliatum', floracao: 'fevereiro a julho', meses: [2, 3, 4, 5, 6, 7], icone: ICONES.cinco, ambiente: 'vegetação arbustiva e bordas de mata', foto: { autor: 'Guilherme A. Fischer', licenca: 'CC BY-NC 4.0', fonte: 'https://www.inaturalist.org/observations/36798849', alt: 'Flor amarela de pétalas franjadas do cipó-de-ouro' } },
  { id: 'catingueira', nome: 'Catingueira', cientifico: 'Cenostigma bracteosum', floracao: 'fevereiro a maio', meses: [2, 3, 4, 5], icone: ICONES.cinco, ambiente: 'vegetação seca e áreas de transição', foto: { autor: 'leojales', licenca: 'CC BY-NC 4.0', fonte: 'https://www.inaturalist.org/observations/270006145', alt: 'Flores amarelas da catingueira' } },
  { id: 'jitiranda', nome: 'Jitiranda', cientifico: 'Ipomoea sp.', floracao: 'fevereiro a maio', meses: [2, 3, 4, 5], icone: ICONES.funil, ambiente: 'áreas abertas, pastagens e cercas', conferir: 'espécie exata' },
  { id: 'marmeleiro', nome: 'Marmeleiro', cientifico: 'Croton sonderianus', floracao: 'fevereiro e março', meses: [2, 3], icone: ICONES.espiga, oferece: 'néctar e pólen', abelhas: 'Apis mellifera', ambiente: 'Caatinga, carrasco e vegetação aberta', conferir: 'identificação e meses de floração' },
  { id: 'assa-peixe', nome: 'Assa-peixe', cientifico: 'Baccharis sp.', floracao: 'abril a setembro', meses: [4, 5, 6, 7, 8, 9], icone: ICONES.tufo, ambiente: 'áreas abertas, bordas de mata e arbustos', conferir: 'espécie exata' },
  { id: 'mentrasto', nome: 'Mentrasto', cientifico: 'Ageratum conyzoides', floracao: 'maio a agosto', meses: [5, 6, 7, 8], icone: ICONES.tufo, oferece: 'néctar', abelhas: 'Apis mellifera', ambiente: 'áreas abertas e bordas de cultivo', foto: { autor: 'Eric Fischer Rempe', licenca: 'CC BY-NC 4.0', fonte: 'https://www.inaturalist.org/observations/90244628', alt: 'Tufos de flores brancas do mentrasto' } },
  { id: 'aroeira', nome: 'Aroeira', cientifico: 'Myracrodruon urundeuva', floracao: 'julho a setembro', meses: [7, 8, 9], icone: ICONES.cinco, seca: true, ambiente: 'mata seca, Caatinga e áreas de transição', foto: { autor: 'Alexandre Callou Sampaio', licenca: 'CC BY-NC 4.0', fonte: 'https://www.inaturalist.org/observations/241776003', alt: 'Flores miúdas e amareladas da aroeira' } },
  { id: 'ipe', nome: 'Ipê', cientifico: 'Tabebuia sp.', floracao: 'julho a setembro', meses: [7, 8, 9], icone: ICONES.trombeta, seca: true, ambiente: 'mata seca, áreas de transição e cultivadas', conferir: 'espécie exata' },
  { id: 'pata-de-vaca', nome: 'Pata-de-vaca', cientifico: 'Bauhinia sp.', floracao: 'julho a novembro', meses: [7, 8, 9, 10, 11], icone: ICONES.estreita, ambiente: 'Caatinga, mata seca e áreas cultivadas', conferir: 'espécie exata' },
  { id: 'pitanga', nome: 'Pitanga', cientifico: 'Eugenia uniflora', floracao: 'agosto a dezembro', meses: [8, 9, 10, 11, 12], icone: ICONES.quatro, seca: true, oferece: 'néctar e pólen', abelhas: 'Apis mellifera, Melipona scutellaris, Trigona spinipes', ambiente: 'quintais, pomares e vegetação úmida', foto: { autor: 'Romi Galeota Lencina', licenca: 'CC BY 4.0', fonte: 'https://www.inaturalist.org/observations/183141888', alt: 'Flor branca da pitangueira' } },
  { id: 'gardenia', nome: 'Gardênia', cientifico: 'Gardenia jasminoides', floracao: 'setembro a novembro', meses: [9, 10, 11], icone: ICONES.rosa, ambiente: 'jardins e quintais', conferir: 'identificação' },
  { id: 'goiabeira', nome: 'Goiabeira', cientifico: 'Psidium guajava', floracao: 'setembro a novembro', meses: [9, 10, 11], icone: ICONES.estames, oferece: 'néctar e pólen', ambiente: 'quintais, pomares e áreas agrícolas', foto: { autor: 'Vitor Domingues', licenca: 'CC BY-NC 4.0', fonte: 'https://www.inaturalist.org/observations/96573935', alt: 'Flor branca da goiabeira, com muitos fios no centro' } },
  { id: 'araca', nome: 'Araçá', cientifico: 'Psidium sp.', floracao: 'setembro a novembro e janeiro', meses: [1, 9, 10, 11], icone: ICONES.estames, ambiente: 'pomares, quintais e vegetação nativa', conferir: 'espécie exata' },
  { id: 'celestina', nome: 'Celestina', cientifico: 'Ageratum houstonianum', floracao: 'outubro a janeiro', meses: [1, 10, 11, 12], icone: ICONES.tufo, ambiente: 'jardins e áreas abertas', conferir: 'identificação' },
  { id: 'angico-branco', nome: 'Angico-branco', cientifico: 'Anadenanthera colubrina', floracao: 'novembro a janeiro', meses: [1, 11, 12], icone: ICONES.pompom, ambiente: 'mata seca, Caatinga e áreas de transição', conferir: 'identificação' },
]

// Season = longest run of consecutive months, wrapping the year: outubro a janeiro starts in outubro,
// and Araçá (set–nov and jan) counts as set–nov. `fim` may pass 12 so wrapped seasons compare correctly.
// Runs of consecutive months as [início, fim], in calendar order of their start.
export const trechos = (meses) =>
  [...meses]
    .sort((a, b) => a - b)
    .filter((m) => !meses.includes(m === 1 ? 12 : m - 1))
    .map((ini) => {
      let fim = ini
      while (meses.includes((fim % 12) + 1)) fim++
      return [ini, fim]
    })
function temporada(meses) {
  if (meses.length === 12) return [1, 12]
  return trechos(meses).reduce((a, b) => (b[1] - b[0] > a[1] - a[0] ? b : a))
}
// By start month, then the one that ends first: the calendar reads as a staircase.
especies.sort((a, b) => {
  const [ia, fa] = temporada(a.meses)
  const [ib, fb] = temporada(b.meses)
  return ia - ib || fa - fb
})
