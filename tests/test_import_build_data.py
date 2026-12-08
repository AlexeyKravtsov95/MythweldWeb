import hashlib
import runpy
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
add_snapshot = runpy.run_path(str(ROOT / "scripts/import-build-data.py"))["add_snapshot"]


class SnapshotTest(unittest.TestCase):
    def test_translation_changes_url_and_digest_for_the_same_build(self):
        key = "forever/1.60.1.70374/WARRIOR"
        records = []
        for translation in ("Отражение", "Отражение ударов"):
            index, files = {}, {}
            add_snapshot({
                "game": "forever",
                "clientBuild": "1.60.1.70374",
                "classToken": "WARRIOR",
                "contentHash": "talent-data-hash",
                "trees": [{"id": 1, "nodes": [{"entries": [{"ru": translation}]}]}],
            }, index, files)

            self.assertEqual(list(index), [key])
            (path, raw), = files.items()
            digest = hashlib.sha256(raw).hexdigest()
            url = f"/build-data/{key}.{digest}.json"
            self.assertEqual(path, ROOT / "public" / url.lstrip("/"))
            self.assertEqual(index[key], {
                "contentHash": "talent-data-hash",
                "treeIds": [1],
                "sha256": digest,
                "url": url,
            })
            records.append(index[key])

        self.assertNotEqual(records[0]["url"], records[1]["url"])
        self.assertNotEqual(records[0]["sha256"], records[1]["sha256"])
