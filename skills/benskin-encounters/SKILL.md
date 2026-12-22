---
name: benskin-encounters
description: How to add or change an encounter in Benskin, meaning a police check, a bandit posing as a client, a client who flees without paying or gets off a rough ride, or anything that touches the rider's money. Load before you edit crates/sim, data/tariffs.toml or a decision the player makes on the road.
license: Apache-2.0
---

# Encounters and money

An encounter is a fast decision with a price. Its rules live in `crates/sim`, without the
engine, so that thousands of days run in one second.

## What a good encounter has

1. **Two or three answers**, each right in some situation.
2. **Clues** the player can read in about three seconds.
3. **A cost for every answer:** money, time, repairs or an unhappy client.
4. **No fixed reflex that always wins.** A player who reads the clues must earn more than one
   who always does the same thing.
5. **No instant game over.** Bad luck costs money, and the day goes on.

## Add or change one

1. Write the rule as a pure function in `crates/sim`. It takes the situation, the answer and
   the tariffs, and returns an `Outcome`. Pass the result of any chance as an argument.
2. Write one test per situation and answer that matters.
3. Add the encounter to `day.rs`, so the simulated riders meet it.
4. Run `just ride 5000`. Compare the riders before and after your change.
5. Then build the scene in `crates/game`. It calls the rule and never copies it.

## Client comfort

- A client feels sudden vertical jolts. Only hard ones count.
- A bad road and a careless driver together lose the client. A bad road alone never does.
- The client complains first and withholds the tip. Then the client gets off and pays nothing.
- Each client has a patience of their own.

## Money rules

- Amounts are whole FCFA, in `data/tariffs.toml` only. Never write an amount in code.
- Only a person sets `calibrated = true`, once the team has given real prices.
- Cash can be stolen. Mobile money cannot, but each deposit has a fee.
- The mobile money operator is fictional.

## Tone

Laugh at the situation, never at an ethnic group, a religion or a real person. Uniforms,
badges and places are fictional, and honest officers exist. Cut away before any violence.
