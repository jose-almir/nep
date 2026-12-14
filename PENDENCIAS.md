# Pendências do site NEP

**Prazo do site:** 15/12/2026 · **Respostas da equipe:** até sábado, 12/12 · Atualizado em 14/12/2026

## 1. Respostas da equipe

### Mais urgente

- [ ] **Autorização dos mapas.** Os donos dos terrenos concordam em mostrar no site, aberto a todos, o local exato das plantas? O nome do dono não aparece. O site já foi publicado em 10/12 com os pontos; se alguém não concordar, é preciso tirar a área de `src/areas.js` e do histórico do repositório.

### Mudam o conteúdo

- [x] **O que significa NEP?** Núcleo de Estudos e Pesquisa em Polinização (mensagem da equipe de 14/12; decidido em 14/12).
- [x] **Meses de floração e nome científico das plantas dos mapas** (Eric, 14/12). São estimativas da equipe, com registros publicados e o período de chuvas de Ubajara; o site diz isso acima do mapa.
  - [x] **Onze-horas:** setembro a março, confirmado (14/12).
  - [x] **Margaridas:** *Bellis perennis*, sem período local definido; o site mostra "época incerta" (14/12).

- [x] **Identificação e meses confirmados (14/12):** marmeleiro (*Croton blanchetianus*, outubro a julho, mais de fevereiro a abril), angico-branco, gardênia (meses estimados), assa-peixe (*Vernonia polyanthes*), ipê-roxo (*Handroanthus impetiginosus*), pata-de-vaca (*Bauhinia forficata*), araçá (*Psidium cattleianum*, setembro a março).
- [ ] **Feijão-bravo:** *Cynophalla flexuosa* ou *C. hastata*? Os meses mudam conforme a espécie. A foto antiga (*Cratylia argentea*) saiu do site. A lista de fontes ainda cita "Aspectos Ecológicos de *Cratylia argentea*": confirmar se fica.
- [ ] **Celestina e jitiranda:** ainda sem confirmação.

### Decidido em 14/12

- [x] Logo: fica o atual (abelha no hexágono)
- [x] Slogan: "Até o menor ser faz a diferença." (do Instagram)
- [x] Fotos e e-mail: a equipe não mandou; o contato fica só no Instagram e os cards sem foto mostram o ícone
- [x] Texto "Sobre o NEP": o da equipe, com revisão de escrita

### Aviso para a equipe

- [ ] Corrigir a barra de escala em dois PDFs, se forem imprimir: Nova Veneza (onde diz 25 m são 50 m) e Sítio Laranjeiras (onde diz 3,6 m são 40 m). O site não é afetado.

## 2. Pendências do site

### Depois das respostas

- [x] Trocar o nome do NEP e refazer a imagem de compartilhamento (14/12)
- [x] Meses e nomes científicos das plantas dos mapas (`src/areas.js`) e texto acima do mapa (14/12)
- [ ] Atualizar espécies do levantamento (`src/especies.js`) quando a identificação for confirmada
- [x] Tirar a faixa "Site em construção" (14/12)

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
| Pitanga | Romi Galeota Lencina | CC BY | Misiones, Argentina | [183141888](https://www.inaturalist.org/observations/183141888) |
| Cipó-de-ouro | Guilherme A. Fischer | CC BY-NC | São Sebastião, SP | [36798849](https://www.inaturalist.org/observations/36798849) |
| Goiabeira | Vitor Domingues | CC BY-NC | Pedro Leopoldo, MG | [96573935](https://www.inaturalist.org/observations/96573935) |
| Mentrasto | Eric Fischer Rempe | CC BY-NC | Alexânia, GO | [90244628](https://www.inaturalist.org/observations/90244628) |
| Angico-branco | pedrosantoss | CC BY-NC | Junco do Seridó, PB | [190798257](https://www.inaturalist.org/observations/190798257) |
| Araçá | Luís A. Funez | CC BY-NC | Navegantes, SC | [253226526](https://www.inaturalist.org/observations/253226526) |
| Assa-peixe | Carlos A S Correia | CC BY-NC | Brasília, DF | [46155796](https://www.inaturalist.org/observations/46155796) |
| Gardênia | C. Jean Law | CC BY-NC | Hong Kong | [76013773](https://www.inaturalist.org/observations/76013773) |
| Ipê-roxo | Víctor de Paiva | CC BY-NC | Natal, RN | [24055386](https://www.inaturalist.org/observations/24055386) |
| Marmeleiro | Frederico Acaz Sonntag | CC BY-NC | São José de Piranhas, PB | [201358832](https://www.inaturalist.org/observations/201358832) |
| Pata-de-vaca | Néri Andrades | CC BY-NC | Maquiné, RS | [68448591](https://www.inaturalist.org/observations/68448591) |

- [x] Aprovar o uso dessas 8 fotos (10/12)
- [x] 7 fotos novas das espécies confirmadas em 14/12 (tabela acima)
- [ ] **Sem foto (o card mostra o ícone):** feijão-bravo, celestina e jitiranda, até a espécie ser confirmada
- [ ] **Plantas dos mapas:** já têm nome científico; fotos só se a equipe mandar ou se você aprovar fotos do iNaturalist
