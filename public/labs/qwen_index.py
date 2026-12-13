"""Audit two Qwen4 checkpoint indexes with Python 3.10+, standard library.

Only the two pinned JSON indexes are fetched. No weights or model code.
https://sungeuns.github.io/foundation-model-engineering/chapter-4/various-llm-architectures/#qwen4-storage
https://sungeuns.github.io/foundation-model-engineering/ko/chapter-4/various-llm-architectures/#qwen4-storage
"""

import hashlib
import json
from urllib.request import urlopen


INDEXES = [
    ("Qwen4-35B-A3B", "c93e56b88723044caa5fb44d752795e41f7a0cc8",
     "0e83dee470bca51ebfd44394ac57cd7136e3ce497660af7c47c171348242e947"),
    ("Qwen4-35B-A3B-FP8", "96ea0a8503cae69ab63ba4710bce595e50d2998e",
     "2b2c439ee21216b63d9fb49fe214c37f527077f4b40454a34c6e87ced12c0d28"),
]


def summarize(index):
    size = index["metadata"]["total_size"]
    if size <= 0 or int(size) != size:
        raise ValueError("Expected a positive whole number of bytes")
    names = index["weight_map"]
    return {
        "bytes": int(size),
        "GiB": round(size / 2**30, 2),
        "shards": len(set(names.values())),
        "entries": len(names),
        "inverse_scales": sum(key.endswith(".weight_scale_inv") for key in names),
    }


if __name__ == "__main__":
    for name, revision, digest in INDEXES:
        url = f"https://huggingface.co/Qwen/{name}/raw/{revision}/model.safetensors.index.json"
        with urlopen(url, timeout=30) as response:
            data = response.read()
        if hashlib.sha256(data).hexdigest() != digest:
            raise ValueError(f"Unexpected index contents for {name}")
        print(name, summarize(json.loads(data)))
