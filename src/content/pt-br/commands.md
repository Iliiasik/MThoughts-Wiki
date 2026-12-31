Todos os comandos começam com `/midnightthoughts` e precisam do nível de permissão 2. No modo um jogador, os cheats precisam estar ativados.

```text no-copy
/midnightthoughts
├── reload [config | achievements | content | all]
├── config recreate
├── comfort [player]
└── wellrested
    ├── grant <players> <level>
    ├── clear <players>
    └── info [player]
```

Os comandos também funcionam no console do servidor, em blocos de comando e em funções de pacotes de dados. Nesses casos, `comfort` e `wellrested info` precisam do nome de um jogador.

## Recarregar

| Comando                                 | O que ele lê de novo                                                                |
|-----------------------------------------|-------------------------------------------------------------------------------------|
| `/midnightthoughts reload config`       | [A configuração](./config.md)                                                       |
| `/midnightthoughts reload achievements` | [As conquistas próprias](./custom-achievements.md)                                  |
| `/midnightthoughts reload content`      | [Os slides próprios](./custom-facts.md). Os arquivos que faltam são criados de novo |
| `/midnightthoughts reload all`          | Tudo acima. `reload` sem argumento faz o mesmo                                      |

Os dados novos são enviados na hora a todos os jogadores.

## Nova configuração

`/midnightthoughts config recreate` grava uma nova configuração com os valores padrão e a envia a todos os jogadores.

O arquivo antigo passa a se chamar `midnightthoughts.json.backup` e substitui um backup anterior. Se não for possível renomeá-lo, o comando não muda nada.

## Conforto

`/midnightthoughts comfort` mostra o [conforto](./comfort-system.md) em volta do jogador, ou em volta da cama se ele estiver deitado.

```text no-copy
[Midnight Thoughts] Comfort Report: Steve
  Scan radius: 5
  Adds comfort
    ● Lighting +1
    ● Carpets +1
    ○ Furniture -
    ● Decoration +1
    ○ Walls and roof -
  Takes comfort away
    ○ Macabre decor -
    ● Hostile blocks -1
    ○ Dark stone -
  Total comfort: +2
  Nightmares: no (triggers at ≤ -1)
  Sleep blocked: no (triggers at ≤ -2)
```

Um círculo cheio indica que a categoria foi encontrada. As categorias são agrupadas pelo sinal do [peso](./comfort-system.md#pesos). As de peso 0 aparecem em “Changes nothing”.

## Descanso

| Comando                                                | O que faz                                      |
|--------------------------------------------------------|------------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | Dá [Descanso](./well-rested.md) de nível 1 a 5 |
| `/midnightthoughts wellrested clear <players>`         | Remove o efeito                                |
| `/midnightthoughts wellrested info [player]`           | Mostra o nível, a fase e o tempo restante      |

`<players>` aceita nomes e seletores como `@a`. Quando o Descanso está desligado na configuração, `grant` não faz nada e avisa.

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

Para o MVP, o nível aparece como `MVP`.
