# Can one edit fix a prediction without breaking a neighbor?

[한국어 활동지](weight-edit.ko.md) · [Browser lab](https://sungeuns.github.io/foundation-model-engineering/chapter-19/mechanistic-interpretability/#weight-edit-lab) · [Python source](../../public/labs/weight_edit.py)

A 15-minute exercise for two people. Use the synthetic layer below. One partner proposes a change, the other tries to find an input that breaks it. No setup is required.

## 1. Predict before moving the sliders (4 minutes)

For input (x, y), A scores x and B scores y. Subtract αx from A and add αx to B. The margin is A minus B. A tie fails either requirement.

- The target (1, 0) must switch to B.
- The neighbor (1.5, −1) must still choose A.
- The control (0, 1) must still choose B.

Try α = 1 on paper. Which requirement fails? Find the whole interval of strengths from 0 to 1 that satisfies all three. Check your interval in the lab with neighbor protection off.

<details>
<summary>Check your inequalities</summary>

The new margins are 1 − 2α, 2.5 − 3α and −1. Full strength flips the neighbor. The target needs α above 1/2 and the neighbor needs α below 5/6. At α = 0.75 the margins are −0.50, +0.25 and −1.00. Neither endpoint works.

</details>

## 2. Rewrite the acceptance test (6 minutes)

A colleague requires the neighbor’s two scores to stay exactly fixed. Turn on protection. Now the amount moved from A to B is α(x + 1.5y). The control’s margin is allowed to change by **at most one**. Find a strength that passes, or prove that none can.

<details>
<summary>Check what protection costs</summary>

The neighbor stays fixed because 1.5 + 1.5(−1) = 0. The target still requires α above 1/2. The control’s margin changes by −3α, so the new limit requires α at most 1/3. The conditions are incompatible in this edit family. The control still chooses B. A test of winners alone would accept a change that violates the margin limit.

</details>

## 3. Choose the evidence (5 minutes)

You propose eight edits and keep the highest score on 500 questions hidden from the editor. Your partner points out that the next editor inherits the winning weights. Decide whether the 500 questions can measure the final gain. Write down a control and one reason to roll back before reading the answer.

<details>
<summary>Compare your decision</summary>

The questions influenced selection through the winner. Reserve fresh problems and compare the edited model with its immutable parent on the same prompts. Also test random edits with matching norms and the same search budget. Report both fixed and newly broken cases. Restore the parent if any required neighbor fails. Read [how SELFWRITE separates selection and testing](https://sungeuns.github.io/foundation-model-engineering/chapter-19/mechanistic-interpretability/#selfwrite).

</details>
