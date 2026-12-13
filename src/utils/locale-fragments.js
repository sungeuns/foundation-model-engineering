import { canonicalKvSearch } from '../components/chapter-12/kv-scenario.mjs';
import { readBatchingIteration } from '../components/chapter-12/batching-iteration.js';
import { retrievalFragments } from '../components/chapter-14/retrieval-presets.js';
import { readReleaseScenario } from '../components/chapter-17/release-scenario.js';

// These IDs name the same authored exercise in both translations. Do not infer
// counterparts from heading order, translated slugs, or reference numbers.
const lessonFragments = {
  '/chapter-20/mamba-and-s6': ['chunk-boundary-state'],
  '/chapter-20/linear-attention': ['causal-linear-scan', 'context-state-memory'],
  '/chapter-1/learning-path-and-mastery': ['first-study-session'],
  '/chapter-1/deep-learning-paradigms': ['next-token-loss-example'],
  '/chapter-1/bitter-lesson': ['chinchilla-budget-example'],
  '/chapter-1/symbolism-vs-connectionism': ['logic-gate-lab'],
  '/chapter-2/markov-chains-to-rnns': ['pytorch-rnn'],
  '/chapter-2/dawn-of-attention': ['translation-alignment-example'],
  '/chapter-2/cnns-for-nlp': ['textcnn-filter-example'],
  '/chapter-3/self-attention-mathematics': ['context-projection', 'attention-weight-example', 'batched-padding-example'],
  '/chapter-3/multi-head-attention': ['two-head-calculation'],
  '/chapter-3/position-encoding-strategy': ['positional-encoding-grid', 'rope-position-precision'],
  '/chapter-3/layer-normalization-residuals': ['normalization-example', 'pytorch-normalization-check'],
  '/chapter-3/complexity-analysis': ['attention-scores-vs-kv-cache'],
  '/chapter-4/encoder-only': ['mlm-target-example'],
  '/chapter-4/decoder-only': ['shifted-target-example'],
  '/chapter-4/encoder-decoder': ['cross-attention-example'],
  '/chapter-4/various-llm-architectures': ['qwen4-storage', 'glm-54-layer-reuse', 'glm-54-cache-positions', 'mla-cache-example', 'variable-loop-checkpoint', 'loop-cache-storage'],
  '/chapter-4/hybrid-prefix-lm': ['prefix-mask-test'],
  '/chapter-5/sparse-vs-dense-models': ['moe-routing-lab'],
  '/chapter-5/expert-parallelism': ['expert-dispatch-lab'],
  '/chapter-5/case-study': ['dropless-routing-example'],
  '/chapter-6/tokenization-science': ['tokenizer-acceptance-probes'],
  '/chapter-6/large-scale-training-stability': ['loss-spike-replay'],
  '/chapter-7/data-parallelism': ['dp-ddp-gradient-trace', 'ddp-valid-targets', 'ddp-accumulation-denominator', 'ddp-sampler-audit'],
  '/chapter-7/zero-redundancy-optimizer': ['zero-shard-ownership'],
  '/chapter-7/flash-attention': ['online-softmax-tiles', 'flashattention-4'],
  '/chapter-7/tiny-decoder-lab': ['decoder-copy-trace', 'local-decoder-setup', 'compare-training-checkpoints'],
  '/chapter-8/power-law': ['scaling-loss-floor'],
  '/chapter-8/continued-pretraining-and-domain-adaptation': ['token-mixture-example', 'tokenizer-perplexity-example'],
  '/chapter-9/parameter-efficient-fine-tuning-peft': ['lora-projection-count', 'lora-merge-check'],
  '/chapter-10/human-feedback-loop': ['feedback-exposure-example'],
  '/chapter-10/dpo': ['reference-relative-example'],
  '/chapter-11/audio-and-speech-integration': ['scribe-speaker-events', 'whisper-sample-rate', 'sample-rate-listen', 'voice-playback-latency'],
  '/chapter-11/vision-language-bridges': ['visual-token-budget', 'receipt-grounding', 'point-and-answer'],
  '/chapter-12/length-bucketing-lab': ['prefill-measurements'],
  '/chapter-12/continuous-batching': ['decode-schedule', 'batching-simulator'],
  '/chapter-12/kv-cache-management': ['kv-cache-capacity', 'kv-calculator', 'mixed-request-budget', 'kv-payload-notebook', 'kv-batch-padding'],
  '/chapter-12/paged-attention-vllm': ['paged-kv-addresses'],
  '/chapter-12/speculative-decoding': ['speculative-sampling-example'],
  '/chapter-12/serving-policies-slos-and-fallbacks': ['sarvam-ttft-load', 'streaming-latency-trace'],
  '/chapter-13/knowledge-distillation': ['distillation-readout'],
  '/chapter-13/ptq-vs-qat': ['quantization-grid-example', 'ernie-expert-weights'],
  '/chapter-13/quantization-methods': ['weighted-rounding-example'],
  '/chapter-14/vector-indexing-and-db-solutions': ['greedy-search-detour', 'filtered-recall'],
  '/chapter-14/advanced-retrieval': ['rrf-candidate-cutoff'],
  '/chapter-14/rag-orchestration': ['renewal-routing'],
  '/chapter-14/lexical-to-semantic-search': ['retrieval-measurements', 'lexical-dense-example', 'multilingual-retrieval-check', ...retrievalFragments],
  '/chapter-14/graphrag-and-ontology': ['graph-evidence-example'],
  '/chapter-14/rag-failure-modes-and-operational-design': ['trace-a-rag-answer'],
  '/chapter-16/agent-reliability-recovery-and-guardrails': ['lost-ticket-receipt'],
  '/chapter-16/decision-models-and-selective-prediction': ['calibration-drift-example'],
  '/chapter-17/elo-rating-and-leaderboards': ['elo-vote-order'],
  '/chapter-17/academic-benchmarks': ['pass-at-k-example'],
  '/chapter-17/commercial-model-benchmarks': ['december-evaluations', 'astra-persistent', 'release-record', 'long-context-cost', 'background-completion-cost', 'prompt-cache-cost', 'ling-32-air-context', 'astra-effort-time', 'gpt-62-api-requests'],
  '/chapter-17/production-evaluation-and-release-gates': ['release-gate-example'],
  '/chapter-17/contamination-issues': ['contamination-review-queue'],
  '/chapter-17/llm-as-a-judge': ['translation-rubric-example'],
  '/chapter-17/experimental-design-and-uncertainty': ['release-lab'],
  '/chapter-19/mechanistic-interpretability': ['selfwrite', 'weight-edit-lab', 'induction-copy-trace', 'induction-probe'],
  '/chapter-19/probing-classifiers': ['probe-projection-coordinates'],
};

// chapterPath comes from the canonical chapter inventory, not the browser URL.
// Model IDs come from the snapshot that supplies both translated profile tables.
export function sharedLocaleFragments(chapterPath, modelIds = []) {
  if (!chapterPath) return [];
  const models = chapterPath === '/chapter-17/commercial-model-benchmarks'
    ? modelIds.map(id => `model-${id}`) : [];
  return ['overview', 'quizzes', 'references', ...(lessonFragments[chapterPath] || []), ...models];
}

// An empty anchor immediately before a heading names the same passage.
// Stop at prose, linked content, or a component instead of guessing its section.
export function sharedHeadingAliases(headings, sharedFragments) {
  const aliases = new Map();
  for (const heading of headings) {
    const markers = [];
    let previous = heading.previousElementSibling;
    while (previous?.matches('a[id]:empty:not([href])')) {
      markers.push(previous.id);
      previous = previous.previousElementSibling;
    }
    const shared = markers.find(id => sharedFragments.includes(id));
    if (shared) {
      aliases.set(heading.id, shared);
      for (const marker of markers) aliases.set(marker, shared);
    }
  }
  return aliases;
}

export function localeHref(baseHref, hash, sharedFragments, search = '', aliases) {
  let scenario = '';
  if (search && sharedFragments.includes('kv-calculator')) scenario = canonicalKvSearch(search);
  if (search && sharedFragments.includes('batching-simulator')) {
    const iteration = readBatchingIteration(search);
    if (iteration !== null) scenario = `?iteration=${iteration}`;
  }
  if (search && sharedFragments.includes('release-lab')) {
    const release = readReleaseScenario(search);
    if (release) scenario = `?scenario=${release}`;
  }
  const pageHref = baseHref.split('#')[0] + scenario;
  if (!hash.startsWith('#')) return pageHref;
  let id;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return pageHref;
  }
  const target = sharedFragments.includes(id) ? id : aliases?.get(id);
  return sharedFragments.includes(target) ? `${pageHref}#${encodeURIComponent(target)}` : pageHref;
}
