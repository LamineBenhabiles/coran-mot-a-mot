"""Généralisation réversible aux 111 lecteurs restants, sans toucher aux 3 pilotes."""
import argparse
import json
from pathlib import Path

from mutualiser_navigation_pilote import LINK, PILOTES, substitutions

ROOT = Path(__file__).resolve().parents[1]
PREFIXES = {19: "maryam", 50: "qaf"}
FIN_NAS = 'if(self.lecture&&lecture.lus()>=lecture.total){lecture.khatm()}else{location.href="../"}'


def catalogue():
    pages = sorted((ROOT / "sourates").glob("[0-9][0-9][0-9]-*.html"))
    assert [int(p.name[:3]) for p in pages] == list(range(1, 115))
    for page in pages:
        n = int(page.name[:3])
        source = (ROOT / "donnees" / (page.stem + ".js")).read_text(encoding="utf-8")
        assert source.startswith("const D=")
        data, _ = json.JSONDecoder().raw_decode(source[len("const D="):])
        assert [v["n"] for v in data] == list(range(1, len(data) + 1)), page
        yield page, n, len(data)


def paires(n, count):
    result = substitutions(n, count)
    if n in PREFIXES:
        result = [
            (a.replace(f'"s{n}-', f'"{PREFIXES[n]}-'),
             b.replace(f'"s{n}"', f'"{PREFIXES[n]}"'))
            if a.startswith("function save()") else (a, b)
            for a, b in result
        ]
    if n == 114:
        result = [
            (a, b.replace('terminer:()=>{location.href="../"}',
                          'terminer:()=>{' + FIN_NAS + '}'))
            if a.startswith("function go(") else
            (a.replace('if($("next").classList.contains("fin"))location.href="../";',
                       'if($("next").classList.contains("fin")){' + FIN_NAS + '}'), b)
            if a.startswith('$("prev").onclick') else (a,b)
            for a,b in result
        ]
    return result


def modifier(source, n, count, inverse=False):
    substitutions = paires(n, count)
    if inverse:
        substitutions = [(b, a) for a, b in reversed(substitutions)]
    for avant, apres in substitutions:
        assert source.count(avant) == 1, (n, avant[:180])
        source = source.replace(avant, apres, 1)
    return source


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--inverse", action="store_true", help="Rétablir les 111 pages précédentes ; ne change pas les pilotes")
    args = parser.parse_args()
    changements = []
    for page, n, count in catalogue():
        source = page.read_bytes().decode("utf-8")
        if page.stem in PILOTES:
            assert source.count(LINK) == 1, page
            continue
        apres = modifier(source, n, count, args.inverse)
        assert modifier(apres, n, count, not args.inverse) == source, page
        changements.append((page, apres))
    assert len(changements) == 111
    for page, apres in changements:
        page.write_bytes(apres.encode("utf-8"))
    print("111 lecteurs : transformation inverse vérifiée à l’octet ; 3 pilotes inchangés.")


if __name__ == "__main__":
    main()
