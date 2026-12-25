"""Generate a private GEDCOM and a fresh research workspace, outside this repo."""
import argparse
import csv
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TOOLS = ROOT / "tools"


def gedcom(people):
    # Stable within this snapshot. Never infer marriage or attach proof to a link.
    ids = {p["id"]: f"@I{i}@" for i, p in enumerate(people, 1)}
    if len(ids) != len(people):
        raise ValueError("Duplicate profile ID")
    families = {}
    memberships = {key: [] for key in ids}
    for p in people:
        pair = p.get("father"), p.get("mother")
        if not any(pair):
            continue
        if pair not in families:
            fid = f"@F{len(families)+1}@"
            families[pair] = fid, []
            for key in filter(None, pair):
                memberships[key].append("1 FAMS " + fid)
        fid, children = families[pair]
        children.append(p["id"])
        memberships[p["id"]].append("1 FAMC " + fid)
    lines = ["0 HEAD", "1 SOUR FamilyTree", "1 GEDC", "2 VERS 5.5.1",
             "2 FORM LINEAGE-LINKED", "1 CHAR UTF-8"]
    for p in people:
        key = p["id"]
        # Withhold personal details unless an explicit death year is recorded.
        known = re.fullmatch(r"\d{4}(?:-\d\d-\d\d)?", p.get("death") or "")
        name = " ".join(p["name"].split()).replace("/", "-") if known else "Private " + ids[key][1:-1]
        lines.extend(["0 " + ids[key] + " INDI", "1 NAME " + name])
        if known:
            for tag, field in [("BIRT", "birth"), ("DEAT", "death")]:
                date = p.get(field) or ""
                if re.fullmatch(r"\d{4}(?:-\d\d-\d\d)?", date):
                    lines.extend(["1 " + tag, "2 DATE " + date[:4]])
        lines.extend(memberships[key])
    for pair, (fid, children) in families.items():
        lines.append("0 " + fid + " FAM")
        for role, key in zip(("HUSB", "WIFE"), pair):
            if key:
                lines.append("1 " + role + " " + ids[key])
        lines.extend("1 CHIL " + ids[key] for key in children)
    return "\n".join(lines + ["0 TRLR", ""])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="New private folder outside the repo")
    parser.add_argument("--data", type=Path, help="Local main/data.js instead of origin/main")
    args = parser.parse_args()
    out = args.output.resolve()
    if out == ROOT or ROOT in out.parents or out.exists():
        parser.error("Choose a new directory outside the repository")
    starter = TOOLS / "family-history-starter"
    kit = TOOLS / "autoresearch-genealogy/scripts/family_tree.py"
    if not kit.is_file() or not (starter / "Tools/build.py").is_file():
        parser.error("Run git submodule update --init first")
    raw = args.data.read_text(encoding="utf-8") if args.data else subprocess.check_output(
        ["git", "show", "origin/main:data.js"], cwd=ROOT, encoding="utf-8")
    people = json.JSONDecoder().raw_decode(raw.split("window.FAMILY_DATA = ", 1)[1])[0]["people"]
    people.sort(key=lambda p: p["id"] != "matthijs-dijkgraaf")
    if people[0]["id"] != "matthijs-dijkgraaf":
        parser.error("Missing root profile")
    data = gedcom(people)
    out.mkdir(mode=0o700, parents=True)
    tree = out / "family.ged"
    tree.write_text(data, encoding="utf-8")
    work = out / "starter"
    shutil.copytree(starter, work, ignore=shutil.ignore_patterns(".git", "__pycache__", "*.tgz"))
    with (ROOT / "research/ancestor-gaps.csv").open(encoding="utf-8") as f, (
            work / "Tables/Questions.csv").open("a", encoding="utf-8", newline="") as dest:
        writer = csv.writer(dest)
        for i, row in enumerate(csv.DictReader(f), 1):
            writer.writerow([f"Q{i:03}", "", f"Which record identifies the {row['missing_link']} of {row['published_name']}?",
                             "open", "Check the latest profile and prior research, then inspect the birth or marriage record.",
                             "", "Snapshot profile ID " + row["profile_id"]])
    subprocess.run([sys.executable, "Tools/build.py"], cwd=work, check=True)
    for action, output in [("check", "check.txt"), ("questions", "questions.md"), ("page", "family.html")]:
        subprocess.run([sys.executable, kit, action, tree, "--root", "I1", "--out", out / output], check=True)
    print(f"{len(people)} profiles. Keep all output private. Link grades reflect missing citations in this export.")


if __name__ == "__main__":
    main()
