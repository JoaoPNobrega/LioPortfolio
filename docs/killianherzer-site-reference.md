# KillianHerzer.com - Documento de referencia visual e tecnica

Analise feita em 2026-05-31 a partir de:

- Site principal: https://killianherzer.com/
- Experiencia 3D vinculada: https://3d.killianherzer.com/
- CSS principal observado: `/_next/static/chunks/86e649346a51ee2b.css` e `/_next/static/chunks/f0b871fb1fdbda8a.css`
- CSS da experiencia 3D: `/assets/index-BM4_5JrD.css`

Este documento e um guia de referencia, nao um pedido para copiar o site. O melhor uso e absorver as decisoes de direcao de arte, interacao e arquitetura visual, e reinterpretar com a sua propria narrativa.

## 1. Resumo da identidade

O site tem uma identidade "tech-noir / investigacao digital": parece um dossie sigiloso, uma interface de analise, um terminal e uma cena cinematografica ao mesmo tempo. A energia principal vem do contraste entre:

- Fundo quase preto.
- Tipografia editorial serifada em escala gigante.
- UI tecnica em mono/sans com labels em caixa alta.
- Vermelho neon como cor de alerta, foco e interacao.
- Linhas, grades, scanlines, cantos de HUD, barcodes e paineis de terminal.
- Fotografias/projetos tratados como "evidencias".
- Versao web informativa + versao 3D imersiva.

O resultado comunica: desenvolvedor criativo, tecnico, experimental, cinematico, com dominio de frontend interativo, WebGL e performance.

## 2. Paleta de cores

### Tokens principais reais

```css
:root {
  --bg-color: #050505;
  --text-color: #e0e0e0;
  --accent-red: #ff2a2a;
  --foreground-rgb: 224, 224, 224;
}
```

### Paleta funcional

| Papel | Cor | Uso observado |
| --- | --- | --- |
| Fundo base | `#050505` | Body, overlays, experiencia principal. |
| Preto absoluto | `#000000` | Gradientes, mascaras, blocos de contraste, loader. |
| Preto elevado | `#080808`, `#0a0a0a`, `#0f0f0f` | Paineis, modais, cards, containers com blur. |
| Linha fraca | `#1f1f1f`, `#222222`, `#333333` | Grades, bordas neutras, separadores. |
| Linha media | `#444444`, `#555555`, `#666666` | Labels secundarios, estados inativos. |
| Texto secundario | `#888888`, `#999999`, `#aaaaaa`, `#cccccc` | Descricoes, metadados, textos de apoio. |
| Texto principal | `#e0e0e0`, `#ffffff` | Corpo e titulos. |
| Acento principal | `#ff2a2a` | Alertas, hover, CTAs, cursor, tags, scanlines. |
| Vermelho escuro | `#1a0000`, `#330000`, `#cc00001a` | Backgrounds de alerta e hover. |
| Verde terminal | `#00ff00`, `#00c758`, `#22c55e` | Estados de sistema, filtros e linguagem de terminal. |
| Amarelo/laranja | `#ffaa00`, `#ff9500`, `#332200` | Status alternativo, aviso, desenvolvimento. |
| Off-white 3D | `#E6DFD6`, `#e8e4d9` | Aparece na experiencia 3D como tom mais material/cinematico. |

### Uso de transparencia

O site usa muito a mesma cor com alpha para criar profundidade sem sair da paleta:

- `#ff2a2a0d`: fundo vermelho quase invisivel para CTA/hover.
- `#ff2a2a1a`: brilho, overlays leves, filtros.
- `#ff2a2a33`: bordas, glow moderado.
- `#ff2a2a4d`: realce forte, bordas de highlights.
- `#ff2a2a80` e `#ff2a2acc`: scanlines e efeitos luminosos.
- `#00000080`, `#000000a6`, `#000000f2`: escurecimento progressivo sobre imagens.
- `#ffffff05`, `#ffffff0d`, `#ffffff1a`, `#ffffff4d`: ruido, vidro, bordas e strokes.

### Como adaptar para seu portfolio

Se quiser manter a vibe sem ficar copia:

- Troque o vermelho por uma cor-assinatura sua. Ex.: verde acido, azul eletrico, magenta quente, amarelo tecnico.
- Preserve a logica: fundo escuro + uma cor funcional + cinzas frios.
- Nao transforme tudo em neon. O acento precisa aparecer em 5-10% da tela, nao dominar.

Exemplo de token reinterpretado:

```css
:root {
  --bg: #050607;
  --panel: #0b0d0f;
  --line: #2a2f35;
  --text: #e7eaee;
  --muted: #8b949e;
  --accent: #00e5ff;
  --accent-soft: #00e5ff1a;
}
```

## 3. Tipografia

### Fontes reais observadas

| Fonte | Papel |
| --- | --- |
| `Inter` | Texto base, layout, leitura, UI geral. |
| `Playfair Display` | Titulos grandes, assinatura editorial/cinematica. |
| `Rethink Sans` | Labels tecnicos, controles, metadados, linguagem mono/interface. |

No site principal as fontes entram via `next/font` com arquivos `.woff2`. Na experiencia 3D, as mesmas familias aparecem via Google Fonts.

### Hierarquia

1. Hero title: `Playfair Display`, peso `900`, caixa alta, escala enorme.
2. Section titles: `Playfair Display`, grandes, editoriais, com aparencia de documento/classificacao.
3. Labels tecnicos: `Rethink Sans`, caixa alta, letter spacing alto.
4. Corpo: `Inter`, tamanho proximo de `16px`, line-height confortavel.
5. UI pequena: `Rethink Sans`, `0.6rem` a `0.85rem`, bastante tracking.

### Medidas observadas

- Body: `Inter`, `16px`, line-height `24px`, cor `#e0e0e0`.
- Hero desktop: `Playfair Display`, peso `900`, `clamp(4rem, 12vw, 13rem)`, line-height `0.85`, letter-spacing em torno de `-0.04em`.
- Hero mobile: por volta de `14vw`, mantendo o impacto sem quebrar a largura.
- CTA 3D: `Rethink Sans`, cerca de `13.6px`, letter-spacing `2px`.
- Contact CTA: `Rethink Sans`, cerca de `19.2px`, padding alto e borda fina.

### Diretriz de uso

Use a serifada apenas nos momentos de impacto. O que faz funcionar e o contraste: se tudo for Playfair gigante, perde a tensao. A UI tecnica precisa ser seca, modular e quase burocratica.

## 4. Layout e estrutura de pagina

### Estrutura principal

1. SEO/accessibility hidden content: conteudo textual completo para buscadores e leitores.
2. Loader: cortina, terminal, radar, contador e linha SVG.
3. Hero: nome em escala gigante, label sigiloso, subtitulo e elementos flutuantes.
4. Projects: "Evidence Board", com modo slider/lista e cards de projetos como evidencias.
5. About/Profile: "Subject Profile", com foto, dados, habilidades, formacao e experiencia.
6. CTA 3D: chamada para a versao imersiva.
7. Contact: secao final em estilo transmissao/terminal.
8. Badge fixo: acesso rapido para versao 3D no desktop.
9. Awwwards badge: selo lateral fixo.

### Ritmo vertical

- Secoes ocupam quase a tela inteira.
- Hero: `100vh`.
- Projects: `min-height: 100vh`.
- About: secao extensa, com grid em desktop.
- Contact: `min-height: 90vh`.
- Margens grandes entre secoes no desktop: `50px`, `100px`, `200px` dependendo do bloco.

### Grid e largura

- Container visual maximo em torno de `1600px` para projetos.
- About desktop: grid de tres colunas, algo como `350px 1fr 300px`.
- Em telas abaixo de aproximadamente `1024px`, o perfil vira uma coluna.
- Em telas abaixo de `900px`, muitos efeitos ficam sempre ativos porque hover nao existe.

## 5. Linguagem visual

### Tema de investigacao

Vocabulos visuais recorrentes:

- `TOP SECRET`
- `CASE FILE`
- `EVIDENCE BOARD`
- `SUBJECT PROFILE`
- `MISSION_REPORT`
- `TECHNICAL_ANALYSIS`
- `ADDITIONAL_EVIDENCE_LOG`
- `INITIATE CONTACT`
- `SECURE`
- `SCANNING: ACTIVE`

Essa linguagem transforma secoes comuns de portfolio em partes de uma narrativa:

- Projetos viram evidencias.
- Sobre mim vira ficha de sujeito.
- Skills viram inventario/equipamento.
- Contato vira transmissao segura.
- Versao 3D vira modo imersivo.

### Elementos graficos

- Cantos de HUD: quatro pequenas bordas nos cantos dos cards/painels.
- Barcodes: linhas repetidas verticais ou horizontais.
- Scanlines: linhas animadas atravessando cards.
- Grid background: grade fixa com opacidade baixa.
- Noise overlay: textura procedural SVG com opacidade em torno de `0.06`.
- Borda fina: quase tudo usa `1px`.
- Bordas quadradas: `border-radius: 0`; a linguagem e afiada, tecnica, sem cards arredondados.
- Backdrop blur: paineis com vidro escuro (`blur(5px)` a `blur(10px)`).
- Imagens em grayscale: normal/inativo em preto e branco; hover revela contraste/cor.

## 6. Componentes principais

### Loader

O loader e quase uma mini-interface de diagnostico:

- Cortinas escuras superior/inferior.
- Terminal no canto com linhas pequenas.
- Radar/matriz de dados.
- Scope retangular central com cantos vermelhos.
- Contador grande.
- Status com fundo preto, borda escura e texto branco.

O body comeca sem scroll (`overflow: hidden`) e so libera o scroll quando o estado carregado entra (`body.is-loaded`).

### Cursor customizado

No desktop, o cursor nativo e escondido:

- Cursor base: quadrado vermelho de `10px`.
- Em hover: expande para `40px`, vira outline.
- Em leitura: vira uma linha vertical fina.
- Em zoom: vira circulo/area maior com borda tracejada e animacao.
- Texto contextual acompanha o cursor (`cursor-data`).
- Em touch/mobile: cursor customizado e desativado.

Padrao importante: o cursor muda de acordo com intencao, nao e so decoracao.

### Hero

Caracteristicas:

- Tela cheia, centralizada.
- Nome em duas camadas (`hero-layer-back` e `hero-layer-front`) com blur/scale inicial para animar entrada.
- Titulo em `Playfair Display`, caixa alta, extremamente grande.
- Label tecnico acima, com borda vermelha e fundo vermelho quase transparente.
- Subtitulo com palavras-chave em vermelho.
- Elementos de interface flutuantes reforcam a ideia de rastreamento/dossie.

O impacto vem do nome como objeto grafico, nao de um card de apresentacao.

### Badge fixo da versao 3D

No desktop aparece no canto inferior direito:

- Fundo `#0a0a0ae6` com blur.
- Borda vermelha transparente.
- Cantos HUD.
- Cubo 3D animado.
- Label, titulo e status com dot pulsante.
- Hover levanta o badge, clareia bordas e ativa scanline.
- Em mobile abaixo de `900px`, desaparece.

### Projetos: Evidence Board

Existem dois modos:

- Slider: cards verticais estreitos, como fichas/evidencias.
- Lista: linhas grandes, densas, com imagem de fundo e overlay.

#### Card/strip de projeto

Comportamento desktop:

- Largura inicial: cerca de `250px`.
- Hover expande para cerca de `450px`.
- Imagem de fundo inicia com grayscale/baixo contraste.
- Hover aumenta opacidade, remove grayscale e escala imagem.
- Numero grande em outline no topo/direita.
- Barcode vertical e status rotacionado.
- Titulo em Playfair Display.
- CTA de acesso aparece com atraso e borda superior.
- Scanline vermelha atravessa o card.

Comportamento mobile:

- Cards ja aparecem em estado ativo.
- Largura baseada em viewport (`70vw` a `80vw`).
- Imagem visivel, bordas vermelhas, scanline e CTA sempre aparentes.
- Evita depender de hover.

### Overlay de detalhes de projeto

O CSS revela uma experiencia de detalhe em tela cheia:

- `project-viewer` fixo, fundo `#050505`.
- `viewer-bg` com imagem do projeto em grayscale, opacidade baixa.
- `project-details-overlay` com conteudo rolavel.
- Blocos estilo terminal com headings vermelhos.
- Navegacao lateral por botoes fixos.
- Botao de fechar em estilo HUD.
- Galeria/evidencias com lightbox.
- Links de projeto em formato botao preto/branco, com hover vermelho.

Estrutura de conteudo:

- Metadados: role, ano, contexto, cliente/escola, duracao, stack.
- `MISSION_REPORT`.
- `TECHNICAL_ANALYSIS`.
- `MY_INTERVENTION`.
- `CREDITS`.
- `USEFUL_LINKS`.
- `ADDITIONAL_EVIDENCE_LOG`.

### About / Subject Profile

O perfil e tratado como ficha de analise:

- Grid com modulo de identidade, modulo narrativo e modulo de capacidades.
- Foto com scanner/frame.
- Dados em pares label/valor.
- Highlights em vermelho com fundo e borda.
- Skills organizadas como inventario.
- Formacao e experiencia como logs.

E uma boa referencia para transformar "sobre mim" em algo mais memoravel sem perder informacao objetiva.

### CTA 3D

O CTA para a experiencia 3D usa:

- Cubo animado.
- Rings/orbits.
- Borda fina vermelha.
- Botao com fill animado no hover.
- Metadados de status.
- Aviso mobile separado informando que a experiencia 3D e melhor no desktop.

### Contact

Contato como transmissao:

- Background marquee: texto repetido de protocolo/transmissao.
- Titulo grande editorial.
- Email visivel.
- Botao com borda branca, hover vermelho.
- Linha final de status: conexao segura estabelecida.

## 7. Efeitos e animacoes

### Keyframes observados

- `organic1`, `organic2`: manchas/luzes organicas lentas ao fundo.
- `badge3dPulse`, `badge3dScan`: badge 3D com dot pulsante e linha de varredura.
- `rotateCube`, `ictaRotate`, `ictaOrbit`: cubos/rings 3D.
- `scanScreen`, `scan-slow`, `dashScan`, `beamScan`: varreduras e linhas de scanner.
- `statusBlink`, `blinkFast`, `pulseTrigger`: sinais de estado.
- `bladeScroll`, `scrollStripes`: faixas/marquees em loop.
- `vhsDistortion`, `cyberGlitch`, `panicBlink`: filtros especiais.
- `collision-particle-burst`: particulas em colisao/interacao.
- `spinCursor`, `fadeInCursor`: cursor.

### Principios de movimento

- Movimentos lentos no fundo: 20s a 25s.
- Microinteracoes rapidas: 0.3s a 0.6s.
- Easing cinematico: `cubic-bezier(.16, 1, .3, 1)`, `cubic-bezier(.19, 1, .22, 1)`, `cubic-bezier(.34, 1.56, .64, 1)`.
- Hover nunca e so cor: geralmente combina borda, brilho, scanline, escala e revelacao de informacao.
- Mobile recebe estado ativo por padrao, sem depender de hover.

## 8. Responsividade

Breakpoints importantes:

- `900px`: divide desktop/mobile em varios componentes. Badge 3D some, cursor customizado some, cards entram em estado sempre ativo.
- `1024px`: about/profile muda de grid para coluna.
- `768px`: ajustes de CTA e filtros, advisory mobile aparece.

Comportamento observado:

- Desktop 1440x900: scroll total em torno de `4695px`.
- Mobile 390x844: scroll total em torno de `5617px`.
- Cursor customizado fica `display: none` no mobile/touch.
- Hero mobile mantem titulo gigante, mas escalado por viewport.
- Cards mobile sao mais altos e mais diretos, com imagem e CTA aparentes.

## 9. Assets e imagens

### Imagens principais observadas

- Foto/thumbnail tecnica via Unsplash para elemento flutuante de codigo.
- Imagens de projeto em `.webp`, servidas por `/uploads/...` e `/api/uploads/...`.
- Open Graph image: `/api/uploads/1768475965339.webp`.
- Foto de perfil: `/api/uploads/1768225429100.webp`.

Projetos identificados:

- Celia.
- J. Pancras.
- Voeux 2026 / 2026 Greetings.
- Ciao.
- H.A.N.D.S.
- Apogee.
- K. Herzer.
- HUMAN?

Padrao de uso:

- Imagem como prova/evidencia, nao como simples thumbnail.
- Tratamento escuro, grayscale, overlay preto e revelacao no hover.
- Galerias adicionais no detalhe de projeto.

## 10. Arquitetura tecnica observada

### Site principal

- Framework: Next.js.
- CSS: Tailwind CSS + CSS customizado compilado.
- Fontes: `next/font` para Inter, Playfair Display e Rethink Sans.
- Scripts: chunks Next/Turbopack.
- Analytics: Google Tag Manager / Google Analytics e script de stats proprio.
- SEO: metadados completos, canonical, Open Graph, Twitter card e JSON-LD Schema.org.
- Conteudo SEO acessivel: existe uma secao escondida com texto completo dos projetos.
- Recursos visuais: SVG noise inline, texturas, imagens `.webp`, animacoes CSS.

### Experiencia 3D

- Subdominio: `3d.killianherzer.com`.
- Titulo: portfolio 3D interativo.
- Build aparenta Vite ou app estatico moderno, com JS module em `/assets/index-...js`.
- Fontes via Google Fonts.
- CSS compartilha a mesma base cromatica: `#050505`, `#e0e0e0`, `#ff2a2a`, transparencias vermelhas e off-whites cinematograficos.
- O papel da experiencia 3D e ampliar a narrativa: a versao web informa rapido, a versao 3D cria memorabilidade.

## 11. SEO e conteudo

O site nao sacrifica SEO por causa da experiencia visual. Ele inclui:

- Title e description especificos.
- Author, keywords e robots.
- Dados geograficos de Annecy.
- Canonical.
- Open Graph e Twitter image.
- JSON-LD com `Person` e `CreativeWork`.
- Conteudo textual escondido visualmente, mas disponivel para indexacao e acessibilidade.

Licao para seu portfolio:

- Mesmo que a interface seja experimental, mantenha uma camada textual semantica.
- Cada projeto deve ter descricao, stack, papel, contexto, resultado e links.
- A narrativa visual deve apoiar a clareza, nao esconder informacao importante.

## 12. Checklist para reinterpretar no LioPortfolio

### Direcao de arte

- Definir uma metafora propria para o portfolio: laboratorio, mapa, arquivo, console, atelie, cockpit, diario tecnico, sistema operacional pessoal etc.
- Escolher uma cor de acento unica.
- Usar fundo escuro com cinzas funcionais.
- Evitar cards arredondados se quiser a mesma tensao tecnica.
- Usar bordas finas, cantos HUD, linhas e labels tecnicos.

### Tipografia

- Escolher uma fonte display com personalidade para nome/titulos.
- Escolher uma sans legivel para leitura.
- Escolher uma fonte tecnica/mono para labels.
- Reservar caixa alta e letter spacing para metadados, nao para tudo.

### Componentes

- Hero com nome como objeto visual.
- Board de projetos com cards interativos.
- Detalhe de projeto em tela cheia ou painel forte.
- Sobre mim como ficha/relatorio.
- Skills como inventario.
- CTA experimental para algo memoravel.
- Contato como acao clara, nao formulario generico.

### Movimento

- Loader com proposito narrativo.
- Cursor customizado apenas desktop.
- Hover que revela informacao.
- Scanlines e barcodes com moderacao.
- Transicoes lentas no ambiente, rapidas na UI.
- Mobile com estados sempre visiveis.

### Acessibilidade/performance

- Manter HTML semantico escondido apenas quando necessario.
- Desativar cursor customizado em touch.
- Nao depender de hover em mobile.
- Usar imagens otimizadas.
- Garantir contraste de texto.
- Permitir navegacao por teclado em modais/lightbox.
- Respeitar `prefers-reduced-motion` se implementar muitas animacoes.

## 13. Receita visual base para seu projeto

```css
:root {
  --bg: #050505;
  --panel: #0a0a0a;
  --panel-soft: #0a0a0ae6;
  --line: #333333;
  --line-strong: #555555;
  --text: #e0e0e0;
  --muted: #888888;
  --accent: #ff2a2a;
  --accent-soft: #ff2a2a1a;
  --accent-line: #ff2a2a4d;
  --font-body: "Inter", sans-serif;
  --font-display: "Playfair Display", serif;
  --font-ui: "Rethink Sans", sans-serif;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
}

.display-title {
  font-family: var(--font-display);
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  line-height: 0.85;
}

.system-label {
  font-family: var(--font-ui);
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--accent);
}

.hud-panel {
  background: var(--panel-soft);
  border: 1px solid var(--line);
  backdrop-filter: blur(8px);
  border-radius: 0;
}
```

## 14. O que copiar como principio, nao como superficie

Copiar a superficie seria usar o mesmo vermelho, os mesmos textos "Top Secret", a mesma ficha de investigacao e o mesmo layout de strips. O que vale levar como referencia:

- Uma metafora forte organiza o portfolio inteiro.
- Projetos ficam melhores quando parecem artefatos, nao cards genericos.
- A identidade visual nasce de repeticao consistente: cor, labels, bordas, movimento.
- A experiencia experimental precisa conviver com informacao clara.
- O site tem um "modo rapido" e um "modo imersivo"; essa dualidade e muito boa para portfolio tecnico-criativo.

## 15. Ideias de reinterpretacao para LioPortfolio

Possiveis direcoes sem copiar a narrativa:

- "Control room": projetos como paineis de monitoramento.
- "Signal archive": projetos como transmissoes capturadas.
- "Build log": cada projeto como commit/registro de evolucao.
- "Interactive lab": secoes como experimentos em bancada.
- "Map room": carreira como mapa de rotas, projetos como coordenadas.

Para manter sofisticado:

- Um unico acento cromatico.
- Uma grande tipografia display.
- Paineis de UI pequenos e densos.
- Microinteracoes sobrias.
- Imagens reais dos projetos tratadas com consistencia.
- Uma camada acessivel/SEO por baixo da experiencia.

## 16. Referencia rapida

- Mood: tech-noir, investigacao, terminal, cinematico.
- Base: preto `#050505`.
- Acento: vermelho `#ff2a2a`.
- Texto: `#e0e0e0`, branco e cinzas.
- Fontes: Inter + Playfair Display + Rethink Sans.
- Formas: quadradas, borda 1px, sem radius.
- Efeitos: noise, grid, scanline, glow, blur, grayscale, cursor customizado.
- Layout: hero full viewport, projetos como board, about como ficha, contact como transmissao.
- Interacao: hover revela, mobile mostra direto.
- Tecnica: Next.js, Tailwind, animacoes CSS, SEO forte, experiencia 3D separada.
