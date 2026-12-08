"""Generate web snapshots from the pinned TalentForge source (see docs/build-preview.md)."""
import argparse
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GAME = "forever"
BUILDS = ("1.60.1.70338", "1.60.1.70374", "1.60.1.71309")


def binding(game, build, token, digest):
    return game, build, token, digest


def translations(source, document, file):
    from talent_data.models.localization import TalentLocalizationDocument, expected_content_hash

    path = source / "data/localization" / GAME / document.client_build / "ruRU" / file
    overlay = TalentLocalizationDocument.model_validate_json(path.read_bytes(), strict=True)
    identity = binding(overlay.game, overlay.client_build, overlay.class_token,
                       overlay.talent_data_content_hash)
    expected = binding(GAME, document.client_build, document.class_.token, document.content_hash)
    if identity != expected or overlay.locale != "ruRU" or (
        expected_content_hash(overlay) != overlay.content_hash
    ):
        raise ValueError(f"{path}: localization identity or hash mismatch")
    entries = {entry.entry_id: entry for entry in overlay.entries}
    if len(entries) != len(overlay.entries):
        raise ValueError(f"{path}: duplicate localization entry")
    return entries


def project_tree(document, tree, localized):
    from talent_data.allocation.engine import TalentAllocationEngine

    # Reuse the reference engine's structural and static fail-closed checks.
    engine = TalentAllocationEngine(document, tree_id=tree.id)
    unsupported = engine.unsupported_nodes()
    nodes = []
    for node in tree.nodes:
        entries = []
        for entry in node.entries:
            ru = localized[entry.id]
            if (ru.node_id, ru.definition_id, ru.spell_id, ru.max_rank) != (
                node.id, entry.definition_id, entry.spell_id, entry.max_rank
            ):
                raise ValueError(f"Localization identity mismatch for entry {entry.id}")
            entries.append({
                "id": entry.id, "maxRank": entry.max_rank, "en": entry.name,
                "ru": ru.name.text if ru.name.status == "translated" else None,
            })
        nodes.append({
            "id": node.id, "maxRank": node.max_rank,
            "unsupported": node.id in unsupported,
            "entries": entries,
            "required": [p.node_id for p in node.prerequisites if p.kind == "required"],
            "sufficient": [p.node_id for p in node.prerequisites if p.kind == "sufficient"],
            "gates": [
                {"points": gate.required_points, "nodes": gate.counted_node_ids}
                for gate in node.unlock_requirements
            ],
        })
    return {"id": tree.id, "budget": engine.point_budget, "nodes": nodes}


def add_snapshot(snapshot, index, files):
    key = f"{snapshot['game']}/{snapshot['clientBuild']}/{snapshot['classToken']}"
    if key in index:
        raise ValueError(f"Duplicate manifest entry {key}")
    raw = (json.dumps(snapshot, ensure_ascii=False, separators=(",", ":")) + "\n").encode()
    digest = hashlib.sha256(raw).hexdigest()
    path = f"build-data/{key}.{digest}.json"
    files[ROOT / "public" / path] = raw
    index[key] = {
        "url": f"/{path}",
        "contentHash": snapshot["contentHash"],
        "treeIds": sorted(tree["id"] for tree in snapshot["trees"]),
        "sha256": digest,
    }


def generate(source):
    from talent_data.models.manifest import DatasetManifest
    from talent_data.models.talents import TalentDataDocument, content_hash

    index = {}
    files = {}
    for build in BUILDS:
        directory = source / "data/normalized" / GAME / build
        manifest = DatasetManifest.model_validate_json(
            (directory / "manifest.json").read_bytes(), strict=True, extra="forbid"
        )
        if (manifest.game, manifest.client_build) != (GAME, build) or not manifest.classes:
            raise ValueError(f"{build}: unexpected dataset manifest")
        for record in manifest.classes:
            if record.validation.errors or record.file != record.token.lower() + ".json":
                raise ValueError(f"{build}: invalid published class {record.token}")
            document = TalentDataDocument.model_validate_json(
                (directory / record.file).read_bytes(), strict=True
            )
            expected = binding(GAME, build, record.token, record.content_hash)
            if binding(document.game, document.client_build, document.class_.token,
                       document.content_hash) != expected or (
                content_hash(document.semantic_payload()) != record.content_hash
                or sorted(t.id for t in document.trees) != sorted(record.tree_ids)
            ):
                raise ValueError(f"{build}/{record.token}: talent data identity or hash mismatch")
            localized = translations(source, document, record.file)
            snapshot = {
                "schemaVersion": 1,
                "game": GAME, "clientBuild": build, "classToken": record.token,
                "className": document.class_.name,
                "contentHash": record.content_hash,
                "trees": [project_tree(document, tree, localized) for tree in document.trees],
            }
            add_snapshot(snapshot, index, files)
    files[ROOT / "src/build-preview/snapshots.json"] = (
        json.dumps(index, indent=2, sort_keys=True) + "\n"
    ).encode()
    return files


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Pinned TalentForge checkout or git archive")
    args = parser.parse_args()
    for path, data in generate(args.source).items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
