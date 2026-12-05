# Which records count? A 15-minute reading group

[한국어 활동지](retrieval-review.ko.md)

For a retrieval or ML evaluation study group. Work in pairs with paper or a shared editor. Keep the answers collapsed until each person has written down a numerator and denominator.

## 1. Return two documents (5 minutes)

Six documents, A through F, are already ranked from nearest to farthest from a query. The green team can open C and E. A search service takes the first three candidates, checks permission, then returns up to two documents.

1. Write the IDs the service returns and the IDs an exact scan of the team's documents would return.
2. Calculate recall. Change just the candidate budget to achieve full recall.
3. The red team can open only F. What is full recall for red? How would you record a query from a team with no eligible documents?

<details>
<summary>Check the retrieval trace</summary>

The first three candidates contain C. The reference has C and E, so recall is 1/2. Inspecting the first five brings in E. For red, inspecting six returns F and gives 1/1. When the reference is empty, record that case separately. The recall fraction is undefined.

</details>

## 2. Staff a review queue (7 minutes)

A benchmark curator checks pairs of documents for duplication. Among 20 true duplicates, the detector flags 16. Among 10,000 unrelated pairs, it flags 100.

1. If reviewers open every flag, how many decisions will they make? What fraction will confirm a duplicate?
2. A colleague studies a different sample with 100 duplicates and 100 unrelated pairs. Keep the detector's recall and false-positive rate fixed. Predict the colleague's precision.
3. Which number would you use to budget reviewer time for the original queue, and what else would you need to measure?

<details>
<summary>Check the queue estimate</summary>

The original queue contains 116 pairs. Its precision is 16/116, about 13.8%. In the balanced sample the detector flags 80 duplicates and one unrelated pair, so precision is 80/81, about 98.8%. For the original workload, multiply 116 by the measured mean review time per flag. If repeat reviews are part of the process, include them in the time measurement.

</details>

## 3. Compare your denominators (3 minutes)

Each partner explains one metric in a sentence beginning “Out of all …”. In the retrieval case, start with the eligible nearest documents. In the queue case, start with the flagged pairs. Check the retrieval arithmetic with the [Python exercise](../../public/labs/filtered_recall.py), then revisit [filtered search](https://sungeuns.github.io/foundation-model-engineering/chapter-14/vector-indexing-and-db-solutions/#filtered-recall) and [contamination detection](https://sungeuns.github.io/foundation-model-engineering/chapter-17/contamination-issues/#contamination-review-queue).
