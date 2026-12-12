"""Build the official-paper question bank from the CSIR-HRDG PDFs.

Input  (git-ignored): library/pyq-official/<yyyy-mm>-paper.pdf and -key.pdf (booklet A)
Output (git-ignored): library/mock/official/<id>.webp and library/mock/official.js
Needs: Windows (its built-in OCR), pypdfium2, opencv-python, numpy, Pillow.
Run build_mock_bank.py first, then:  python tools/pyq/run.py
"""
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
WORK = ROOT / "library" / "mock" / "official" / "_work"


def py(name):
    subprocess.run([sys.executable, str(HERE / name)], cwd=WORK, check=True)


def ocr(folder):
    subprocess.run(["powershell.exe", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", str(HERE / "ocr.ps1"),
                    "-root", str(WORK / folder)], check=True)


WORK.mkdir(parents=True, exist_ok=True)
py("render.py")     # straightened page images      (skips pages already done)
ocr("ocr")          # words on every page           (skips pages already done)
py("cand.py")       # where question numbers can be
for old in (WORK / "num").glob("*.json"):
    old.unlink()
ocr("num")          # the number at each of those places
py("align.py")      # which block is which question
py("build.py")      # crops, keys, unit sorting
