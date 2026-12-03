"""Exact ranking fixture for section 14.2. Run with Python 3."""
from collections import namedtuple

Document = namedtuple("Document", "name team distance")
# Distances from one query, with no ties.
documents = [
    Document("A", "blue", 1), Document("B", "blue", 2),
    Document("C", "green", 3), Document("D", "blue", 4),
    Document("E", "green", 5), Document("F", "red", 6),
]


def compare(team, depth, k=2):
    ranked = sorted(documents, key=lambda doc: doc.distance)
    reference = [doc.name for doc in ranked if doc.team == team][:k]
    returned = [doc.name for doc in ranked[:depth] if doc.team == team][:k]
    hits = len(set(reference).intersection(returned))
    recall = hits / len(reference) if reference else None
    return reference, returned, recall


if __name__ == "__main__":
    for team in ("green", "red", "orange"):
        for depth in (2, 3, 5, 6):
            reference, returned, recall = compare(team, depth)
            print(team, depth, reference, returned, recall)
