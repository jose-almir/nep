import '@fontsource-variable/nunito'
import '@fontsource/caveat/700.css'
import 'leaflet/dist/leaflet.css'
import './style.css'
import L from 'leaflet'
import { createIcons, House, Flower2, MapPin, Info, MessageCircle, Menu, X, Search, ChevronRight, CalendarDays, Leaf, Check, ShieldCheck, TreeDeciduous, Ban, Maximize2 } from 'lucide'
import { especies, MESES, trechos } from './especies.js'
import { areas } from './areas.js'

const icons = { House, Flower2, MapPin, Info, MessageCircle, Menu, X, Search, ChevronRight, CalendarDays, Leaf, Check, ShieldCheck, TreeDeciduous, Ban, Maximize2 }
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

// Same code as the calendar: black = flowers, yellow = this month.
const celula = (floresce, n) =>
  floresce ? `bg-tinta ${n === mesAtual ? 'text-mel' : 'text-white'}` : n === mesAtual ? 'bg-mel/40 text-tinta' : 'text-tinta/55'

function faixaMeses(meses) {
  const celulas = MESES.map(
    (m, i) => `<span class="grid h-7 place-items-center rounded-md text-xs font-extrabold uppercase ${celula(meses.includes(i + 1), i + 1)}">${m[0]}</span>`,
  ).join('')
  const nomes = meses.length === 12 ? 'todos os meses' : meses.map((n) => MESES[n - 1]).join(', ')
  return `<div class="mb-4 grid grid-cols-12 gap-1" role="img" aria-label="Floresce em ${nomes}">${celulas}</div>`
}

const fato = (rotulo, valor) => (valor ? `<p><b>${rotulo}:</b> ${valor}</p>` : '')

// "Ainda em confirmação" stays in the markup but hidden (user's call, 14/12): remove `hidden` to show it again.
// Collapsed on phones, where 17 open cards would push everything else far down; the season stays visible.
// From tablets up they are plain, always-open boxes: a closed card in the grid is stretched into an empty box.
const largo = matchMedia('(min-width: 640px)')
function cartao(e, aberto) {
  const pendente = [!e.oferece && 'o que oferece às abelhas', e.conferir].filter(Boolean).join('; ')
  const [caixa, cabeca] = largo.matches ? ['div', 'div'] : ['details', 'summary']
  return `
  <li id="esp-${e.id}" style="view-transition-name: esp-${e.id}">
    <${caixa} ${aberto && !largo.matches ? 'open' : ''} class="group h-full overflow-hidden rounded-2xl border border-tinta/10 bg-favo">
      <${cabeca} class="flex list-none items-center gap-3 p-4 ${largo.matches ? '' : 'cursor-pointer'}">
        <span class="marcador size-10 shrink-0">${iconeSvg(e, 'size-6')}</span>
        <div class="flex-1">
          <h4 class="text-lg leading-tight font-extrabold">${e.nome}</h4>
          <p class="text-sm text-tinta/75 italic">${e.cientifico}</p>
          ${largo.matches ? '' : `<p class="text-sm font-semibold">${epoca(e)}</p>`}
        </div>
        ${largo.matches ? '' : '<i data-lucide="chevron-right" class="size-5 shrink-0 transition-transform group-open:rotate-90"></i>'}
      </${cabeca}>
      ${
        e.foto
          ? `<div class="relative mb-4">
        <img src="${fotos[`./img/plantas/${e.id}.webp`]}" alt="${e.foto.alt}" width="800" height="533" loading="lazy" class="aspect-3/2 w-full object-cover" />
        <a href="${e.foto.fonte}" target="_blank" rel="noopener" class="credito top-1.5 right-1.5" title="Ver foto original e licença">© ${e.foto.autor} · ${e.foto.licenca}<span class="sr-only"> (abre em nova aba)</span></a>
      </div>`
          : `<div class="mb-4 hidden aspect-3/2 place-items-center bg-tinta/[0.04] sm:grid" aria-hidden="true"><span class="marcador size-16">${iconeSvg(e, 'size-10')}</span></div>`
      }
      <div class="px-4 pb-5">
        ${faixaMeses(e.meses)}
        ${e.seca ? '<p class="mb-2 inline-block rounded-full bg-mel px-3 py-0.5 text-xs font-extrabold">Alimento na seca</p>' : ''}
        <div class="space-y-1 text-sm">
          ${fato('Floração', e.floracao)}
          ${fato('Mais flores', e.pico)}
          ${fato('Oferece às abelhas', e.oferece)}
          ${fato('Abelhas registradas', e.abelhas && `<i>${e.abelhas}</i>`)}
          ${fato('Ambiente provável', e.ambiente)}
        </div>
        ${pendente ? `<p hidden class="mt-3 text-sm text-tinta/75 italic" data-confirmar>Ainda em confirmação: ${pendente}.</p>` : ''}
      </div>
    </${caixa}>
  </li>`
}

const iconeSvg = (e, classe) =>
  `<svg viewBox="0 0 24 24" class="${classe}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e.icone}</svg>`

// Calendar months are one continuous bar per species. Months wrap around, so a season like
// outubro a janeiro runs off the right edge and back in from the left instead of ending there.
const emFlor = (e, m) => e.meses.includes(((m + 11) % 12) + 1)
// Light month lines and alternating column tint let the eye follow a column down a long table.
const trilho = (m) => `border-l border-tinta/10 p-0 ${m === mesAtual ? 'bg-mel/40' : m % 2 ? 'bg-tinta/[0.05]' : ''}`
const barra = (e, m) => {
  if (!emFlor(e, m)) return ''
  const inicio = !emFlor(e, m - 1) ? 'ml-0.5 rounded-l-full sm:ml-1' : ''
  const fim = !emFlor(e, m + 1) ? 'mr-0.5 rounded-r-full sm:mr-1' : ''
  return `<span class="block h-2 bg-tinta lg:h-3 ${inicio} ${fim}"></span><span class="sr-only">floresce</span>`
}
// The season in words under the name, so a row reads without following a column up to its month.
// Months as words for the mapped plants: [11, 12, 1] → "nov a jan", all twelve → "o ano todo".
const abrev = (m) => MESES[((m - 1) % 12)].slice(0, 3)
const periodo = (meses) =>
  !meses.length ? 'época incerta' : meses.length === 12 ? 'o ano todo' : trechos(meses).map(([a, b]) => (a === b ? abrev(a) : `${abrev(a)} a ${abrev(b)}`)).join(' e ')
const epoca = (e) => e.floracao.replace(/[a-zç]+/g, (p) => (MESES.some((m) => m.toLowerCase() === p) ? p.slice(0, 3) : p))
const linhaCalendario = (e) => `
  <tr>
    <th scope="row" class="py-1 pr-1 text-left text-xs font-bold sm:text-sm"><div class="flex items-center gap-1.5">${iconeSvg(e, 'size-4 shrink-0 lg:size-5')}<div class="min-w-0"><a href="#esp-${e.id}" class="block underline decoration-tinta/25 underline-offset-4 hover:decoration-tinta lg:text-base">${e.nome}</a><span class="block text-[11px] font-semibold text-tinta/70 sm:text-xs lg:text-sm">${epoca(e)}</span></div></div></th>
    ${MESES.map((_, i) => `<td class="${trilho(i + 1)}">${barra(e, i + 1)}</td>`).join('')}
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

// Google's imagery is much sharper around Ubajara; Esri (above) stays as the fallback when the key, quota or service fails.
// The key is public by design: Google only accepts it from nep.almirdev.com, and only for the Map Tiles API.
const CHAVE_GOOGLE = 'AIzaSyAxQb9hheEq-U0PLwomPcepIcrAWSIe1w8'
const ESRI = { url: satelite._url, maxNativeZoom: 17, attribution: satelite.options.attribution }
function trocarSatelite({ url, maxNativeZoom, attribution }) {
  const ativo = mapa.hasLayer(satelite)
  if (ativo) mapa.attributionControl.removeAttribution(satelite.options.attribution)
  Object.assign(satelite.options, { maxNativeZoom, attribution })
  satelite.setUrl(url)
  if (ativo) mapa.attributionControl.addAttribution(attribution)
}
async function sateliteGoogle() {
  const api = 'https://tile.googleapis.com'
  const r = await fetch(`${api}/v1/createSession?key=${CHAVE_GOOGLE}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mapType: 'satellite', language: 'pt-BR', region: 'BR' }),
  })
  if (!r.ok) return // key refused or quota used up: keep Esri
  const { session } = await r.json()
  const google = `${api}/v1/2dtiles/{z}/{x}/{y}?session=${session}&key=${CHAVE_GOOGLE}`
  trocarSatelite({ url: google, maxNativeZoom: 19, attribution: 'Google Maps' })
  let erros = 0
  satelite.on('tileerror', () => ++erros === 3 && satelite._url === google && trocarSatelite(ESRI))
  // Google requires its copyright for the area in view, next to "Google Maps".
  const creditar = async () => {
    if (!mapa.hasLayer(satelite) || satelite._url !== google) return
    const b = mapa.getBounds()
    const v = await fetch(`${api}/tile/v1/viewport?session=${session}&key=${CHAVE_GOOGLE}&zoom=${mapa.getZoom()}&north=${b.getNorth()}&south=${b.getSouth()}&east=${b.getEast()}&west=${b.getWest()}`)
    if (!v.ok || satelite._url !== google) return
    const { copyright } = await v.json()
    trocarSatelite({ url: google, maxNativeZoom: 19, attribution: copyright ? `Google Maps · ${copyright}` : 'Google Maps' })
  }
  mapa.on('moveend', creditar)
  satelite.on('add', creditar)
}
sateliteGoogle().catch(() => {}) // offline or blocked: Esri stays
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
    <span class="flex-1"><span class="block font-bold">${a.nome} <span class="font-normal text-tinta/75">· ${a.municipio}</span></span><span class="block text-sm text-tinta/75">${a.plantas.map((p) => `${p.nome} (${periodo(p.meses)})`).join(', ')}</span></span>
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
  const abertos = new Set([...document.querySelectorAll('#lista-especies details[open]')].map((d) => d.parentElement.id))
  $('#lista-especies').innerHTML = visiveis.map((e) => cartao(e, largo.matches || visiveis.length === 1 || abertos.has(`esp-${e.id}`))).join('')
  $('#especies-titulo').hidden = !visiveis.length
  // Most mapped plants are not in the survey, so the search and the month filter point to them on the map.
  // One button per area, so a busy month stays short on a phone.
  const noMapa = termo || filtro.mes
    ? areas
        .map((a, i) => ({ ...a, i, achadas: a.plantas.filter((p) => semAcento(`${p.nome} ${p.cientifico}`).includes(termo) && (!filtro.mes || p.meses.includes(filtro.mes))) }))
        .filter((a) => a.achadas.length)
    : []
  $('#busca-mapa').innerHTML =
    (noMapa.length ? `<p class="w-full text-sm font-bold">${filtro.mes && !termo ? `No mapa, também florescem em ${MESES[filtro.mes - 1]}:` : 'No mapa:'}</p>` : '') +
    noMapa
      .map((a) => `<button type="button" data-area="${a.i}" class="chip h-auto max-w-full shrink gap-2 py-2 text-left font-normal normal-case"><i data-lucide="map-pin" class="size-4 shrink-0"></i><span><b>${a.nome}:</b> ${a.achadas.map((p) => p.nome).join(', ')}</span></button>`)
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
  document.querySelectorAll('#meses .chip[aria-pressed]').forEach((c) => c.setAttribute('aria-pressed', Number(c.value) === filtro.mes))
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
const chip = (valor, rotulo, extra = '', atalho = false) =>
  `<button type="button" class="chip ${extra}" value="${valor}" ${atalho ? '' : 'aria-pressed="false"'}>${rotulo}</button>`
$('#meses').innerHTML = [
  chip(0, 'Todos', 'col-span-3'),
  chip(mesAtual, `Agora: ${MESES[mesAtual - 1]}`, 'col-span-3 normal-case', true),
  ...MESES.map((m, i) =>
    chip(i + 1, `${m.slice(0, 3)}<span class="sr-only">${m.slice(3)}</span>`),
  ),
].join('')

$('#calendario thead tr').innerHTML =
  '<th scope="col" class="px-1 text-left text-xs font-bold text-tinta/75">Espécie</th>' +
  MESES.map(
    (m, i) =>
      `<th scope="col" data-mes="${i + 1}" aria-label="${m}" class="rounded-md py-1 text-xs font-extrabold uppercase lg:text-sm"><span class="sm:hidden">${m[0]}</span><span class="hidden sm:inline">${m.slice(0, 3)}</span></th>`,
  ).join('')

// How many species of the whole survey flower each month: shows the months bees have the least food.
const porMes = MESES.map((_, i) => especies.filter((e) => e.meses.includes(i + 1)).length)
$('#calendario thead').insertAdjacentHTML(
  'beforeend',
  `<tr><th scope="row" class="px-1 text-left text-xs font-bold text-tinta/75"><span class="sm:hidden">Em flor</span><span class="hidden sm:inline">Espécies em flor</span></th>${porMes
    .map((n, i) => `<td class="h-7 text-center text-xs font-bold text-tinta/75 lg:text-sm" title="${n} espécies em flor em ${MESES[i]}">${n}</td>`)
    .join('')}</tr>`,
)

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
  const card = link && document.querySelector(`${link.hash} details`)
  if (card) card.open = true
})

largo.addEventListener('change', renderizar)
renderizar()
// The QR code opens ?mes=12: start at the result instead of the cover.
if (filtro.mes && !location.hash && scrollY === 0) $('#flores').scrollIntoView({ behavior: 'instant' })
