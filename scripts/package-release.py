"""Deterministic qualification archives from Git objects, with extraction checks."""
import argparse
import hashlib
import json
import pathlib
import re
import subprocess
import zipfile

def git(*args):
    return subprocess.check_output(["git", *args])

def digest(data):
    return hashlib.sha256(data).hexdigest()

def package(commit, out):
    commit = git("rev-parse", "--verify", commit + "^{commit}").decode().strip()
    names = sorted(git("ls-tree", "-r", "--name-only", "-z", commit).decode().strip("\0").split("\0"))
    source = {name: git("show", f"{commit}:{name}") for name in names}
    worker = source["sw.js"].decode()
    version = re.search(r"VERSION='([^']+)'", worker).group(1)
    if not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+(?:-[a-zA-Z0-9.]+)?", version):
        raise ValueError("Invalid release version")
    manifest = json.loads(re.search(r"const DIGESTS=(\{[\s\S]*?\});", worker).group(1))
    files = re.findall(r"'([^']+)'", re.search(r"const FILES=\[(.*?)\];", worker).group(1))
    if set(files) != set(manifest) or any(digest(source[name]) != manifest[name] for name in files):
        raise ValueError("Offline shell integrity mismatch")
    if f'content="{version}"'.encode() not in source["index.html"]:
        raise ValueError("HTML version mismatch")
    web = {name: source[name] for name in sorted(set(files + ["sw.js", "README.md", "LICENSE", "SECURITY.md", ".nojekyll"]))}
    out.mkdir(parents=True, exist_ok=True)
    checksums = []
    for kind, entries in (("source", source), ("web", web)):
        archive = out / f"CurioVerse-{version}-{kind}.zip"
        with zipfile.ZipFile(archive, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as z:
            for name, data in sorted(entries.items()):
                info = zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0))
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                info.compress_type = zipfile.ZIP_DEFLATED
                z.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
        with zipfile.ZipFile(archive) as z:
            if z.testzip() is not None or sorted(z.namelist()) != sorted(entries):
                raise ValueError("Archive contents mismatch")
            for name, data in entries.items():
                if z.read(name) != data:
                    raise ValueError(f"Archive byte mismatch: {name}")
        checksums.append(f"{digest(archive.read_bytes())}  {archive.name}")
    (out / "SHA256SUMS").write_text("\n".join(checksums) + "\n", encoding="utf-8")
    (out / "release-evidence.json").write_text(json.dumps({"commit":commit,"version":version,"source_files":len(source),"web_files":len(web),"shell_assets":len(files),"status":"qualification artifact; not a stable approval"},indent=2)+"\n",encoding="utf-8")
    print("\n".join(checksums))

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--commit", default="HEAD")
    p.add_argument("--out", type=pathlib.Path, default=pathlib.Path("dist"))
    a = p.parse_args()
    package(a.commit, a.out)
