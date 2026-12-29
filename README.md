# PREDICTOR APP V3

Página unificada do Aviator AI Predictor. O visual está fechado.

## O que pode mudar

Troque só o motor falso de sinais. Não altere layout, cores, textos da interface nem o comportamento do botão.

O ponto de troca é `useSignalLoop` e `buildRounds` em `src/components/unified-card.tsx`. A API real do Aviator entra no lugar desses dois.

O card continua recebendo:

- `state`: `searching` | `analyzing` | `confirmed` | `gale` | `green` | `red` | `abort`
- `data`: `target`, `gale`, `odd`
- histórico: lista de odds

## Estados

- `searching`: sem sinal, não apostar
- `analyzing`: sinal se formando, ainda não entrar
- `confirmed`: entrar agora e retirar no `target`
- `gale`: a entrada falhou, dobrar e buscar o mesmo `target`
- `green`: acertou. `odd` é o resultado
- `red`: o avião caiu antes do alvo. `odd` é o resultado
- `abort`: mercado instável, não entrar

## Sistema

- O app abre com o sistema desligado. O card fica numa tela fixa de pausa.
- O botão liga o sistema. O rótulo ligado é `Sistema activo`. O usuário não vê quantas rodadas faltam.
- O sistema desliga sozinho depois de 6 resultados (`green` ou `red`, qualquer combinação).
- Depois fica 30 segundos bloqueado, com o texto `Disponible en 0:30`.
- Quando o tempo zera, o botão volta a `Activar sistema` e só liga de novo se a pessoa clicar.
- Desligado, o histórico continua atualizando.
- A bolinha do botão, no estilo da notificação do topo, mostra a cor do estado que segue rodando por trás, com um pulse leve. Isso vale com o sistema desligado e no cooldown.
- O multiplicador fica à esquerda e é o foco do card. Só acende em `confirmed` e `gale`. Nos outros estados, inclusive `green` e `red`, fica cinza em `x1.00`.

## Arquivos

- `src/routes/index.tsx` — página: header, plataforma, telegram, tutorial e navegação
- `src/components/unified-card.tsx` — card unificado, multiplicador e sistema liga/desliga
- `src/components/status-card.tsx` — textos, cores e ícones de cada estado (`CARD_STATES`)
- `src/styles.css` — animações e cores do histórico
