Outros mods podem ouvir nove eventos do pacote `mt.api.event`. Todos são disparados no servidor.

- No Forge e no NeoForge são classes do event bus chamadas `...Event`.
- No Fabric são callbacks chamados `...Callback` com um campo estático `EVENT`.

## Eventos

| Evento                | Quando dispara                                                                         | Dados                                                               |
|-----------------------|----------------------------------------------------------------------------------------|---------------------------------------------------------------------|
| `ComfortCalculated`   | O conforto foi medido                                                                  | jogador, nível. O nível pode ser mudado                             |
| `SleepBlocked`        | Um lugar é desconfortável demais para dormir                                           | jogador, nível de conforto, bloqueado. O bloqueio pode ser retirado |
| `Nightmare`           | Um jogador dormiu e está tendo um pesadelo                                             | jogador, nível de conforto                                          |
| `WellRestedApplied`   | O Descanso foi dado                                                                    | jogador, nível, se é a variante de MVP, duração em ticks            |
| `WellRestedExpired`   | O Descanso acabou ou foi removido. Uma nova noite que substitui o efeito não o dispara | jogador                                                             |
| `MvpDetermined`       | O MVP foi escolhido                                                                    | jogador                                                             |
| `RecordBroken`        | Um recorde pessoal foi batido                                                          | jogador, `distance`, `blocks` ou `mobs`, o novo valor               |
| `AchievementUnlocked` | Uma conquista própria foi recebida                                                     | jogador, id                                                         |
| `NightCompleted`      | A noite acabou para um jogador e todas as recompensas foram dadas                      | jogador, `NightResult`                                              |

## Ouvir um evento

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
O listener é um método estático em uma classe com `@EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
O listener é um método estático em uma classe com `@Mod.EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Fabric"}
```java
WellRestedAppliedCallback.EVENT.register((player, level, mvp, durationTicks) -> {
});
```
:::
::::

## Mudar o conforto

O nível que sobra depois de todos os listeners é o que o mod usa para o Descanso, os pesadelos e o bloqueio do sono.

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
```java
@SubscribeEvent
public static void onComfort(ComfortCalculatedEvent event) {
    Level world = event.getPlayer().level();
    if (world.dimension() == Level.NETHER) event.setLevel(-5);
}
```
:::

:::tab{label="Forge"}
```java
@SubscribeEvent
public static void onComfort(ComfortCalculatedEvent event) {
    Level world = event.getPlayer().level();
    if (world.dimension() == Level.NETHER) event.setLevel(-5);
}
```
:::

:::tab{label="Fabric"}
Cada listener recebe o resultado do anterior e devolve o seu.

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

O resultado é guardado por 5 segundos para cada jogador e cama, então o evento não dispara a cada tick.

A dica de conforto e `/midnightthoughts comfort` mostram o nível antes de os listeners o mudarem.

## Retirar o bloqueio do sono

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
```java
@SubscribeEvent
public static void onSleepBlocked(SleepBlockedEvent event) {
    if (event.getPlayer().isCreative()) event.setBlocked(false);
}
```
:::

:::tab{label="Forge"}
```java
@SubscribeEvent
public static void onSleepBlocked(SleepBlockedEvent event) {
    if (event.getPlayer().isCreative()) event.setBlocked(false);
}
```
:::

:::tab{label="Fabric"}
```java
SleepBlockedCallback.EVENT.register((player, comfortLevel, blocked) ->
        blocked && !player.isCreative());
```
:::
::::

## NightResult

`mt.common.NightResult` é um record com os resultados da noite de um jogador.

| Componente        | Tipo      | Valor                                     |
|-------------------|-----------|-------------------------------------------|
| `blocksDestroyed` | `int`     | Blocos minerados                          |
| `distanceWalked`  | `int`     | Distância em centímetros                  |
| `mobsKilled`      | `int`     | Criaturas mortas                          |
| `deaths`          | `int`     | Mortes                                    |
| `jumps`           | `int`     | Pulos                                     |
| `damageDealt`     | `int`     | Dano causado, em décimos de ponto de vida |
| `comfort`         | `int`     | Conforto da noite                         |
| `wellRestedLevel` | `int`     | Nível de Descanso dado, `0` para nenhum   |
| `mvp`             | `boolean` | Se o jogador é o MVP                      |
| `nightmare`       | `boolean` | Se o jogador teve um pesadelo             |
| `experience`      | `int`     | Experiência pelo dia                      |

## Sem código

Blocos podem ser adicionados ao conforto com um [pacote de dados](./comfort-system.md#adicionar-blocos), e os mesmos eventos existem nos scripts do [KubeJS](./kubejs.md).
