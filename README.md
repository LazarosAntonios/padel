# PadelMania

A one-page padel tournament scorer. Pick a format, enter the names, and it builds the fixtures,
keeps the score and runs the table.

**Play it: https://lazarosantonios.github.io/padel/**

No install, no account, no backend. Add it to your phone's home screen and it runs like an app —
including with no signal at the court.

## Two formats

**Rotating partners (Americano)** — partners change every round and individual points decide it.

**Fixed pairs** — you keep the partner you turned up with, and it runs a round-robin between the
pairs. Pick 2–6 pairs; with an odd number, one pair sits out each round and the byes rotate so
everyone gets the same number. Standings are by pair.

| Pairs | Rounds | Courts | Fixtures |
|------:|-------:|-------:|:---------|
| 3     | 3      | 1      | every pair meets every other once, one bye per round |
| 4     | 3      | 2      | all 6 fixtures, no byes |
| 5     | 5      | 2      | all 10 fixtures, one bye per round |
| 6     | 5      | 3      | all 15 fixtures, no byes |

Set more rounds than a full round-robin and the fixtures simply cycle round again.

You enter a plain list of names — no pre-filled teams. The pairs are drawn at random on their own
screen, and **Draw again** redraws until you like the look of it.

## Rotating partners on the clock

Pick **Rotating partners · on the clock** for a timed Americano. Each round runs for a set number
of minutes (15 by default) on a built-in round clock with an alarm. Tally the points your team
wins with the plus and minus buttons, or type them. Every point goes on your own total, the
highest total wins, and there are no playoffs. Matches won and point difference break ties.

The clock is timestamp based, so it stays right when the phone locks. Each round has its own
clock, and leaving a round pauses it. The clock also shows in the fixed pairs on the clock format.

## Two ways to score

**Points** — each match is played to a fixed total (24 by default). Type one team's score and the
other fills itself in, because the two must add up.

**On the clock** — each round runs for a set number of minutes (5, 10, 15, 20, 25 or 30) and you
log the games each side won. Nothing is capped and nothing is derived, so 6–4 stays 6–4.

In fixed pairs on the clock, rounds are **ranked on matches won**, not games. Sides of different standard finish on
wildly different scorelines in the same quarter of an hour — one court ends 6–2 while another
ends 12–8 — so counting games would put a team that lost 12–8 above a team that won 6–2. Games
are still recorded and shown, and break ties.

A fixed points total is the same size every match, so there the running total stays the primary
measure, exactly as an Americano should be.

> Don't fake fixed pairs by typing pair names into 4-player rotating mode — it would put *two*
> pairs on the same side of the net rather than pitting them against each other.

## What it does

- **4 to 12 players.** Courts, rounds and sit-outs all adapt to the number you pick.
- **Fair rotations.** Partners are spread as evenly as the maths allows (see below).
- **Even sit-outs.** When the count doesn't divide by four, nobody sits out twice before
  everyone has sat out once.
- **Points or a clock.** Play to a fixed total, or run timed rounds and log the games won.
- **Live standings**, ranked on the measure that actually fits the format (see above).
- **Fix a name mid-tournament** without touching the schedule or the scores.
- **Share results** straight to the group chat from the phone's share sheet, with a points-by-round
  table on the results screen. Players level on every measure share a rank (=2) and a dead heat
  at the top is called as one.
- **No pop-up dialogs.** Going back from the matches and starting again both take a second tap,
  which works inside WhatsApp and other in-app browsers that block confirm boxes.
- **Back out at any point** — every screen has a back control, and the phone's own back
  gesture walks the same path.
- **Fits round the notch.** Insets itself clear of the Dynamic Island and the home indicator.
- **Folding phones and dual screens.** Cover screens get a tighter layout. Unfolded, the courts and
  the standings sit side by side. On a hinged screen in book posture the two panes land on
  separate halves, and in tabletop posture the courts go on the top half and the standings on the
  bottom half. The hinge layouts use the viewport segments media queries, which Chrome and Edge
  support. Safari ignores them and uses the width based layout instead.
- **Saves automatically** on the scorekeeper's phone — a refresh, a locked screen or a closed
  tab won't lose the day.
- **Works offline** once opened. Fonts are embedded in the page; nothing is fetched at runtime.

## On the rotation

An Americano is fair when every player partners every other player about equally often, and
faces every other player about equally often. Those two goals compete, so the schedules here
were solved rather than guessed.

For **4, 8 and 12 players** the app ships exhaustively-searched tables:

| Players | Rounds | Every duo partners | Every duo opposes |
|--------:|-------:|:-------------------|:------------------|
| 4       | 3      | exactly once       | exactly twice     |
| 8       | 7      | exactly once       | exactly twice     |
| 12      | 11     | exactly once       | 1–3 times         |

The 4 and 8 tables are optimal on both axes at once — every pair partners exactly once *and*
opposes exactly twice. (The textbook circle-method rotation gets the partners right but leaves
some pairs never facing each other at all, which is what this replaces.)

For the other counts a solver runs in the browser when you press **Continue**, minimising
partner repeats, opponent repeats and sit-out imbalance together. It takes a fraction of a
second and is deterministic per tournament.

Some counts can't reach a full rotation in a sensible number of rounds — 11 players need 14
rounds for everyone to partner everyone. The setup screen tells you where you stand instead of
quietly producing a lopsided draw.

Verify the shipped tables yourself:

```bash
node tools/verify-schedule.js
```

## Files

| File | Purpose |
|------|---------|
| `index.html` | The whole app — markup, styles, logic and embedded fonts |
| `manifest.webmanifest` | Home-screen install metadata |
| `sw.js` | Service worker for offline use |
| `tools/verify-schedule.js` | Independently checks the built-in schedules |

## Licence

MIT — do what you like with it.
