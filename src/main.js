import '@fontsource-variable/nunito'
import '@fontsource/caveat/700.css'
import 'leaflet/dist/leaflet.css'
import './style.css'
import L from 'leaflet'
import { createIcons, House, Flower2, MapPin, Info, Mail, Menu, X, Search, ChevronRight, CalendarDays, Leaf, Check, ShieldCheck, TreeDeciduous, Ban, Recycle, Heart, Construction, Maximize2 } from 'lucide'
import { especies, MESES } from './especies.js'
import { areas } from './areas.js'

const icons = { House, Flower2, MapPin, Info, Mail, Menu, X, Search, ChevronRight, CalendarDays, Leaf, Check, ShieldCheck, TreeDeciduous, Ban, Recycle, Heart, Construction, Maximize2 }
const desenharIcones = () => createIcons({ icons, attrs: { 'aria-hidden': 'true' } })

const $ = (s) => document.querySelector(s)
const mesAtual = new Date().getMonth() + 1
// For matching only: no accents, and hyphens count as spaces ("cipo de ouro" finds Cipó-de-ouro).
const semAcento = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const fotos = import.meta.glob('./img/plantas/*.webp', { eager: true, import: 'default' })

/* ---------- Menu (mobile) ---------- */
const menuBtn = $('#menu-btn')
const menu = $('#menu')
function abrirMenu(aberto) {
  menuBtn.setAttribute('aria-expanded', aberto)
  menu.classList.toggle('hidden', !aberto)
  menuBtn.querySelector('svg').outerHTML = `<i data-lucide="${aberto ? 'x' : 'menu'}"></i>`
  desenharIcones()
}
menuBtn.addEventListener('click', () => abrirMenu(menuBtn.getAttribute('aria-expanded') !== 'true'))
menu.addEventListener('click', (e) => e.target.closest('a') && menuBtn.offsetParent && abrirMenu(false))
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
    abrirMenu(false)
    menuBtn.focus()
  }
})

/* ---------- Link ativo conforme a rolagem ---------- */
const links = [...menu.querySelectorAll('a')]
// #mapas sits inside #flores, so track every target in the band and mark the last one in menu order (the innermost).
const naFaixa = new Set()
const espiao = new IntersectionObserver(
  (entradas) => {
    for (const e of entradas) e.isIntersecting ? naFaixa.add(`#${e.target.id}`) : naFaixa.delete(`#${e.target.id}`)
    const atual = links.findLast((a) => naFaixa.has(a.hash))
    if (atual) links.forEach((a) => a.setAttribute('aria-current', a === atual))
  },
  { rootMargin: '-45% 0px -50% 0px' },
)
links.forEach((a) => espiao.observe(document.getElementById(a.hash.slice(1))))

/* ---------- Espécies: busca + filtro por mês ---------- */
// ?mes=12 opens the page already filtered (useful for a QR code at the event).
const mesDaUrl = Number(new URLSearchParams(location.search).get('mes'))
const filtro = { texto: '', mes: mesDaUrl >= 1 && mesDaUrl <= 12 ? mesDaUrl : 0 } // mes 0 = todos

const MARCA_HOJE = 'ring-2 ring-tinta ring-offset-1 ring-offset-favo'
const celula = (floresce, n) =>
  `${floresce ? 'bg-mel text-tinta' : 'bg-tinta/[0.06] text-tinta/60'}${n === mesAtual ? ` ${MARCA_HOJE}` : ''}`

function faixaMeses(meses) {
  const celulas = MESES.map(
    (m, i) => `<span class="grid h-7 place-items-center rounded-md text-xs font-extrabold uppercase ${celula(meses.includes(i + 1), i + 1)}">${m[0]}</span>`,
  ).join('')
  const nomes = meses.length === 12 ? 'todos os meses' : meses.map((n) => MESES[n - 1]).join(', ')
  return `<div class="mb-4 grid grid-cols-12 gap-1" role="img" aria-label="Floresce em ${nomes}">${celulas}</div>`
}

const fato = (rotulo, valor) => (valor ? `<p><b>${rotulo}:</b> ${valor}</p>` : '')

// Collapsed on phones, where 17 open cards would push everything else far down; open from tablets up.
function cartao(e, aberto) {
  const pendente = [!e.oferece && 'o que oferece às abelhas', e.conferir].filter(Boolean).join('; ')
  return `
  <li id="esp-${e.id}" style="view-transition-name: esp-${e.id}">
    <details ${aberto ? 'open' : ''} class="group h-full overflow-hidden rounded-2xl border border-tinta/10 bg-favo">
      <summary class="flex cursor-pointer list-none items-center gap-3 p-4">
        <span class="marcador size-10 shrink-0">${iconeSvg(e, 'size-6')}</span>
        <div class="flex-1">
          <h4 class="text-lg leading-tight font-extrabold">${e.nome}</h4>
          <p class="text-sm text-tinta/75 italic">${e.cientifico}</p>
        </div>
        <i data-lucide="chevron-right" class="size-5 shrink-0 transition-transform group-open:rotate-90"></i>
      </summary>
      ${
        e.foto
          ? `<div class="relative mb-4">
        <img src="${fotos[`./img/plantas/${e.id}.webp`]}" alt="${e.foto.alt}" width="800" height="533" loading="lazy" class="aspect-3/2 w-full object-cover" />
        <a href="${e.foto.fonte}" target="_blank" rel="noopener" class="credito top-1.5 right-1.5" title="Ver foto original e licença">© ${e.foto.autor} · ${e.foto.licenca}<span class="sr-only"> (abre em nova aba)</span></a>
      </div>`
          : `<div class="favo mb-4 hidden aspect-3/2 place-items-center bg-mel/25 sm:grid" aria-hidden="true"><span class="marcador size-24">${iconeSvg(e, 'size-14')}</span></div>`
      }
      <div class="px-4 pb-5">
        ${faixaMeses(e.meses)}
        ${e.seca ? '<p class="mb-2 inline-block rounded-full bg-mel px-3 py-0.5 text-xs font-extrabold">Alimento na seca</p>' : ''}
        <div class="space-y-1 text-sm">
          ${fato('Floração', e.floracao)}
          ${fato('Oferece às abelhas', e.oferece)}
          ${fato('Abelhas registradas', e.abelhas && `<i>${e.abelhas}</i>`)}
          ${fato('Ambiente provável', e.ambiente)}
        </div>
        ${pendente ? `<p class="mt-3 text-sm text-tinta/75 italic">Ainda em confirmação: ${pendente}.</p>` : ''}
      </div>
    </details>
  </li>`
}

const iconeSvg = (e, classe) =>
  `<svg viewBox="0 0 24 24" class="${classe}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e.icone}</svg>`

const linhaCalendario = (e) => `
  <tr>
    <th scope="row" class="pr-1 text-left text-xs font-bold sm:text-sm"><a href="#esp-${e.id}" class="block truncate py-1 underline decoration-tinta/25 underline-offset-4 hover:decoration-tinta">${iconeSvg(e, 'mr-1.5 inline size-4 align-[-3px]')}${e.nome}</a></th>
    ${MESES.map((_, i) => `<td class="h-7 rounded-md ${celula(e.meses.includes(i + 1), i + 1)}">${e.meses.includes(i + 1) ? '<span class="mx-auto block size-1.5 rounded-full bg-tinta sm:size-2"></span><span class="sr-only">floresce</span>' : ''}</td>`).join('')}
  </tr>`

/* ---------- Mapa ---------- */
const mapa = L.map('mapa', { dragging: !L.Browser.mobile }) // phones: one finger scrolls the page, not the map
const ruas = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(mapa)
const satelite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  maxZoom: 19,
  maxNativeZoom: 17, // Esri serves a "no data" tile above z17 around Ubajara; upscale z17 instead
  attribution: '&copy; Esri, Maxar, Earthstar Geographics',
})
L.control.layers({ Ruas: ruas, 'Satélite': satelite }, null, { position: 'bottomleft' }).addTo(mapa)
L.control.scale({ imperial: false }).addTo(mapa)

// The survey and the maps cover different plants, so the map does not follow the month filter.
const ZOOM_PLANTAS = 16 // from here on the plants show instead of the area labels
const limites = (a) => L.latLngBounds(a.plantas.map((p) => [p.lat, p.lng]))
const limitesGerais = L.latLngBounds(areas.map((a) => limites(a).getCenter()))

const camadaAreas = L.layerGroup(
  areas.map((a) =>
    L.marker(limites(a).getCenter(), {
      keyboard: false, // the real button inside takes focus; Leaflet markers ignore Enter
      icon: L.divIcon({ className: `area area-${a.lado}`, html: `<button type="button">${a.nome}</button>`, iconSize: [0, 0] }),
    }).on('click', ({ originalEvent }) => {
      irPara(a)
      if (!originalEvent.detail) $('#mapa-voltar').focus() // pressed by keyboard: the label just left the map
    }),
  ),
)
const camadaPlantas = L.layerGroup(
  areas.flatMap((a) =>
    a.plantas.map((p) => {
      const esquerda = p.lng < limites(a).getCenter().lng + 1e-6 // labels point outwards so they do not pile up
      return L.circleMarker([p.lat, p.lng], { radius: innerWidth >= 1024 ? 12 : 8, color: '#141414', weight: 2, fillColor: '#f7c51e', fillOpacity: 1, interactive: false })
        .bindTooltip(p.nome, { permanent: true, direction: esquerda ? 'left' : 'right', offset: [esquerda ? -8 : 8, 0], className: 'rotulo-planta' })
    }),
  ),
)
mapa.on('zoomend', () => {
  const perto = mapa.getZoom() >= ZOOM_PLANTAS
  mapa.removeLayer(perto ? camadaAreas : camadaPlantas).addLayer(perto ? camadaPlantas : camadaAreas)
  if (!perto) mostrarArea() // zoomed out by hand
})

const totalPlantas = areas.reduce((n, a) => n + a.plantas.length, 0)
function mostrarArea(area) {
  $('#mapa-estado').innerHTML = area ? `<b>${area.nome}</b> · ${area.municipio}` : `<b>${totalPlantas} plantas</b> em ${areas.length} áreas`
  $('#mapa-voltar').hidden = !area
  document.querySelectorAll('#lista-areas button').forEach((b) => b.setAttribute('aria-pressed', areas[b.dataset.area] === area))
}
function irPara(area) {
  mapa.removeLayer(area ? ruas : satelite).addLayer(area ? satelite : ruas)
  // wide side padding leaves room for the plant names
  mapa.fitBounds(area ? limites(area) : limitesGerais, area ? { paddingTopLeft: [125, 60], paddingBottomRight: [105, 60], maxZoom: 19 } : { paddingTopLeft: [50, 30], paddingBottomRight: [62, 30] })
  mostrarArea(area)
}
// From outside the map: scroll to the whole card, or the sticky header hides its top bar.
function abrirArea(i) {
  irPara(areas[i])
  $('#mapa-card').scrollIntoView({ block: 'nearest' })
}
$('#lista-areas').innerHTML = areas
  .map(
    (a, i) => `<li><button type="button" data-area="${i}" class="flex w-full items-start gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-mel/30 aria-pressed:bg-mel/40">
    <span class="marcador size-9 shrink-0 font-extrabold" aria-hidden="true">${a.plantas.length}</span>
    <span class="flex-1"><span class="block font-bold">${a.nome} <span class="font-normal text-tinta/75">· ${a.municipio}</span></span><span class="block text-sm text-tinta/75">${a.plantas.map((p) => p.nome).join(', ')}</span></span>
    <i data-lucide="chevron-right" class="mt-2 size-5 shrink-0"></i>
  </button></li>`,
  )
  .join('')
$('#lista-areas').addEventListener('click', (ev) => {
  const botao = ev.target.closest('button[data-area]')
  if (botao) abrirArea(botao.dataset.area)
})
$('#mapa-voltar').addEventListener('click', () => irPara())
irPara()

function renderizar() {
  const termo = semAcento(filtro.texto)
  const achadas = especies.filter((e) => semAcento(`${e.nome} ${e.cientifico} ${e.oferece ?? ''}`).includes(termo))
  const visiveis = achadas.filter((e) => !filtro.mes || e.meses.includes(filtro.mes))
  const largo = matchMedia('(min-width: 640px)').matches // cards start collapsed on phones
  const abertos = new Set([...document.querySelectorAll('#lista-especies details[open]')].map((d) => d.parentElement.id))
  $('#lista-especies').innerHTML = visiveis.map((e) => cartao(e, largo || visiveis.length === 1 || abertos.has(`esp-${e.id}`))).join('')
  $('#especies-titulo').hidden = !visiveis.length
  // Most mapped plants are not in the survey, so the search points to them on the map.
  const noMapa = termo ? areas.flatMap((a, i) => a.plantas.filter((p) => semAcento(p.nome).includes(termo)).map((p) => ({ ...p, area: a.nome, i }))) : []
  $('#busca-mapa').innerHTML = noMapa
    .map((p) => `<button type="button" data-area="${p.i}" class="chip gap-2 normal-case"><i data-lucide="map-pin" class="size-4"></i>${p.nome} no mapa: ${p.area}</button>`)
    .join('')
  $('#calendario tbody').innerHTML = visiveis.map(linhaCalendario).join('')
  $('#calendario').parentElement.classList.toggle('hidden', !visiveis.length)
  $('#vazio').classList.toggle('hidden', visiveis.length > 0 || noMapa.length > 0)
  $('#vazio p').textContent = achadas.length
    ? achadas.map((e) => `${e.nome} não floresce em ${MESES[filtro.mes - 1]}. Época: ${e.floracao}.`).join(' ')
    : 'Nenhuma espécie encontrada com esses filtros.'
  const n = visiveis.length
  $('#contagem').textContent = !n && noMapa.length ? 'Encontrada só no mapa' :
    (n === 1 ? '1 espécie' : `${n} espécies`) + (filtro.mes ? ` florescendo em ${MESES[filtro.mes - 1]}` : '')
  document.querySelectorAll('#meses .chip').forEach((c) => c.setAttribute('aria-pressed', Number(c.value) === filtro.mes))
  document.querySelectorAll('#calendario thead th[data-mes]').forEach((th) => {
    th.classList.toggle('bg-tinta', Number(th.dataset.mes) === filtro.mes)
    th.classList.toggle('text-mel', Number(th.dataset.mes) === filtro.mes)
  })
  desenharIcones()
}

function atualizar(mudanca) {
  Object.assign(filtro, mudanca)
  const url = new URL(location)
  filtro.mes ? url.searchParams.set('mes', filtro.mes) : url.searchParams.delete('mes')
  history.replaceState(null, '', url)
  const animar = document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches
  animar ? document.startViewTransition(renderizar) : renderizar()
}

// Shortcuts span half the mobile grid; months fill two rows of six below them.
const chip = (valor, rotulo, extra = '') =>
  `<button type="button" class="chip ${extra}" value="${valor}" aria-pressed="false">${rotulo}</button>`
$('#meses').innerHTML = [
  chip(0, 'Todos', 'col-span-3'),
  chip(mesAtual, `Agora: ${MESES[mesAtual - 1]}`, 'col-span-3 normal-case'),
  ...MESES.map((m, i) =>
    chip(i + 1, `${m.slice(0, 3)}<span class="sr-only">${m.slice(3)}</span>`, i + 1 === mesAtual ? 'ring-2 ring-tinta ring-offset-2' : ''),
  ),
].join('')

$('#calendario thead tr').innerHTML =
  '<th scope="col" class="px-1 text-left text-xs font-bold text-tinta/75">Espécie</th>' +
  MESES.map(
    (m, i) =>
      `<th scope="col" data-mes="${i + 1}" aria-label="${m}" class="rounded-md py-1 text-xs font-extrabold uppercase"><span class="sm:hidden">${m[0]}</span><span class="hidden sm:inline">${m.slice(0, 3)}</span></th>`,
  ).join('')

$('#nome-mes-atual').textContent = MESES[mesAtual - 1]

$('#meses').addEventListener('click', (e) => {
  const alvo = e.target.closest('.chip')
  if (alvo) atualizar({ mes: Number(alvo.value) })
})
$('#busca').addEventListener('input', (e) => atualizar({ texto: e.target.value }))
function limparFiltros() {
  $('#busca').value = ''
  atualizar({ texto: '', mes: 0 })
}
$('#limpar').addEventListener('click', limparFiltros)

/* ---------- Mapa em tela cheia ---------- */
// A modal <dialog> gives top layer, inert page behind, Esc and focus return; iPhone Safari has no element Fullscreen API.
const dialogo = $('#mapa-dialogo')
const cartaoMapa = $('#mapa-card')
const lugarDoMapa = document.createComment('mapa')
const botaoCheia = $('#mapa-cheia')
let naPilha = false // our history entry, so Android's back button closes the map instead of leaving the page

function ajustarMapa(cheio) {
  document.documentElement.classList.toggle('overflow-hidden', cheio)
  botaoCheia.setAttribute('aria-label', cheio ? 'Fechar tela cheia' : 'Abrir mapa em tela cheia')
  botaoCheia.title = cheio ? 'Fechar' : 'Tela cheia'
  if (L.Browser.mobile) cheio ? mapa.dragging.enable() : mapa.dragging.disable() // no page to scroll while full screen
  mapa.invalidateSize()
  botaoCheia.focus()
}
botaoCheia.addEventListener('click', () => {
  if (dialogo.open) return dialogo.close()
  cartaoMapa.replaceWith(lugarDoMapa)
  dialogo.append(cartaoMapa)
  dialogo.showModal()
  history.pushState({ mapaCheio: true }, '')
  naPilha = true
  ajustarMapa(true)
})
dialogo.addEventListener('close', () => {
  lugarDoMapa.replaceWith(cartaoMapa)
  ajustarMapa(false)
  if (naPilha) history.back() // closed by button or Esc: drop our history entry
})
addEventListener('popstate', () => {
  if (!naPilha) return
  naPilha = false
  if (dialogo.open) dialogo.close()
})

$('#busca-mapa').addEventListener('click', (ev) => {
  const botao = ev.target.closest('button[data-area]')
  if (botao) abrirArea(botao.dataset.area)
})
// Calendar names link to their card; the browser scrolls, we just open it first.
$('#calendario').addEventListener('click', (ev) => {
  const link = ev.target.closest('a')
  if (link) document.querySelector(`${link.hash} details`).open = true
})

renderizar()
// The QR code opens ?mes=12: start at the result instead of the cover.
if (filtro.mes && !location.hash && scrollY === 0) $('#flores').scrollIntoView({ behavior: 'instant' })
