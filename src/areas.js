// Plants mapped by the team in QGIS (SIRGAS 2000 / UTM 24S), read off the printed grid of each property map.
// Owners' names stay out on purpose: these are private properties. `lado` = which side of the point the map label goes.
// `meses` (1–12): the team's estimate (14/12/2026) from published flowering records and Ubajara's rainy season;
// Marmeleiro uses the survey's months. Onze-horas confirmed as setembro a março; Margaridas has no local period (empty).
export const areas = [
  {
    nome: 'Nova Veneza',
    municipio: 'Ubajara',
    lado: 'baixo',
    plantas: [
      { nome: 'Jurema-preta', cientifico: 'Mimosa tenuiflora', meses: [5, 6, 7, 8, 9], lat: -3.83517, lng: -41.01987 },
      { nome: 'Bamburral', cientifico: 'Mesosphaerum suaveolens', meses: [2, 3, 4, 5, 6], lat: -3.83515, lng: -41.01957 },
      { nome: 'Angico-de-bezerro', cientifico: 'Pityrocarpa moniliformis', meses: [1, 2, 3], lat: -3.83531, lng: -41.01946 },
      { nome: 'Juazeiro', cientifico: 'Sarcomphalus joazeiro', meses: [1, 11, 12], lat: -3.83540, lng: -41.01976 },
      { nome: 'Marmeleiro', cientifico: 'Croton blanchetianus', meses: [1, 2, 3, 4, 5, 6, 7, 10, 11, 12], lat: -3.83564, lng: -41.01979 },
      { nome: 'Sabiá', cientifico: 'Mimosa caesalpiniifolia', meses: [3, 4], lat: -3.83566, lng: -41.01943 },
      { nome: 'Mofumbo', cientifico: 'Combretum leprosum', meses: [2, 3, 4, 5], lat: -3.83588, lng: -41.01960 },
    ],
  },
  {
    nome: 'Sítio Azedo',
    municipio: 'Ubajara',
    lado: 'esquerda',
    plantas: [
      { nome: 'Hibisco', cientifico: 'Hibiscus rosa-sinensis', meses: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], lat: -3.82894, lng: -40.91695 },
      { nome: 'Vassourinha-de-botão', cientifico: 'Borreria verticillata', meses: [1, 2, 3, 4, 5], lat: -3.82903, lng: -40.91684 },
      { nome: 'Margaridão', cientifico: 'Tithonia diversifolia', meses: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], lat: -3.82908, lng: -40.91699 },
      { nome: 'Picão-de-padre', cientifico: 'Bidens pilosa', meses: [2, 3, 4, 9, 10], lat: -3.82919, lng: -40.91683 },
      { nome: 'Camará', cientifico: 'Lantana camara', meses: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], lat: -3.82928, lng: -40.91696 },
    ],
  },
  {
    nome: 'Sítio Laranjeiras',
    municipio: 'Ubajara',
    lado: 'direita',
    plantas: [
      { nome: 'Maçã-de-peru', cientifico: 'Nicandra physalodes', meses: [1, 2, 3, 4, 5, 12], lat: -3.82023, lng: -40.90977 },
      { nome: 'Flor-de-guarujá', cientifico: 'Turnera subulata', meses: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], lat: -3.82027, lng: -40.90944 },
      { nome: 'Guanxuma', cientifico: 'Sida rhombifolia', meses: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], lat: -3.82043, lng: -40.91004 },
      { nome: 'Canudo-de-pito', cientifico: 'Mabea fistulifera', meses: [1, 2, 3, 4, 5, 6, 7], lat: -3.82053, lng: -40.90944 },
      { nome: 'Cosmos-lilás', cientifico: 'Cosmos bipinnatus', meses: [2, 3, 4, 5], lat: -3.82057, lng: -40.90974 },
      { nome: 'Camará', cientifico: 'Lantana camara', meses: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], lat: -3.82085, lng: -40.90978 },
      { nome: 'Vassourinha-de-botão', cientifico: 'Borreria verticillata', meses: [1, 2, 3, 4, 5], lat: -3.82085, lng: -40.90944 },
    ],
  },
  {
    nome: 'Sítio Cajueiro',
    municipio: 'Ibiapina',
    lado: 'esquerda',
    plantas: [
      { nome: 'Margaridas', cientifico: 'Bellis perennis', meses: [], lat: -3.95043, lng: -40.86954 },
      { nome: 'Bougainville', cientifico: 'Bougainvillea spectabilis', meses: [3, 4, 5, 9, 10, 11], lat: -3.95068, lng: -40.86940 },
      { nome: 'Onze-horas', cientifico: 'Portulaca grandiflora', meses: [1, 2, 3, 9, 10, 11, 12], lat: -3.95092, lng: -40.86967 },
    ],
  },
]
