"""Two-score weight edit and independent null selection experiment (Python 3.10+).

Section 19.1, Foundation Model Engineering. No model downloads or training.
https://sungeuns.github.io/foundation-model-engineering/chapter-19/mechanistic-interpretability/#weight-edit-lab
https://sungeuns.github.io/foundation-model-engineering/ko/chapter-19/mechanistic-interpretability/#weight-edit-lab
"""

from math import comb, hypot


def edit(rho=1.5, strength=1.0, protect=False):
    """Return the edited identity matrix and its change in Frobenius norm."""
    b = strength * rho if protect else 0.0
    matrix = ((1 - strength, -b), (strength, 1 + b))
    return matrix, hypot(strength, b) * 2**0.5


def margin(matrix, x):
    """First score minus second score, without softmax."""
    a, b = (sum(w * xi for w, xi in zip(row, x, strict=True)) for row in matrix)
    return a - b


def expected_gain(candidates, n=500):
    """Expected selected gain over a fixed 50% incumbent, in percentage points.

    Candidate scores are independent Binomial(n, 0.5) draws. Keep the incumbent
    on ties or losses. Sum the survival probabilities of every extra correct item.
    """
    if candidates < 1 or n < 2 or n % 2:
        raise ValueError("Use a positive candidate count and an even positive n")
    cdf = 0
    extra = 0.0
    for correct in range(n):
        cdf += comb(n, correct)
        if correct >= n // 2:
            extra += 1 - (cdf / 2**n) ** candidates
    return 100 * extra / n


if __name__ == "__main__":
    for protect in (False, True):
        w, norm = edit(protect=protect)
        print(f"protect={protect}  norm={norm:.3f}")
        for name, x in [("target", (1, 0)), ("neighbor", (1.5, -1)), ("control", (0, 1))]:
            print(f"  {name}: {x[0] - x[1]:+.2f} -> {margin(w, x):+.2f}")
    for k in (1, 8, 40):
        print(f"Candidates={k}: expected gate gain {expected_gain(k):.3f} pp")
