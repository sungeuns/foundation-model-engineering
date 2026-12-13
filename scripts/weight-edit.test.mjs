import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';

function runPython(source) {
  execFileSync('python3', ['-B', '-c', source], { cwd: 'public/labs' });
}

test('rank-one edits preserve the chosen neighbor, including ties and zero strength', () => {
  runPython(`
from math import isclose
from weight_edit import edit, margin, expected_gain

for i in range(21):
    rho = i / 10
    for j in range(21):
        alpha = j / 20
        for protect in (False, True):
            w, norm = edit(rho, alpha, protect)
            assert isclose(margin(w, (1, 0)), 1 - 2*alpha, abs_tol=1e-12)
            expected = 1 + rho - (0 if protect else 2*alpha*rho)
            assert isclose(margin(w, (rho, -1)), expected, abs_tol=1e-12)
            control = -1 - (2*alpha*rho if protect else 0)
            assert isclose(margin(w, (0, 1)), control, abs_tol=1e-12)
            assert isclose(norm**2, 2*alpha**2 * (1 + (rho**2 if protect else 0)))
assert expected_gain(1, n=2) == 12.5
assert expected_gain(2, n=2) == 21.875
assert round(expected_gain(8), 3) == 3.183
`);
});

test('checkpoint index accounting distinguishes tensor keys, inverse scales and files', () => {
  runPython(`
from qwen_index import summarize

index = {"metadata": {"total_size": 1073741824.0}, "weight_map": {
    "a.weight": "one", "a.weight_scale_inv": "one", "b.weight": "two",
}}
assert summarize(index) == {"bytes": 2**30, "GiB": 1, "entries": 3, "shards": 2, "inverse_scales": 1}
`);
});

test('December AA readings have identical settings, units and source numbers in both editions', () => {
  const rows = ['', 'ko/'].map(prefix => {
    const page = readFileSync('src/pages/' + prefix + 'chapter-17/commercial-model-benchmarks.mdx', 'utf8');
    const table = page.split('<a id="december-evaluations"></a>')[1].split('<a id="astra-persistent"></a>')[0];
    const entries = table.split('\n').filter(line => /^\| [^|]+ \| \d+ \|/.test(line));
    assert.equal(entries.length, 8);
    for (const row of entries) {
      const id = row.match(/#ref-(\d+)/)[1];
      assert.ok(page.split('<a id="ref-' + id + '"></a>')[1].split('\n')[0].includes('https://artificialanalysis.ai/models/'));
    }
    return entries;
  });
  assert.deepEqual(...rows);
});
