# Foundation Model Engineering

**[Read the book in English](https://sungeuns.github.io/foundation-model-engineering/)** · [한국어판](https://sungeuns.github.io/foundation-model-engineering/ko/) · [한국어 README](README.ko.md) · [Download the serving guide (EPUB)](https://github.com/sungeuns/foundation-model-engineering/releases/download/serving-guide-2026-11-r3/llm-serving-en-r3.epub)

A free textbook on training, serving, and evaluating foundation models. [Browse the labs and teaching materials](https://sungeuns.github.io/foundation-model-engineering/labs/) for worked examples, CPU notebooks, and printable worksheets.

[Browse six topics](https://sungeuns.github.io/foundation-model-engineering/#topics) · [Follow the four-step course](https://sungeuns.github.io/foundation-model-engineering/#learning-routes-title) · [Read a short investigation](https://sungeuns.github.io/foundation-model-engineering/#short-reads)

Press `/` in the book to search for a symptom such as `GPU OOM` or a method such as `SELFWRITE`. Select a heading’s `#` to share that explanation, or follow the lesson number back to its key idea.

**Can an LLM edit its own weights?** [Change one answer in your browser](https://sungeuns.github.io/foundation-model-engineering/chapter-19/mechanistic-interpretability/#weight-edit-lab). Protect the neighbor and watch what happens to the control. [Compare SELFWRITE, WeightCode and SEAL](https://sungeuns.github.io/foundation-model-engineering/chapter-19/mechanistic-interpretability/#selfwrite) or [run the Python lab](public/labs/weight_edit.py).

First visit? [Work through a serving incident on paper](https://sungeuns.github.io/foundation-model-engineering/chapter-1/learning-path-and-mastery/#first-study-session). Double a prompt, time an attention kernel, then decide how many requests fit. For a short Python experiment, [trace the state that disappears at a chunk boundary](https://sungeuns.github.io/foundation-model-engineering/chapter-20/mamba-and-s6/#chunk-boundary-state) or run `python3 public/labs/chunk_state.py` from a checkout (Python 3.10+, standard library).

**[Try the 24 GiB KV-cache calculator](https://sungeuns.github.io/foundation-model-engineering/chapter-12/kv-cache-management/?kv=1&batch=9&sequence=8192&generated=2048&layers=80&heads=8&dimension=128&precision=2&budget=24#kv-calculator).** In this example, nine prompts take 22.5 GiB. If each request generates another 2,048 tokens, how many full-length caches can the pool hold at once?

[![With 24 GiB available, nine prompts take 22.5 GiB, ten take 25 GiB, and nine requests at their full length take 28.125 GiB.](public/social/kv-budget-en.png)](https://sungeuns.github.io/foundation-model-engineering/chapter-12/kv-cache-management/?kv=1&batch=9&sequence=8192&generated=2048&layers=80&heads=8&dimension=128&precision=2&budget=24#kv-calculator)

[Why did length bucketing cut padding from 18 positions to 6 while peak KV stayed at 990 KiB?](https://sungeuns.github.io/foundation-model-engineering/chapter-12/length-bucketing-lab/) Follow six prompts through three CPU batches and reproduce the measurements.

## Start with one question

| Your question | Start here | What you can do |
| --- | --- | --- |
| The weights fit. Why does serving run out of memory? | [KV cache management](https://sungeuns.github.io/foundation-model-engineering/chapter-12/kv-cache-management/#kv-cache-capacity) | Compare [the recorded SmolLM2 run, from 990 to 1,350 KiB](https://nbviewer.org/urls/sungeuns.github.io/foundation-model-engineering/labs/2026-11/kv-cache-payload-worked-en.ipynb#cell-id=83af943d) with [the same batch in the calculator](https://sungeuns.github.io/foundation-model-engineering/chapter-12/kv-cache-management/?kv=1&batch=2&sequence=11&generated=4&layers=30&heads=3&dimension=64&precision=4&budget=24#kv-calculator). Run the [CPU notebook](https://sungeuns.github.io/foundation-model-engineering/chapter-12/kv-cache-management/#kv-payload-notebook) or size [a queue of mixed requests (XLSX)](https://sungeuns.github.io/foundation-model-engineering/labs/kv-queue-en.xlsx). |
| What does an attention weight actually do? | [Self-attention mathematics](https://sungeuns.github.io/foundation-model-engineering/chapter-3/self-attention-mathematics/#attention-weight-example) | Calculate the weights by hand with the [two-page worksheet and solution](https://sungeuns.github.io/foundation-model-engineering/labs/attention-worksheet-en.pdf), then try [the FlashAttention example where averaging the tiles gives 6 instead of 8](https://sungeuns.github.io/foundation-model-engineering/chapter-7/flash-attention/#online-softmax-tiles). |
| Does BERT score a word it left untouched? | [A five-token example](https://sungeuns.github.io/foundation-model-engineering/chapter-4/encoder-only/#mlm-target-example) | Calculate both losses. Then [change a padding value in cross-attention](https://sungeuns.github.io/foundation-model-engineering/chapter-4/encoder-decoder/#cross-attention-example) and predict which outputs move. |
| How many context positions does one image use? | [Visual token budget](https://sungeuns.github.io/foundation-model-engineering/chapter-11/vision-language-bridges/#visual-token-budget) | Change image size and count, then check [which number the model reads when the total is missing and the two items swap places](https://sungeuns.github.io/foundation-model-engineering/articles/receipt-grounding/). |
| Why did exact vector search return an empty list? | [Six documents and one access filter](https://sungeuns.github.io/foundation-model-engineering/chapter-14/vector-indexing-and-db-solutions/#filtered-recall) | [Run the standard-library Python exercise](public/labs/filtered_recall.py) and find the smallest candidate budget that recovers both eligible neighbors. |
| My RAG answer is wrong. Where did the evidence go? | [Trace one answer](https://sungeuns.github.io/foundation-model-engineering/chapter-14/rag-failure-modes-and-operational-design/#trace-a-rag-answer) | Trace six failures by chunk ID, then [change how many candidates reach the reranker](https://sungeuns.github.io/foundation-model-engineering/chapter-14/advanced-retrieval/#rrf-candidate-cutoff). |
| Why can the same word select different MoE experts? | [Top-k router lab](https://sungeuns.github.io/foundation-model-engineering/chapter-5/sparse-vs-dense-models/#moe-routing-lab) | Change the preceding words, then [trace six routed tokens across two CPU processes](https://sungeuns.github.io/foundation-model-engineering/chapter-5/expert-parallelism/#expert-dispatch-lab). |
| Which newly released models should I evaluate? | [Model comparison and sources](https://sungeuns.github.io/foundation-model-engineering/chapter-17/commercial-model-benchmarks/) | Compare 49 profiles, see [why two GPT-6.2 Astra settings both score 62 but take different times](https://sungeuns.github.io/foundation-model-engineering/chapter-17/commercial-model-benchmarks/#astra-effort-time), and run a [Python example of whole-request pricing](https://sungeuns.github.io/foundation-model-engineering/chapter-17/commercial-model-benchmarks/#long-context-cost). |
| Does a higher evaluation score justify a release? | [Experimental design and uncertainty](https://sungeuns.github.io/foundation-model-engineering/chapter-17/experimental-design-and-uncertainty/) | Find [why five validation cases produced six predictions](https://sungeuns.github.io/foundation-model-engineering/articles/ddp-sampler-audit/), then test a release decision with paired outcomes. |
| Can I train a model, break it, and resume it exactly? | [Tiny decoder lab](https://sungeuns.github.io/foundation-model-engineering/chapter-7/tiny-decoder-lab/) | Inspect [four errors in a single held-out sequence](https://sungeuns.github.io/foundation-model-engineering/chapter-7/tiny-decoder-lab/#decoder-copy-trace) before running the same experiment on a CPU. |

## What is inside

Both editions have [108 published lessons across 20 chapters](https://sungeuns.github.io/foundation-model-engineering/#book-contents). The last four chapters include [evaluation (7 lessons)](https://sungeuns.github.io/foundation-model-engineering/#chapter-17), [safety (4)](https://sungeuns.github.io/foundation-model-engineering/#chapter-18), [interpretability (4)](https://sungeuns.github.io/foundation-model-engineering/#chapter-19), and [state-space models and other emerging architectures (7)](https://sungeuns.github.io/foundation-model-engineering/#chapter-20). Each lesson ends with reasoning questions and references. The [learning paths](https://sungeuns.github.io/foundation-model-engineering/chapter-1/learning-path-and-mastery/) help you check prerequisites and choose a route.

Expect Python, linear algebra, and probability. Examples identify their simplifications; teaching simulations are not benchmark results. Time-sensitive comparisons identify their source and snapshot date. A provider's claim is kept separate from independently measured evidence.

[Eight evaluation profiles as of 2026-12-13](https://sungeuns.github.io/foundation-model-engineering/chapter-17/commercial-model-benchmarks/#december-evaluations) sit alongside the November 25 explorer. Evaluate [GPT-6.3 Astra under a deadline](https://sungeuns.github.io/foundation-model-engineering/chapter-17/commercial-model-benchmarks/#astra-persistent) or [audit Qwen4 BF16 and FP8 storage without downloading weights](https://sungeuns.github.io/foundation-model-engineering/chapter-4/various-llm-architectures/#qwen4-storage).

Check [GLM-5.4’s release status](https://sungeuns.github.io/foundation-model-engineering/chapter-17/commercial-model-benchmarks/#model-glm-54), find the [context limit of the Ling-3.2-air checkpoint](https://sungeuns.github.io/foundation-model-engineering/chapter-17/commercial-model-benchmarks/#ling-32-air-context), inspect the evaluation for [GPT-6.2 Sol](https://sungeuns.github.io/foundation-model-engineering/chapter-17/commercial-model-benchmarks/#model-gpt-62-sol), or read how [GLM-5.4 reuses its layers](https://sungeuns.github.io/foundation-model-engineering/chapter-4/various-llm-architectures/#glm-54-reusing-layers-separates-depth-from-capacity). [Measure how adding one token reduced the backing storage for a small CPU model’s KV cache by 4,608 bytes.](https://sungeuns.github.io/foundation-model-engineering/chapter-4/various-llm-architectures/#loop-cache-storage)

### Try a CPU lab

Can an attention mask leak a future token? Change the fifth value in a seven-token sequence and see whether the fourth output moves. This CPU example uses PyTorch and fixed inputs. [Run the mask test](https://sungeuns.github.io/foundation-model-engineering/chapter-4/hybrid-prefix-lm/#prefix-mask-test) · [Python source](public/labs/prefix_mask.py)

A customer asks in Korean whether they can replace a battery. The top search result tells them to open the back cover, a procedure written for a different model. [Read the retrieval experiment](https://sungeuns.github.io/foundation-model-engineering/chapter-14/lexical-to-semantic-search/#multilingual-retrieval-check), [inspect the scores for all eight queries](public/labs/2026-11/multilingual-retrieval.json), or [run BM25 and multilingual E5 on CPU](public/labs/multilingual_retrieval.py).

Give a decoder four symbols, then cover its earlier tokens. Can it still copy the sequence? [Run the English notebook on Binder](https://mybinder.org/v2/gh/sungeuns/foundation-model-engineering/b6a54ff80e80cbf10d68b15d4419bbae2269ef7e?urlpath=lab%2Ftree%2Fpublic%2Flabs%2Ftiny-decoder-lab.ipynb) without signing in, or [compare the saved test losses with and without earlier tokens](https://nbviewer.org/urls/sungeuns.github.io/foundation-model-engineering/labs/2026-11/tiny-decoder-worked-en.ipynb#cell-id=compare-results). The notebook generates its own data and runs on CPU. The [lab guide](https://sungeuns.github.io/foundation-model-engineering/chapter-7/tiny-decoder-lab/) includes local and Colab instructions. [Download the November notebooks](https://github.com/sungeuns/foundation-model-engineering/releases/tag/2026-11-labs) for offline work.

Two candidates gain 15 percentage points on the target task. Run the [target improvement case](https://sungeuns.github.io/foundation-model-engineering/chapter-17/experimental-design-and-uncertainty/?scenario=gain#release-lab) and the [retention regression case](https://sungeuns.github.io/foundation-model-engineering/chapter-17/experimental-design-and-uncertainty/?scenario=regression#release-lab). Which would you release? You can also run the same script from a checkout with Python 3.10+.

```bash
python public/labs/paired_release.py --scenario gain
python public/labs/paired_release.py --scenario regression
```

Then try `uncertain` and `missing`. The [evaluation guide](https://sungeuns.github.io/foundation-model-engineering/chapter-17/experimental-design-and-uncertainty/) explains why a target improvement can still produce Review or Block. This lab uses Python 3.10+ and the standard library. The decoder and release examples generate synthetic data so you can reproduce each result.

Teaching a study group? Try the [15-minute weight editing challenge](docs/teaching/weight-edit.md). One partner proposes a change, the other finds a counterexample.

For retrieval, use the [15-minute retrieval and evaluation worksheet](docs/teaching/retrieval-review.md). Partners calculate two different denominators before opening the worked answers.

### Follow and contribute

- For a syllabus or paper, use [the book citation](CITATION.cff) or GitHub’s **Cite this repository** for APA or BibTeX. Each chapter’s **Cite this chapter (RIS)** download records its language, revision date and exact manuscript. When reporting an experiment, also record the code revision and runtime you used.
- Bookmark the project with a GitHub star if it is useful. Share a specific lesson with someone facing the same engineering problem.
- Subscribe to the [full text of selected articles](https://sungeuns.github.io/foundation-model-engineering/articles.xml) or follow chapter updates in [English](https://sungeuns.github.io/foundation-model-engineering/feed.xml) or [한국어](https://sungeuns.github.io/foundation-model-engineering/ko/feed.xml).
- [Report a correction](https://github.com/sungeuns/foundation-model-engineering/issues/new/choose): include the page, the claim or behavior, and a source or reproducible example.
- [Contribute](CONTRIBUTING.md): technical corrections, clearer examples, Korean phrasing, and accessible interactions are welcome.

Seongeun So maintains this independent textbook. Gemini helped translate the first Korean edition from English. Codex wrote and ran the [Whisper sample-rate experiment](https://sungeuns.github.io/foundation-model-engineering/articles/whisper-sample-rate/) and adapted the results into the short article. [Original translation note](https://github.com/sungeuns/foundation-model-engineering/blob/7c1f561b5992d92ce243f1b7239df77bdf81e23a/README.md#L17)

When revising a lesson, contributors edit the English first, then update the Korean in the same change, including its formulas, code and worked examples. The review log records what was checked for each lesson. [Editing guidelines](CONTRIBUTING.md) · [Lesson review log](docs/editorial_rewrite_worklog.md)

Data For Science featured the book in the September 23, 2026 edition of [Data Science Briefing, issue 337](https://data4sci.com/newsletter/data-science-briefing-337).

---

## Tech Stack
- **Framework:** Astro 6
- **Content:** MDX
- **Styling:** Vanilla CSS (Book-like theme)
- **Fonts:** Locally installed fonts for text and code, with CJK fallbacks. Math uses [KaTeX fonts served with the book](public/licenses/katex.txt).

## Getting Started

To run this project locally, you need Node.js v22.12.0 or higher.

### Prerequisites

If you are using `nvm`, you can switch to Node 22:

```bash
source ~/.nvm/nvm.sh
nvm use 22
```

If you don't have Node 22 installed via nvm:

```bash
nvm install 22
```

### Installation

Install dependencies:

```bash
npm ci
```

### Development

Start the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:4321`.

### Build

To build the static site:

```bash
npm run build
```

The output will be in the `dist/` directory.

To preview the production build locally, use:

```bash
npm run preview
```

If you use `serve`, run `serve dist` instead of `serve -s dist`. This project is a static multi-page Astro site, not a single-page app. The `-s` option forces all routes back to the root `index.html`, which breaks page navigation and locale switching.

## GitHub Pages

For local development and normal local builds, the site uses the root path `/`.

Repository:

`https://github.com/sungeuns/foundation-model-engineering`

For GitHub Pages repo hosting under:

`https://sungeuns.github.io/foundation-model-engineering/`

build with:

```bash
SITE_BASE=/foundation-model-engineering/ npm run build
```

That sets Astro's `base` only for the deployment build, so local `npm run dev` routing stays normal while GitHub Pages still gets the correct subpath links.

## ⚖️ License & Disclaimer

This project is licensed under the [MIT License](LICENSE). The two SmolLM2 KV cache measurement notebooks include their Apache 2.0 license and original source in each file.
For more information regarding the project's status as a personal, non-affiliated open-source resource, please see the [DISCLAIMER](DISCLAIMER.md) file.
