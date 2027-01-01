"""Bangun ulang ringkasan lokal dengan python prepare.py setelah CSV diperbarui."""
import csv
import json
from pathlib import Path
from collections import defaultdict
from bisect import bisect_left

folder = Path(__file__).resolve().parent / "data"
counts = defaultdict(lambda: [0, 0])
months = "Jan Feb Mar Apr May June Jul Aug Sep Oct Nov Dec".split()
with (folder / "online_shoppers_intention.csv").open(encoding="utf-8-sig", newline="") as f:
    for row in csv.DictReader(f):
        month = months.index(row["Month"])
        day = ["FALSE", "TRUE"].index(row["Weekend"])
        visitor = ["New_Visitor", "Returning_Visitor", "Other"].index(row["VisitorType"])
        pages = int(row["ProductRelated"])
        if pages < 0:
            raise ValueError("Jumlah halaman negatif")
        bucket = bisect_left([0, 7, 18, 38, 84], pages)
        total = counts[month, day, visitor, bucket]
        total[0] += 1
        total[1] += ["FALSE", "TRUE"].index(row["Revenue"])
data = [list(key) + val for key, val in sorted(counts.items())]
(folder / "summary.js").write_text(
    "// Bulan (Jan=0), akhir pekan, jenis pengunjung, kelompok halaman, sesi, sesi membeli.\n"
    + "const summary = " + json.dumps(data, separators=(",", ":")) + ";\n", encoding="utf8")
print(len(data), "kelompok,", sum(x[-2] for x in data), "sesi,", sum(x[-1] for x in data), "dengan pembelian")
