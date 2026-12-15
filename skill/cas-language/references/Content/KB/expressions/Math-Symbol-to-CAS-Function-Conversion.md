# Math Symbol to CAS Function Conversion

Quick reference for converting mathematical symbols to CAS function syntax.

> **Note:** Symbols should not be used in CAS expressions. Always use the CAS function names instead.

## Symbol Reference Table

| Symbol | Symbol Name | Description | CAS Function | Example Symbol | Example CAS |
|--------|-------------|-------------|--------------|----------------|-------------|
| `+` | Plus | Addition | `plus` | `A + B` | `A plus B` |
| `-` | Minus | Subtraction | `minus` | `A - B` | `A minus B` |
| `×` | Times | Multiplication | `times` | `A × B` | `A times B` |
| `÷` | Divide | Division | `div` | `A ÷ B` | `A div B` |
| `*` | Star | Power | `power` | `A * 2` | `A power 2` |
| `⌈/` | Ceiling reduce | Maximum (reduction) | `ceiling` | `⌈/A` | `ceiling A` |
| `⌊/` | Floor reduce | Minimum (reduction) | `floor` | `⌊/A` | `floor A` |
| `⌈` (binary) | Ceiling | Maximum | `max` | `A ⌈ B` | `A max B` |
| `⌊` (binary) | Floor | Minimum | `min` | `A ⌊ B` | `A min B` |
| `\|` | Pipe | Absolute value | `absval` | `\|A` | `absval A` |
| `\|` (binary) | Pipe | Modulo/remainder | `residue` or `mod` | `A\|B` | `A residue B` or `A mod B` |
| `>` | Greater than | Greater than | `gt` | `A > B` | `A gt B` |
| `≥` | Greater or equal | Greater or equal | `ge` | `A ≥ B` | `A ge B` |
| `<` | Less than | Less than | `lt` | `A < B` | `A lt B` |
| `≤` | Less or equal | Less or equal | `le` | `A ≤ B` | `A le B` |
| `=` | Equals | Equal | `eq` | `A = B` | `A eq B` |
| `≠` | Not equal | Not equal | `ne` | `A ≠ B` | `A ne B` |
| `∧` | And | And | `and` | `A ∧ B` | `A and B` |
| `∨` | Or | Or | `or` | `A ∨ B` | `A or B` |
| `~` | Tilde | Not | `not` | `~A` | `not A` |

## Key Syntax Rules

**Execution Order:** CAS executes **right to left**

Example:
- `2 times 3 plus 4` = `2 times (3 plus 4)` = 14

**Override with Parentheses:**

Example:
- `(2 times 3) plus 4` = `6 plus 4` = 10

## Common Patterns

### Simple Math
```
Symbol:  BALANCE × (1 + RATE ÷ 100)
CAS:     BALANCE times (1 plus (RATE div 100))
```

### Logical Conditions
```
Symbol:  (SCORE≥500) ∧ (LTV≤80)
CAS:     (SCORE ge 500) and (LTV le 80)
```

### Conditional Expression
```
Symbol:  (BALANCE>0) × BALANCE
CAS:     if (BALANCE gt 0)(BALANCE)(0)
```
