# Roll Result Structures

This document describes the nested JSON structures returned by the R2 evaluator.

## Base Die Structure

Each individual die has a recursive nested structure:

```javascript
{
  value: 6,           // The face value rolled
  exploded: true,     // Whether this die exploded
  nextRoll: {         // The next roll in the explosion chain (null if didn't explode)
    value: 6,
    exploded: true,
    nextRoll: {
      value: 3,
      exploded: false,
      nextRoll: null
    }
  },
  total: 15          // Sum of explosion chain (6 + 6 + 3)
}
```

> **Explosion trigger:** `exploded` is `true` whenever a face triggers a re-roll.
> For a bare `!` the trigger is the die's maximum face; for a threshold `!N`
> (e.g. `d6!5`) any face `>= N` triggers an explosion. The nested structure is
> identical in both cases.

## Roll Type Structures

### Generic Rolls (`rollType: 'generic'`)
Standard dice rolls like `2d6`, `3d8!`, `4d6k3`

```javascript
{
  value: 14,          // Final total (including modifier)
  rollType: 'generic',
  dice: [             // Array of die structures
    {value: 5, exploded: false, nextRoll: null, total: 5},
    {value: 6, exploded: true, nextRoll: {...}, total: 9}
  ],
  modifier: 3,        // Additive modifier (null if none)
  droppedDice: [],    // Dropped dice (for keep operations)
  keepOperation: null // 'highest', 'lowest', 'advantage', 'disadvantage'
}
```

### Savage Worlds Wild Die (`rollType: 'savageWild'`)
Single SW roll like `s8w6`, `s8w6+2t4r4`

```javascript
{
  value: 16,          // Final total: max(traitTotal, wildTotal) + modifier
  rollType: 'savageWild',
  traitDie: {         // Nested die structure
    value: 8,
    exploded: true,
    nextRoll: {value: 6, exploded: false, nextRoll: null},
    total: 14         // 8 + 6
  },
  wildDie: {          // Nested die structure
    value: 6,
    exploded: true,
    nextRoll: {value: 2, exploded: false, nextRoll: null},
    total: 8          // 6 + 2
  },
  usedDie: 'trait',   // Which die was higher ('trait' or 'wild')
  modifier: 2,        // Additive modifier
  targetNumber: 4,    // Target number (null if not specified)
  raiseInterval: 4,   // Raise interval (null if not specified)
  raises: {           // Raises info (null if no target number)
    success: true,
    raises: 3,        // Number of raises (16-4)/4 = 3
    margin: 12,       // Margin (16-4)
    description: 'Success'
  }
}
```

### Multiple Savage Worlds (`rollType: 'savageWildMultiple'`)
Multiple SW rolls like `2xs8w6+2t4r4`

```javascript
{
  value: 28,          // Sum of all roll values
  rollType: 'savageWildMultiple',
  rolls: [            // Array of complete savageWild structures
    {
      value: 14,
      rollType: 'savageWild',
      traitDie: {...},
      wildDie: {...},
      usedDie: 'trait',
      modifier: 2,
      targetNumber: 4,
      raiseInterval: 4,
      raises: {success: true, raises: 2, margin: 10, description: 'Success'}
    },
    {
      value: 14,
      rollType: 'savageWild',
      traitDie: {...},
      wildDie: {...},
      usedDie: 'wild',
      modifier: 2,
      targetNumber: 4,
      raiseInterval: 4,
      raises: {success: true, raises: 2, margin: 10, description: 'Success'}
    }
  ],
  modifier: 2,        // Also at top level for reference
  targetNumber: 4,
  raiseInterval: 4
}
```

### Savage Worlds Extras (`rollType: 'savageExtras'`)
Extras rolls like `e6`, `3e8+2`

```javascript
{
  value: 17,          // Total of all dice + modifier
  rollType: 'savageExtras',
  dice: [             // Array of nested die structures
    {value: 6, exploded: true, nextRoll: {value: 2, exploded: false, nextRoll: null}, total: 8},
    {value: 6, exploded: false, nextRoll: null, total: 6}
  ],
  modifier: 3,
  targetNumber: null,
  raiseInterval: null
}
```

### Multiple Rolls (`rollType: 'multiple'`)
Multiple generic rolls like `3x[2d6+3]`

```javascript
{
  value: 42,          // Sum of all roll values
  rollType: 'multiple',
  rolls: [            // Array of complete roll structures (any type)
    {
      value: 14,
      rollType: 'generic',
      dice: [...],
      modifier: 3,
      droppedDice: []
    },
    {
      value: 17,
      rollType: 'generic',
      dice: [...],
      modifier: 3,
      droppedDice: []
    },
    {
      value: 11,
      rollType: 'generic',
      dice: [...],
      modifier: 3,
      droppedDice: []
    }
  ]
}
```

## Helper Functions for embedBuilder

### Traversing Explosion Chains

```javascript
function formatDieChain(die) {
  if (!die.nextRoll) {
    return `${die.value}`;
  }
  const chain = [];
  let current = die;
  while (current) {
    chain.push(current.exploded ? `${current.value}💥` : current.value);
    current = current.nextRoll;
  }
  return chain.join(', ');
}
```

### Formatting Generic Rolls

```javascript
function formatGenericRoll(result) {
  const diceStr = result.dice.map(die => formatDieChain(die)).join(', ');
  let output = `**${result.value}** ← **[** ${diceStr} **]**`;

  if (result.modifier) {
    const sign = result.modifier > 0 ? '+' : '';
    output += ` ${sign}${result.modifier}`;
  }

  if (result.droppedDice && result.droppedDice.length > 0) {
    const dropped = result.droppedDice.map(die => die.total).join(', ');
    output += ` ~~*( ${dropped} )*~~`;
  }

  return output;
}
```

### Formatting Savage Worlds Rolls

```javascript
function formatSavageWildRoll(result) {
  const traitStr = formatDieChain(result.traitDie);
  const wildStr = formatDieChain(result.wildDie);

  let output = `Trait: ${traitStr} (${result.traitDie.total}), Wild: ${wildStr} (${result.wildDie.total})`;
  output += `\n**Result:** **${result.value}** • used ${result.usedDie} die`;

  if (result.raises) {
    if (result.raises.success) {
      const stars = '⭐'.repeat(result.raises.raises);
      output += `\n✅ Success${result.raises.raises > 0 ? ` with ${result.raises.raises} ${stars} raises` : ''}`;
    } else {
      output += `\n💀 Failure by ${Math.abs(result.raises.margin)}`;
    }
  }

  return output;
}
```
