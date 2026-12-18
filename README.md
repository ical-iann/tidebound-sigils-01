# Tidebound Sigils

[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/ical-iann/tidebound-sigils-01/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/ical-iann/tidebound-sigils-01/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

Tidebound Sigils is an original card duel built for the make.fun bounty
[best-card-game-20261218-0000](https://make.fun/bounty/best-card-game-20261218-0000):
you are the Sigil-Binder, facing the Drowned Cartographer across a moonlit
table. Spend Tide to summon sigil-beasts — Glass Eels, Cinder Foxes, a Bell
Whale — chain cards of one sigil so each new arrival grows, break through
Guard beasts, and take his life from 24 to nothing before the sea takes yours.

## How to play

- Click a card in your hand (or press 1–7) to play it; its cost is paid in Tide,
  which refills and grows each round.
- **Sigil chain:** consecutive cards of the same sigil (Wave, Ember, Leaf, Stone)
  grow the chain — each beast after the first arrives with +1/+1 per chain step,
  and chains earn Renown.
- Click a glowing ready ally, then an enemy beast or the Cartographer himself
  to attack. Guard beasts must be struck first; Swift beasts attack the turn
  they arrive; everyone else waits a turn.
- Spells surge, kindle, bloom and toll: direct damage, a board-wide rally,
  healing, and card draw.
- The Cartographer plays his own hand, chains his sigils, trades favourably
  and goes for your life when the way is open. Empty decks bite for fatigue.
- Keyboard: 1–7 play cards, Q–T choose attackers, Space ends the turn,
  Esc cancels, Enter starts/restarts.

## Run locally

```sh
node serve.ts        # serves game/ — open the printed localhost URL
```

The game is plain static files under `game/` with no build step, no library
and no network request; every card picture is inline SVG drawn for this table
and every sound is synthesized with WebAudio. Screenshots are staged with
`?shot=title|table|win|loss&seed=7`, which plays the real rules into a fixed,
readable table.
