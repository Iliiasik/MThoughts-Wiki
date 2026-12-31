Todos os ajustes ficam em um só arquivo, `config/midnightthoughts/midnightthoughts.json`, criado na primeira execução. O menu de configuração altera esse mesmo arquivo de dentro do jogo.

Cada opção nesta wiki aparece com seu valor padrão. Os números abaixo do valor são seus limites.

## Menu de configuração

| Loader          | Onde abre                                                                                |
|-----------------|------------------------------------------------------------------------------------------|
| Forge, NeoForge | Mods, Midnight Thoughts, Configuração                                                    |
| Fabric          | [Mod Menu](https://modrinth.com/mod/modmenu), Midnight Thoughts, o botão de configuração |

::shot{name="menu-main" alt="Página principal do menu de configuração"}

| Aba                       | No arquivo     | O que contém                                                                                                                                                                  |
|---------------------------|----------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Sobreposição              | `sleepOverlay` | Imagem, fundo, slides e texto da [sobreposição do sono](./sleep-overlay.md), além de ocultar o chat e as mensagens                                                            |
| Interface                 | `ui`           | [Tema](./themes.md), [tela de resumo](./summary-screen.md), [HUD de descanso](./well-rested.md#hud) e [HUD de jogadores dormindo](./for-servers.md#hud-de-jogadores-dormindo) |
| Pontuação                 | `scoring`      | [Pontos, MVP e experiência](./player-statistics.md#pontos)                                                                                                                    |
| Conforto                  | `comfort`      | [Conforto](./comfort-system.md), pesadelos, sono bloqueado e pesos                                                                                                            |
| Comportamento do servidor | `server`       | [Fantasmas e mensagens vanilla](./for-servers.md#opções-do-servidor)                                                                                                          |
| Integrações               | `integrations` | [Mods de estações](./summary-screen.md#integrações)                                                                                                                           |
| Editor                    |                | [Slides](./custom-facts.md), [conquistas](./custom-achievements.md) e [níveis de Descanso](./well-rested.md#níveis-na-configuração)                                           |
| Pessoal                   | `personal`     | Tamanho do resumo e dica de conforto                                                                                                                                          |

As mudanças são gravadas com “Salvar”. Ao sair com mudanças não salvas, o menu pergunta o que fazer com elas. “Redefinir” devolve uma aba aos valores padrão. “Redefinir tudo” devolve todos os ajustes e, ao salvar, mantém o arquivo anterior como `midnightthoughts.json.backup`.

### No menu principal e em um mundo

| Onde o menu está aberto                                   | O que pode ser mudado                                                                                                                     |
|-----------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|
| Menu principal                                            | O arquivo do próprio jogador                                                                                                              |
| Um jogador, ou um mundo que este jogador abriu para a LAN | Tudo. As mudanças valem na hora no mundo em andamento                                                                                     |
| Servidor, operador com nível de permissão 2               | Tudo. Os ajustes do servidor são salvos no servidor e enviados a todos os jogadores, os pessoais são salvos no arquivo do próprio jogador |
| Servidor, outros jogadores                                | Ajustes pessoais. Os do servidor são somente leitura                                                                                      |
| Servidor sem o mod                                        | Ajustes pessoais                                                                                                                          |

Se outra pessoa mudar os ajustes do servidor com o menu aberto, ele oferece carregar os valores novos ou continuar editando.

## Ajustes do servidor e pessoais

Em um servidor, a sobreposição, o tema, os HUDs, o conforto e todo o resto seguem os ajustes do servidor. A exceção é a aba “Pessoal”: os ajustes dela vêm sempre do arquivo do próprio jogador.

::options{section="personal"}

## Opções da interface

::shot{name="menu-interface" alt="Aba “Interface” do menu de configuração"}

::options{section="ui"}

As outras opções estão nas páginas de seus recursos: [sobreposição do sono](./sleep-overlay.md#opções), [Descanso](./well-rested.md#opções), [pontuação](./player-statistics.md#opções), [conforto](./comfort-system.md#opções), [servidor](./for-servers.md#opções-do-servidor) e [integrações](./summary-screen.md#opções).

## Arquivo

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```json file=src/data/config-1.21.1.json
```
:::

:::tab{label="1.20.1"}
```json file=src/data/config-1.20.1.json
```
:::
::::

O arquivo guarda alguns valores de forma diferente do menu:

| Valor            | No menu  | No arquivo      |
|------------------|----------|-----------------|
| Chave            | SIM, NÃO | `true`, `false` |
| Porcentagem      | 40%      | `0.4`           |
| Duração do slide | 6 s      | `6000`          |

- `/midnightthoughts reload config` aplica um arquivo editado à mão, sem reiniciar.
- `/midnightthoughts config recreate` grava um arquivo novo com os valores padrão e mantém o antigo como `midnightthoughts.json.backup`.

O menu regrava o arquivo inteiro, então uma mudança manual que não foi recarregada se perde na próxima vez que o menu salvar.

## Verificações

O arquivo é verificado toda vez que é lido, e cada correção vai para o log.

| Problema                                              | Resultado                                                                           |
|-------------------------------------------------------|-------------------------------------------------------------------------------------|
| Número fora dos limites                               | Vai para o valor permitido mais próximo                                             |
| **Duração máxima** menor que **Duração mínima**       | Sobe para o mesmo valor                                                             |
| Nome desconhecido, por exemplo um tema que não existe | Volta ao padrão                                                                     |
| Operação de atributo desconhecida                     | Vira um bônus fixo, `add_value`                                                     |
| Opção ou seção ausente                                | Adicionada com o valor padrão                                                       |
| Nível de Descanso ausente                             | Adicionado com os valores padrão                                                    |
| Atributo ou efeito sem `id`                           | Removido                                                                            |
| Arquivo com JSON inválido                             | Passa a se chamar `midnightthoughts.json.broken`, e um novo arquivo padrão é criado |

A configuração e as estatísticas são gravadas primeiro em um arquivo temporário e depois movidas para o lugar, então uma queda do jogo durante o salvamento não as danifica.
