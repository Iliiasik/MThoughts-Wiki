## Instalação

O mod é instalado no servidor e em cada cliente, na mesma versão. Um cliente sem o mod ou com outra versão é recusado ao se conectar, e a mensagem informa a versão do servidor.

## Quem recebe as recompensas da manhã

O mod segue a regra de jogo vanilla `playersSleepingPercentage`. Quando ela está abaixo de 100, parte dos jogadores pode pular a noite por todos.

O [resumo](./summary-screen.md), o [Descanso](./well-rested.md) e a [experiência](./player-statistics.md#experiência-pelo-dia) vão só para quem dormiu. Tempestades, outras dimensões e mods de sono podem mudar o momento em que chegam, veja [quando o resumo chega](./summary-screen.md#quando-o-resumo-chega).

## HUD de jogadores dormindo

Enquanto pelo menos um jogador dorme no Mundo Superior, uma plaquinha mostra quantos estão na cama. Espectadores não contam. A aparência dela segue o [tema](./themes.md):

::sleeping-players-hud

A plaquinha fica no canto superior esquerdo ou no superior direito, abaixo dos ícones de efeitos. Ela some na tela `F3`, e com `F1` junto com o resto da interface.

## Fantasmas

No vanilla, pular a noite zera o temporizador de fantasmas só para quem dormiu, então quem ficou acordado pode encontrar fantasmas na noite seguinte.

**Zerar o temporizador de fantasmas para quem não dormiu** zera o temporizador de todos os jogadores da dimensão, menos os espectadores.

## Mensagens de sono vanilla

**Ocultar as mensagens de sono originais** tira as mensagens sobre quantos jogadores dormem e sobre pular a noite. O HUD de jogadores dormindo mostra a mesma informação.

## Mudar os ajustes

Operadores com nível de permissão 2 mudam os ajustes do servidor no [menu de configuração](./config.md#menu-de-configuração), sem acesso aos arquivos dele. Os valores novos são salvos no servidor e enviados na hora a todos os jogadores.

O arquivo `config/midnightthoughts/midnightthoughts.json` também pode ser editado à mão e aplicado com `/midnightthoughts reload config`.

Os jogadores usam os ajustes do servidor. Só os [ajustes pessoais](./config.md#ajustes-do-servidor-e-pessoais) vêm dos arquivos deles.

## Opções do servidor

::shot{name="menu-server" alt="Aba “Comportamento do servidor” do menu de configuração"}

::options{section="server"}

::options{section="ui" only="hideSleepingPlayersHud sleepingPlayersHudPosition"}

## Carga

O conforto é analisado quando um jogador vai para a cama e quando olha para uma cama com a dica de conforto. Para quem está dormindo, o resultado é guardado por 5 segundos.

O custo cresce com **Raio de análise de conforto**: 5 blocos verificam até 1331 blocos, 8 blocos até 4913.

As partes desligadas não fazem nenhum trabalho:

- Sem a sobreposição, nenhum slide é enviado aos jogadores.
- HUDs ocultos não recebem atualizações regulares.
- Sem o resumo, o MVP e a experiência, nenhuma estatística é contada.
