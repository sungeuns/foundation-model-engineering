"""Trace a scalar SSD recurrence across chunk boundaries, using exact fractions."""

from fractions import Fraction


def unroll(inputs, decays, incoming):
    """Represent each output in this chunk as offset + gain * incoming."""
    offset, gain = 0, 1
    outputs = []
    for token, decay in zip(inputs, decays, strict=True):
        offset = token + decay * offset
        gain *= decay
        outputs.append(offset + gain * incoming)
    return outputs


def evaluate(inputs, decays, chunk_size, *, carry=True):
    if len(inputs) != len(decays) or chunk_size < 1:
        raise ValueError("use one decay per input and a positive chunk size")
    outputs = []
    state = 0
    for start in range(0, len(inputs), chunk_size):
        block = slice(start, start + chunk_size)
        values = unroll(inputs[block], decays[block], state if carry else 0)
        outputs.extend(values)
        state = values[-1]
    return outputs


if __name__ == "__main__":
    inputs = [2, 4, 1]
    decays = [Fraction(3, 4), Fraction(1, 2), Fraction(1, 4)]
    expected = [2, 5, Fraction(9, 4)]
    for size in (1, 2, 3):
        for carry in (True, False):
            outputs = evaluate(inputs, decays, size, carry=carry)
            print(f"chunk={size} carry={carry}: " + ", ".join(map(str, outputs)))
            if carry:
                assert outputs == expected
