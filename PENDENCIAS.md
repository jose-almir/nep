# Pendências do site NEP

**Prazo do site:** 15/12/2026 · **Respostas da equipe:** até sábado, 12/12 · Atualizado em 11/12/2026

## 1. Respostas da equipe

### Mais urgente

- [ ] **Autorização dos mapas.** Os donos dos terrenos concordam em mostrar no site, aberto a todos, o local exato das plantas? O nome do dono não aparece. O site já foi publicado em 10/12 com os pontos; se alguém não concordar, é preciso tirar a área de `src/areas.js` e do histórico do repositório.

### Mudam o conteúdo

- [x] **O que significa NEP?** Núcleo de Estudos e Pesquisas em Polinização (bio do Instagram @nep_gwa, 11/12).
- [ ] **Meses de floração e nome científico das 19 plantas dos mapas.** Só temos os meses do marmeleiro.

  | Área | Plantas sem meses |
  |---|---|
  | Nova Veneza | angico-de-bezerro, bamburral, juazeiro, sabiá, mofumbo, jurema-preta |
  | Sítio Azedo | hibisco, margaridão, picão-de-padre, camará, vassourinha-de-botão |
  | Sítio Laranjeiras | maçã-de-peru, canudo-de-pito, camará, guanxuma, flor-de-guarujá, vassourinha-de-botão, cosmos-lilás |
  | Sítio Cajueiro | margaridas, bougainville, onze-horas |

- [ ] **Conferir a identificação das espécies do levantamento:**
  - [ ] Marmeleiro: *Croton sonderianus* ou *Cydonia*? E os meses: só fevereiro e março?
  - [ ] Angico-branco: *Anadenanthera colubrina* ou *Colubrina*?
  - [ ] Feijão-bravo: floresce de janeiro a junho ou de abril a outubro?
  - [ ] Celestina e gardênia: são mesmo essas espécies?
  - [ ] Espécie exata: assa-peixe, jitiranda, ipê, pata-de-vaca e araçá
- [ ] **Araçá:** floresce mesmo de setembro a novembro e em janeiro, sem dezembro?
- [ ] **Contato:** a equipe ou a escola tem um e-mail para o site? Hoje o cartão "Fale com o NEP" só tem o Instagram @nep_gwa. (Cidade da escola já confirmada: Ubajara, CE.)

### Arquivos que não vieram

- [ ] Logo em boa qualidade (o do site tem só 112×93 px)
- [ ] Calendário floral citado no texto do levantamento
- [ ] Fotos das plantas, com o nome de quem tirou

### Aviso para a equipe

- [ ] Corrigir a barra de escala em dois PDFs, se forem imprimir: Nova Veneza (onde diz 25 m são 50 m) e Sítio Laranjeiras (onde diz 3,6 m são 40 m). O site não é afetado.

## 2. Pendências do site

### Depois das respostas

- [ ] Trocar o nome do NEP no cabeçalho e no rodapé (`index.html`)
- [ ] Se o nome do NEP mudar, refazer a imagem de compartilhamento `public/og.jpg` e trocar `?v=3` por `?v=4` no `index.html`
- [ ] Trocar o logo (`src/img/logo.png`)
- [ ] Atualizar meses e espécies (`src/especies.js`) e plantas dos mapas (`src/areas.js`)
- [ ] Rever o texto "Os meses de floração delas ainda estão sendo levantados", acima do mapa
- [ ] Trocar ou acrescentar fotos: salvar em `src/img/plantas/<id>.webp` e preencher `foto` em `src/especies.js`
- [ ] Tirar a faixa "Site em construção": apagar o `<aside data-pendente>` do `index.html`

### Antes do dia 15

- [x] Publicar a versão com os dados reais (10/12)
- [ ] Recolher as primeiras impressões
- [ ] Testar em celular Android e iPhone de verdade
- [ ] Testar no telão ou projetor do evento
- [ ] Imprimir e testar o QR code (`evento/qr-dezembro.svg`)

## 3. Usabilidade (análise de 10/12)

Tudo o que a análise apontou foi feito e publicado em 10/12. Fica para ver no aparelho real:

- [ ] O botão do VLibras cobre o "Dez" do filtro em algumas posições da tela. O botão é do governo; só dá para mudar o lado em que ele aparece
- [ ] De perto, o satélite fica borrado: a imagem gratuita não tem mais detalhe nessa região

## 4. Fotos das plantas

Do iNaturalist, com licença livre para uso não comercial e crédito ao autor. As da equipe, se vierem, têm prioridade. São só as espécies cuja identificação não está em dúvida.

| Planta | Autor | Licença | Local da foto | Fonte |
|---|---|---|---|---|
| Aroeira | Alexandre Callou Sampaio | CC BY-NC | Barbalha, CE | [241776003](https://www.inaturalist.org/observations/241776003) |
| Catingueira | leojales | CC BY-NC | Itaitinga, CE | [270006145](https://www.inaturalist.org/observations/270006145) |
| Cipó-uva | Célio Moura Neto | CC BY-NC | Fortaleza, CE | [181208538](https://www.inaturalist.org/observations/181208538) |
| Feijão-bravo | Célio Moura Neto | CC BY-NC | Caucaia, CE | [182953359](https://www.inaturalist.org/observations/182953359) |
| Pitanga | Romi Galeota Lencina | CC BY | Misiones, Argentina | [183141888](https://www.inaturalist.org/observations/183141888) |
| Cipó-de-ouro | Guilherme A. Fischer | CC BY-NC | São Sebastião, SP | [36798849](https://www.inaturalist.org/observations/36798849) |
| Goiabeira | Vitor Domingues | CC BY-NC | Pedro Leopoldo, MG | [96573935](https://www.inaturalist.org/observations/96573935) |
| Mentrasto | Eric Fischer Rempe | CC BY-NC | Alexânia, GO | [90244628](https://www.inaturalist.org/observations/90244628) |

- [x] Aprovar o uso dessas 8 fotos (10/12)
- [ ] **Faltam 9 fotos**, que esperam a equipe confirmar a espécie (por enquanto o card mostra o ícone): angico-branco, araçá, assa-peixe, celestina, gardênia, ipê, jitiranda, marmeleiro e pata-de-vaca
- [ ] **Plantas dos mapas:** esperam o nome científico
