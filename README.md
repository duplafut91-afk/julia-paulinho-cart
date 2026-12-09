# Paulinho e Julia KART 🏁

Jogo de corrida de karts 3D, arcade, que roda no navegador (Three.js). Personagens, karts, pistas, músicas e efeitos são todos originais (as músicas e os sons são gerados pelo próprio jogo).

## Como jogar no celular + TV (2 jogadores)

O jogo roda **inteiro no celular principal** (iPhone ou Android). Ele desenha a tela dividida, que você espelha na TV. O computador só serve para desenvolver e publicar.

- **Jogador 1:** GameSir Nova Lite ligado por Bluetooth no celular principal.
- **Jogador 2:** um segundo celular vira controle virtual. Ele não mostra o jogo, só os botões.
- **Tela dividida real:** cada jogador tem a própria câmera e o próprio HUD (posição, velocidade, volta e item). Os dois correm na mesma pista, contra os mesmos adversários.
- **Divisão da tela:** em *Opções → Tela dividida*.
  - **Automática** (padrão): escolhe a divisão que deixa cada metade com o formato mais confortável. Na TV e no celular deitado, isso dá **lado a lado**.
  - **Lado a lado** ou **Em cima / embaixo**: para forçar uma das duas.

### 1. Publicar o jogo (uma vez só, no computador)
O celular precisa abrir o jogo por um endereço **https**. O Safari do iPhone só libera o controle Bluetooth (Gamepad API) em sites seguros, e o segundo celular também precisa abrir o link.

```bash
npm install
npm run build      # gera a pasta dist/web
```

Publique a pasta `dist/web` em uma hospedagem gratuita, por exemplo:
- **Netlify Drop:** arraste a pasta para app.netlify.com/drop.
- **GitHub Pages:** o `npm run build` também copia o jogo para a pasta `docs/`. No repositório, em *Settings → Pages*, escolha **Deploy from a branch**, branch **main**, pasta **/docs**, e clique em **Save**.

### 2. No celular principal
1. Abra o endereço https no Safari (iPhone) ou no Chrome (Android).
2. Opcional: use **Compartilhar → Adicionar à Tela de Início**. O jogo abre em tela cheia, sem a barra do navegador.
3. Deite o celular e espelhe na TV: no iPhone, **Central de Controle → Espelhar Tela** (AirPlay); no Android, **Transmitir/Smart View**.
4. **GameSir no iPhone:** pareie em Ajustes → Bluetooth, com o controle em um modo que o iOS reconheça (ele aparece em Ajustes → Geral → Controle de Jogo). Com o jogo aberto, aperte qualquer botão: aparece "controle conectado".

### 3. Ligar o segundo celular (Jogador 2)
1. No jogo, escolha **📱 Conectar celular (Jogador 2)**, ou "Jogadores: 2" na tela de modos. Aparece um QR code.
2. No segundo celular, aponte a câmera para o QR e abra o link. Ele vira um controle.
3. Os dois celulares precisam de internet; o pareamento usa um servidor público gratuito. Na mesma rede Wi-Fi, os comandos passam a ir direto de um celular para o outro (aparece "Wi-Fi direto" e a latência em ms).
4. O código fica salvo: da próxima vez, é só abrir o mesmo link no segundo celular.

**Controle virtual:**
- O lado esquerdo é o volante: arraste o dedo.
- À direita ficam DRIFT, PULO, ITEM e FREIO. Com "aceleração automática" ligada (padrão), o kart acelera sozinho; desligada, aparece o botão GÁS.
- Na engrenagem dá para trocar o volante por inclinação do celular (experimental) e ligar ou desligar a vibração. O iPhone não vibra pelo navegador.
- Nos menus, o celular vira um direcional com botões A e B. O Jogador 2 escolhe o próprio piloto.
- Se o celular do Jogador 2 desconectar no meio da corrida, o jogo pausa sozinho.

### Jogar no computador (desenvolvimento)
```bash
npm run serve      # http://localhost:8080 (código-fonte)
npm run serve:dist # testa a pasta dist/web
```
`dist/Paulinho-e-Julia-KART.html` é uma versão de arquivo único que abre com dois cliques, mas só para 1 jogador: o pareamento por QR precisa de https.

### Desempenho no celular
- A qualidade gráfica começa em **Média** no celular. Em *Opções* dá para escolher Baixa, Média ou Alta.
- **Efeitos de tela** (*Opções*), por tela da tela dividida:
  - **Leves:** brilho (bloom), tonemapping, correção de cor por pista, borrão de velocidade nas bordas e distorção nos poderes.
  - **Completos:** os leves mais oclusão de ambiente (GTAO) e antisserrilhado mais forte.
  - **Desligados:** o mais leve.
- Explosões e raios acendem uma luz dinâmica. Os derrapes deixam marcas de pneu no asfalto.
  - **Baixa:** texturas menores, materiais simples, menos partículas e cenário mais ralo.
  - **Média:** reflexos do céu (PBR), relevo nas texturas e sombras reais com 1 jogador.
  - **Alta:** pintura com verniz, sombras suaves também na tela dividida e mais detalhes ao longe.
- **Sombras** (*Opções*): Automáticas (pela qualidade), Simples (mancha sob o kart, mais leve), Reais ou Reais suaves. Na tela dividida, a sombra acompanha o jogador de cada metade.
- A **Resolução automática** reduz a resolução quando o jogo cai abaixo de ~50 fps e volta a subir quando sobra folga.
- O cenário é dividido em células: o que está fora da câmera não é desenhado, e árvores e cactos longe trocam para versões simplificadas (LOD). Não há luzes dinâmicas: as luzes são brilhos "pintados".
- A pista é montada em etapas, com barra de progresso.

## Controle (GameSir Nova Lite ou qualquer outro)

1. Conecte o controle por Bluetooth ou pelo receptor USB.
2. **Aperte qualquer botão com a página aberta.** Por segurança, o navegador só mostra o controle para o jogo depois do primeiro botão apertado.
3. No canto da tela aparece “🎮 controle conectado”. Sem controle, aparece um aviso.

| Ação | Controle | Teclado |
|---|---|---|
| Virar | Analógico esquerdo (ou direcional ← →) | A / D ou ← / → |
| Acelerar | RT / R2 | W ou ↑ |
| Frear / ré | LT / L2 | S ou ↓ |
| **Drift** (segure) | **Y** (ou RB) | Shift ou K |
| **Pular** (um pulo por toque) | **A** | Espaço ou J |
| Usar item | B (ou LB) | E |
| Mirar item para a frente | Analógico para cima | F |
| Olhar para trás | X | Q |
| Buzina | Direcional ↓ ou L3 | H |
| Pausar | Start / Menu | Esc ou P |
| Menu de opções | Select / View | O |

O mapeamento mudou: o drift passou do A para o Y, e o A agora pula. Perfis de controle salvos são migrados automaticamente.

**Pulo:** sobe cerca de 1,6 m e dá para pular de novo 0,7 s depois de aterrissar (sem pulo infinito). Serve para passar por cima de bola de fogo, coco, bomba, mina, bumerangue e do disparo do canhão. Foguete teleguiado, raios, tornado e onda de choque não dá para pular. Pular numa rampa dá um salto maior, e apertar de novo no ar faz a manobra (turbo na aterrissagem).

Nos menus: direcional ou analógico para navegar, **A** confirma e **B** volta.

### Se algum botão estiver trocado

O GameSir funciona em vários modos (Xbox/PC, Switch, Android, iOS), e em cada modo o navegador pode numerar os botões de um jeito diferente. No **modo Switch**, por exemplo, A/B e X/Y ficam invertidos por posição. Para resolver:

- **Menu → Controle** mostra o controle detectado, o tipo de mapeamento e, ao vivo, cada botão e eixo que o navegador está lendo.
- **“Configurar tudo (assistente)”** pede cada ação, uma de cada vez: é só apertar o botão desejado. Funciona com botões, gatilhos analógicos, eixos e direcional do tipo “hat”.
- Também dá para trocar uma ação só, voltar ao padrão e testar a vibração.
- A configuração fica salva **por modelo de controle**. Se você usar o mesmo GameSir em outro modo, ele aparece como outro controle e pode ter a própria configuração.
- Se o controle desconectar no meio da corrida, o jogo pausa sozinho.

## Conteúdo

- **Modos:** Corrida Rápida, Campeonato (copas Clássica, Aventura e Extrema, ou o Grande Prêmio com as 8 pistas), Contra a CPU (1 rival), Treino (sozinho, contra o relógio, com turbos).
- **Pistas** (atalhos secretos não aparecem no mapa; ficam escondidos atrás de arbustos):
  - **Baía Coqueiral** (tropical): ponte sobre a água, atalho de terra e caranguejos.
  - **Neon Avenida** (cidade à noite): dois túneis, atalho pela rua e tráfego.
  - **Cratera Escaldante** (vulcão): pontes sobre lava, atalho por ponte de pedra e gêiseres.
  - **Floresta Encantada** (nova): árvores gigantes, túnel dentro de um tronco oco, cachoeira e ponte, salto sobre o rio, troncos rolando, cogumelos que lançam o kart e poças de lama.
  - **Deserto Radical** (nova): cânion com salto sobre o abismo, tempestade de areia (vento lateral e pouca visibilidade), dunas, arbustos secos rolando e caverna secreta.
  - **Reino Congelado** (nova): lago congelado (gelo escorrega!), ponte de gelo sobre a fenda, salto sobre a fenda, caverna de gelo, bolas de neve rolando e aurora boreal.
  - **Ilha do Vulcão** (nova): praias, lagoa com ponte, caverna de lava, salto sobre o mar, bombas de lava do vulcão (alvo marcado no chão) e caranguejos.
  - **Metrópole Neon 2099** (nova): cidade futurista, túneis de néon, portões de laser, carros voadores, monotrilho, poças de chuva e salto entre prédios.
- **Superfícies:** asfalto, terra, grama, areia, neve, gelo e poças. Cada uma muda aderência, velocidade, partículas e som.
- **11 pilotos** (incluindo **Paulinho**, **Julia** e **Isabella**) e 15 karts, cada um com atributos diferentes de velocidade, aceleração, peso e controle. Julia e Isabella comemoram com a própria voz quando acertam alguém.
- **Itens:** 25 no total. As durações e intensidades ficam em `BALANCE`, no `config.js`.
  - **Distribuição:** quem está atrás ganha itens mais fortes; quem lidera, defesa e armadilhas.
  - **Raros:** o Raio Global e a Chuva de Meteoros são raros e têm recarga na corrida.
  - **Limites:** há um intervalo mínimo entre dois usos. Proteções (campo de força, fantasma, refletor, ímã) não se acumulam: ativar uma cancela a outra.
  - **Reserva:** pegar uma caixa já segurando um item guarda o novo na reserva (ícone menor no HUD). Ele sobe quando o principal acaba.
  - **Projéteis:**
    - Foguete teleguiado: rastro de fumaça; perto do alvo vira menos, então uma manobra brusca pode despistar.
    - Foguete triplo: três disparos, um por toque, com trajetórias e alvos levemente diferentes.
    - Bola de fogo: ricocheteia uma vez no muro e queima (desacelera).
    - Bomba explosiva: para a frente ou para trás; explode no contato ou quando o pavio acaba, com área de efeito.
    - Bumerangue: vai e volta, acertando até 3 karts.
    - Raio congelante: trava a direção e reduz a aderência.
    - Canhão de energia: disparo muito rápido, com impacto forte.
    - Coco.
    - Mina explosiva: quem colocou vê; os outros só a percebem de perto.
  - **Raio global:** o céu escurece, com clarões e trovão, e raios caem ao mesmo tempo em todos os karts (inclusive no outro jogador), menos em quem usou. Os atingidos encolhem e perdem velocidade e aderência por ~3 s, mas os controles continuam. Só o **campo de força**, o **escudo refletor** e o hiper impulso defendem.
  - **Especiais:**
    - Tornado: puxa e desestabiliza quem passa perto.
    - Onda de choque: empurra quem está em volta e gira quem estiver muito perto.
    - Portal de velocidade: turbo para qualquer um que atravessar.
    - Campo magnético: atrai caixas de item de longe e puxa karts próximos.
    - Fantasma: atravessa karts e ataques.
    - Escudo refletor: devolve projéteis a quem lançou.
    - Chuva de meteoros: cai à frente de quem usou; as rochas em brasa viram obstáculos temporários.
  - **Os de antes continuam:** nitro, super turbo x3, multiplicador de velocidade, raio elétrico, teletransporte, escudo, campo de força e hiper.
- **Física:** aceleração progressiva, arrasto do ar e freio-motor, direção com resposta gradual, derrapagem real (o kart escorrega para fora conforme a aderência), suspensão com mola, inclinação da carroceria nas curvas, rodas independentes, aterrissagem com amortecimento e colisões com quique.
- **Som:** cada motor tem marcha lenta e giro com inércia (dá para acelerar parado na largada). Há trocas de marcha, estouros no escapamento, pneu cantando, cascalho, areia, neve, água e raspão no muro, além de sons próprios de cada poder e do ambiente de cada pista. Na tela dividida, o som de cada jogador sai do lado da tela dele.
- **Técnicas:**
  - Drift com 3 níveis de mini-turbo (faísca azul, laranja e roxa).
  - Largada turbo: acelere no fim do “2” ou durante o “1”. Acelerar cedo demais afoga o motor.
  - Rampas com manobra: dá turbo ao aterrissar.
  - Placas de turbo.
- **Dificuldades:** Fácil, Normal e Difícil. A CPU melhora a cada corrida do campeonato.
- **Configurações salvas:**
  - Volumes.
  - Qualidade gráfica.
  - Câmera.
  - Zona morta e curva do analógico.
  - Vibração.
  - FPS.
- **Recordes salvos:** melhor volta, melhor corrida e vitórias por pista.

## Estrutura do código

```
src/
  main.js            app, telas, loop principal
  config.js          pilotos, karts, pistas, itens, dificuldades
  storage.js         configurações e recordes (localStorage)
  input/             Gamepad API + teclado, perfis por controle, remapeamento
  audio/             sons, motores e músicas sintetizados (WebAudio)
  world/             pista (spline), superfícies, malhas, texturas (com relevo), cenário com LOD, perigos
  game/              kart (física), IA, itens, partículas, rastro do turbo, câmera, corrida
  ui/                menus navegáveis por controle, HUD (uma vista por jogador), minimapa, tela do QR
  net/               pareamento (MQTT sobre WebSocket) + WebRTC direto entre os celulares
  controller/        página do controle virtual (controller.html)
tools/               build (dist/web + arquivo único), service worker, servidor local
```
