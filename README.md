# Julia e Paulinho Cart 🏁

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
- **GitHub Pages (automático):** o projeto já vem com `.github/workflows/pages.yml`. Envie o projeto para um repositório no GitHub e, em *Settings → Pages → Source*, escolha **GitHub Actions**. A cada envio na branch `main`, o jogo é recompilado e publicado em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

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
- À direita ficam DRIFT, ITEM e FREIO. Com "aceleração automática" ligada (padrão), o kart acelera sozinho; desligada, aparece o botão de acelerar.
- Na engrenagem dá para trocar o volante por inclinação do celular (experimental) e ligar ou desligar a vibração. O iPhone não vibra pelo navegador.
- Nos menus, o celular vira um direcional com botões A e B. O Jogador 2 escolhe o próprio piloto.
- Se o celular do Jogador 2 desconectar no meio da corrida, o jogo pausa sozinho.

### Jogar no computador (desenvolvimento)
```bash
npm run serve      # http://localhost:8080 (código-fonte)
npm run serve:dist # testa a pasta dist/web
```
`dist/Julia-e-Paulinho-Cart.html` é uma versão de arquivo único que abre com dois cliques, mas só para 1 jogador: o pareamento por QR precisa de https.

### Desempenho no celular
- A qualidade gráfica começa em **Média** no celular. Em *Opções* dá para escolher Baixa, Média ou Alta.
- A **Resolução automática** reduz a resolução quando o jogo cai abaixo de ~50 fps e volta a subir quando sobra folga.
- Na tela dividida, as sombras reais são trocadas por sombras simples, para manter a fluidez com duas câmeras.

## Controle (GameSir Nova Lite ou qualquer outro)

1. Conecte o controle por Bluetooth ou pelo receptor USB.
2. **Aperte qualquer botão com a página aberta.** Por segurança, o navegador só mostra o controle para o jogo depois do primeiro botão apertado.
3. No canto da tela aparece “🎮 controle conectado”. Sem controle, aparece um aviso.

| Ação | Controle | Teclado |
|---|---|---|
| Virar | Analógico esquerdo (ou direcional) | A / D ou ← / → |
| Acelerar | RT / R2 | W ou ↑ |
| Frear / ré | LT / L2 | S ou ↓ |
| Drift (segure) / pulo | A | Espaço |
| Usar item | B | E |
| Olhar para trás | X | Q |
| Buzina | Y | H |
| Pausar | Start / Menu | Esc ou P |
| Menu de opções | Select / View | O |

Nos menus: direcional ou analógico para navegar, **A** confirma e **B** volta.

### Se algum botão estiver trocado

O GameSir funciona em vários modos (Xbox/PC, Switch, Android, iOS), e em cada modo o navegador pode numerar os botões de um jeito diferente. No **modo Switch**, por exemplo, A/B e X/Y ficam invertidos por posição. Para resolver:

- **Menu → Controle** mostra o controle detectado, o tipo de mapeamento e, ao vivo, cada botão e eixo que o navegador está lendo.
- **“Configurar tudo (assistente)”** pede cada ação, uma de cada vez: é só apertar o botão desejado. Funciona com botões, gatilhos analógicos, eixos e direcional do tipo “hat”.
- Também dá para trocar uma ação só, voltar ao padrão e testar a vibração.
- A configuração fica salva **por modelo de controle**. Se você usar o mesmo GameSir em outro modo, ele aparece como outro controle e pode ter a própria configuração.
- Se o controle desconectar no meio da corrida, o jogo pausa sozinho.

## Conteúdo

- **Modos:** Corrida Rápida, Campeonato (3 pistas com pontuação e pódio), Contra a CPU (1 rival), Treino (sozinho, contra o relógio, sempre com turbo).
- **Pistas:**
  - **Baía Coqueiral** (tropical): ponte sobre a água, atalho de terra e caranguejos.
  - **Neon Avenida** (cidade à noite): dois túneis, atalho pela rua e tráfego.
  - **Cratera Escaldante** (vulcão): pontes sobre lava, atalho por ponte de pedra e gêiseres.
- **8 pilotos** e **6 karts**, cada um com atributos diferentes de velocidade, aceleração, peso e controle.
- **Itens:**
  - Míssil teleguiado.
  - Coco: joga para trás, ou para a frente se você empurrar o analógico para cima (ou apertar F) ao usar.
  - Nitro.
  - Escudo.
  - Mina.
  - Hiper-turbo.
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
  world/             pista (spline), malhas, texturas, cenário, perigos
  game/              kart (física), IA, itens, partículas, câmera, corrida
  ui/                menus navegáveis por controle, HUD (uma vista por jogador), minimapa, tela do QR
  net/               pareamento (MQTT sobre WebSocket) + WebRTC direto entre os celulares
  controller/        página do controle virtual (controller.html)
tools/               build (dist/web + arquivo único), service worker, servidor local
```
