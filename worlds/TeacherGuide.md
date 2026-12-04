# Flurb teacher guide

Ask students to predict, trace, then explain one change. R, L, U and D each move one square. Coordinates start at the upper left. For level 2 the prediction stops one move before the full board route. For level 30 reverse the outward route and invert each move.

## 1 Will Flurb make it? 

Will Flurb get the fruit?

Hint — Trace each arrow.

Answer — Yes

Board route RRUR for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_R"><next><block type="fw_R"><next><block type="fw_U"><next><block type="fw_R" /></next></block></next></block></next></block></xml>
```
</details>

## 2 Where will Flurb stop? 

Where does Flurb stop? Count from zero at the top left.

Hint — Right changes x.

Answer — 2,2

Board route RRUR for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_R"><next><block type="fw_R"><next><block type="fw_U" /></next></block></next></block></xml>
```
</details>

## 3 Missing instruction 

Insert one move before the last arrow.

Hint — Look above the turn.

Board route RRUR for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_R"><next><block type="fw_R"><next><block type="fw_U"><next><block type="fw_R" /></next></block></next></block></next></block></xml>
```
</details>

## 4 Broken program 

Replace one wrong arrow.

Hint — Check move three.

Board route RRUR for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_R"><next><block type="fw_R"><next><block type="fw_U"><next><block type="fw_R" /></next></block></next></block></next></block></xml>
```
</details>

## 5 Become the teacher 

Why does this program fail?

Hint — Compare the third move with the fruit.

Answer — Wrong direction

Board route RRUR for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_R"><next><block type="fw_R"><next><block type="fw_U"><next><block type="fw_R" /></next></block></next></block></next></block></xml>
```
</details>

## 6 Staircase 

Climb the stairs with arrows.

Hint — Look for pairs.

Board route RURURU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_R"><next><block type="fw_U"><next><block type="fw_R"><next><block type="fw_U"><next><block type="fw_R"><next><block type="fw_U" /></next></block></next></block></next></block></next></block></next></block></xml>
```
</details>

## 7 Do more with less 

Use at most three blocks.

Hint — Repeat a pair.

Board route RURURU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_repeat"><field name="A">3</field><statement name="B0"><block type="fw_R"><next><block type="fw_U" /></next></block></statement></block></xml>
```
</details>

## 8 How many times? 

Fix the repeat count.

Hint — Count the steps.

Board route RURURU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_repeat"><field name="A">3</field><statement name="B0"><block type="fw_R"><next><block type="fw_U" /></next></block></statement></block></xml>
```
</details>

## 9 Broken staircase 

Repair the order inside the loop.

Hint — Which move is safe first?

Board route RURURU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_repeat"><field name="A">3</field><statement name="B0"><block type="fw_R"><next><block type="fw_U" /></next></block></statement></block></xml>
```
</details>

## 10 Which program is better? 

Compare this loop with six separate arrows. Which uses fewer blocks and how many moves does it make?

Hint — Count blocks and moves separately.

Answer — Loop, six moves

Board route RURURU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_repeat"><field name="A">3</field><statement name="B0"><block type="fw_R"><next><block type="fw_U" /></next></block></statement></block></xml>
```
</details>

## 11 Left or right? 

With a red card, which side wins?

Hint — Follow the first branch.

Answer — Left

Board route UULL for red

Board route UURR for black

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_U"><next><block type="fw_U"><next><block type="fw_branch"><field name="A">red</field><statement name="B0"><block type="fw_L"><next><block type="fw_L" /></next></block></statement><statement name="B1"><block type="fw_R"><next><block type="fw_R" /></next></block></statement></block></next></block></next></block></xml>
```
</details>

## 12 Fix the fork 

Repair both card paths.

Hint — Check which color turns left.

Board route UULL for red

Board route UURR for black

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_U"><next><block type="fw_U"><next><block type="fw_branch"><field name="A">red</field><statement name="B0"><block type="fw_L"><next><block type="fw_L" /></next></block></statement><statement name="B1"><block type="fw_R"><next><block type="fw_R" /></next></block></statement></block></next></block></next></block></xml>
```
</details>

## 13 Prepare for anything 

Solve both colors with one program.

Hint — Move up twice before deciding.

Board route UULL for red

Board route UURR for black

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_U"><next><block type="fw_U"><next><block type="fw_branch"><field name="A">red</field><statement name="B0"><block type="fw_L"><next><block type="fw_L" /></next></block></statement><statement name="B1"><block type="fw_R"><next><block type="fw_R" /></next></block></statement></block></next></block></next></block></xml>
```
</details>

## 14 Secret rule 

Predict the turns for 3, 5 and 8 in order.

Hint — Does 5 count as five or less?

Answer — Left, left, right

Board route UULL for 1, 2, 3, 4, 5

Board route UURR for 6, 7, 8, 9, 10

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_U"><next><block type="fw_U"><next><block type="fw_branch"><field name="A">small</field><statement name="B0"><block type="fw_L"><next><block type="fw_L" /></next></block></statement><statement name="B1"><block type="fw_R"><next><block type="fw_R" /></next></block></statement></block></next></block></next></block></xml>
```
</details>

## 15 Three-way fork 

Cards 1–3 go left, 4–6 straight, 7–10 right. Pass all ten.

Hint — Nest another decision inside else.

Board route UULL for 1, 2, 3

Board route UUUU for 4, 5, 6

Board route UURR for 7, 8, 9, 10

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_U"><next><block type="fw_U"><next><block type="fw_branch"><field name="A">low</field><statement name="B0"><block type="fw_L"><next><block type="fw_L" /></next></block></statement><statement name="B1"><block type="fw_branch"><field name="A">mid</field><statement name="B0"><block type="fw_U"><next><block type="fw_U" /></next></block></statement><statement name="B1"><block type="fw_R"><next><block type="fw_R" /></next></block></statement></block></statement></block></next></block></next></block></xml>
```
</details>

## 16 Mystery number 

What is c, and will Flurb succeed?

Hint — Add the two values.

Answer — 5, yes

Board route RRRRRUU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_a"><field name="A">2</field><next><block type="fw_b"><field name="A">3</field><next><block type="fw_sum"><next><block type="fw_repeat"><field name="A">c</field><statement name="B0"><block type="fw_R" /></statement><next><block type="fw_U"><next><block type="fw_U" /></next></block></next></block></next></block></next></block></next></block></xml>
```
</details>

## 17 Change the number 

Change b to reach the turn.

Hint — Count the spaces before going up.

Board route RRRRRUU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_a"><field name="A">2</field><next><block type="fw_b"><field name="A">3</field><next><block type="fw_sum"><next><block type="fw_repeat"><field name="A">c</field><statement name="B0"><block type="fw_R" /></statement><next><block type="fw_U"><next><block type="fw_U" /></next></block></next></block></next></block></next></block></next></block></xml>
```
</details>

## 18 Broken calculator 

Replace the calculation. Keep a and b.

Hint — Compare addition and multiplication.

Board route RRRRRUU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_a"><field name="A">2</field><next><block type="fw_b"><field name="A">3</field><next><block type="fw_sum"><next><block type="fw_repeat"><field name="A">c</field><statement name="B0"><block type="fw_R" /></statement><next><block type="fw_U"><next><block type="fw_U" /></next></block></next></block></next></block></next></block></next></block></xml>
```
</details>

## 19 Growing staircase 

Make each step one space wider.

Hint — Change width after moving up.

Board route RURRURRRU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_width"><field name="A">1</field><next><block type="fw_repeat"><field name="A">3</field><statement name="B0"><block type="fw_repeat"><field name="A">width</field><statement name="B0"><block type="fw_R" /></statement><next><block type="fw_U"><next><block type="fw_change"><field name="A">1</field></block></next></block></next></block></statement></block></next></block></xml>
```
</details>

## 20 Shrinking staircase 

Start three spaces wide. Shrink each step by one.

Hint — Try a negative change.

Board route RRRURRURU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_width"><field name="A">3</field><next><block type="fw_repeat"><field name="A">3</field><statement name="B0"><block type="fw_repeat"><field name="A">width</field><statement name="B0"><block type="fw_R" /></statement><next><block type="fw_U"><next><block type="fw_change"><field name="A">-1</field></block></next></block></next></block></statement></block></next></block></xml>
```
</details>

## 21 Spot the pattern 

Which three-move pattern occurs three times?

Hint — Look at the beginning and end.

Answer — RUR

Board route RURUURURRRUR for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_R"><next><block type="fw_U"><next><block type="fw_R"><next><block type="fw_U"><next><block type="fw_U"><next><block type="fw_R"><next><block type="fw_U"><next><block type="fw_R"><next><block type="fw_R"><next><block type="fw_R"><next><block type="fw_U"><next><block type="fw_R" /></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></xml>
```
</details>

## 22 Invent a block 

Fill in Climb so all three calls work.

Hint — Use the repeated group.

Board route RURUURURRRUR for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_define"><statement name="B0"><block type="fw_R"><next><block type="fw_U"><next><block type="fw_R" /></next></block></next></block></statement><next><block type="fw_call"><next><block type="fw_U"><next><block type="fw_U"><next><block type="fw_call"><next><block type="fw_R"><next><block type="fw_call" /></next></block></next></block></next></block></next></block></next></block></next></block></xml>
```
</details>

## 23 Fix it once 

Fix all three calls with one edit.

Hint — Look inside Climb.

Board route RURUURURRRUR for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_define"><statement name="B0"><block type="fw_R"><next><block type="fw_U"><next><block type="fw_R" /></next></block></next></block></statement><next><block type="fw_call"><next><block type="fw_U"><next><block type="fw_U"><next><block type="fw_call"><next><block type="fw_R"><next><block type="fw_call" /></next></block></next></block></next></block></next></block></next></block></next></block></xml>
```
</details>

## 24 One block, many sizes 

Find the middle distance.

Hint — Count spaces between upward turns.

Board route RURRRURRU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_define"><statement name="B0"><block type="fw_repeat"><field name="A">distance</field><statement name="B0"><block type="fw_R" /></statement><next><block type="fw_U" /></next></block></statement><next><block type="fw_step"><field name="A">1</field><next><block type="fw_step"><field name="A">3</field><next><block type="fw_step"><field name="A">2</field></block></next></block></next></block></next></block></xml>
```
</details>

## 25 Build a toolkit 

Define Climb and call it twice.

Hint — Find a repeated left turn.

Board route LULUULULLU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_define"><statement name="B0"><block type="fw_L"><next><block type="fw_U"><next><block type="fw_L" /></next></block></next></block></statement><next><block type="fw_call"><next><block type="fw_U"><next><block type="fw_U"><next><block type="fw_call"><next><block type="fw_L"><next><block type="fw_U" /></next></block></next></block></next></block></next></block></next></block></next></block></xml>
```
</details>

## 26 Shopping list 

Collect apple, banana, then strawberry.

Hint — Follow the numbered fruit.

Board route RRUULU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_R"><next><block type="fw_R"><next><block type="fw_U"><next><block type="fw_U"><next><block type="fw_L"><next><block type="fw_U" /></next></block></next></block></next></block></next></block></next></block></xml>
```
</details>

## 27 Backpack 

Backpack = apple, banana, strawberry, orange. Positions start at 1. Which way?

Hint — Count to item three.

Answer — Right

Board route R for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_branch"><field name="A">fruit</field><statement name="B0"><block type="fw_R" /></statement><statement name="B1"><block type="fw_L" /></statement></block></xml>
```
</details>

## 28 Instruction backpack 

Insert the missing letter. Use R, L, U, D in the direction list.

Hint — Trace one letter at a time.

Board route LLURUU for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_list"><field name="A">LLURUU</field><next><block type="fw_follow" /></next></block></xml>
```
</details>

## 29 Corrupted map 

Repair one wrong letter. Use R, L, U, D in the direction list.

Hint — Trace one letter at a time.

Board route DDLDRR for map 1

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_list"><field name="A">DDLDRR</field><next><block type="fw_follow" /></next></block></xml>
```
</details>

## 30 Journey home 

Collect the numbered fruit, then use the recorded trail to retrace every step home on both maps. The outward list changes automatically.

Hint — Reverse the trail, then walk the opposite of each arrow.

Board route RRUULU for map 1

Board route RUURUL for map 2

<details><summary>Blockly solution XML</summary>

```xml
<xml xmlns="https://developers.google.com/blockly/xml"><block type="fw_follow"><next><block type="fw_reverse"><next><block type="fw_opposite" /></next></block></next></block></xml>
```
</details>

