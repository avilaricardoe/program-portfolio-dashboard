#!/usr/bin/env python3
"""Generate the synthetic portfolio in data.js, deterministically.

Run from the repo root: python3 tools/make_data.py
Everything is fake: names, people, dates, and numbers. The fixed seed
means the demo looks the same on every machine.
"""

import json
import random
import os

random.seed(17)

NAMES = [
    "Atlas", "Beacon", "Cedar", "Dune", "Echo", "Flint", "Garnet",
    "Harbor", "Indigo", "Juniper", "Kite", "Lumen", "Mesa", "Nimbus",
    "Onyx", "Pike", "Quarry",
]
OWNERS = [
    "Dana R.", "Priya K.", "Marcus T.", "Elena V.", "Noor A.",
    "Felix O.", "Grace L.", "Hugo B.", "Iris C.", "Theo N.",
]
PHASES = ["Discovery", "Build", "Pilot", "Scale", "Closeout"]
MILESTONES = [
    "Vendor contract signed", "Beta cohort live", "Security review done",
    "Data migration dry run", "GA launch", "Pilot retro", "Cutover rehearsal",
    "Integration tests green", "Exec readout", "Pricing sign-off",
]
RISK_TITLES = [
    "Key vendor slipping on API dates", "Single engineer owns the migration",
    "Compliance review not yet scheduled", "Load tests behind schedule",
    "Third-party contract renewal unsigned", "Staging environment unstable",
    "Scope growing past the baseline", "Partner team reorg mid-flight",
    "Data quality worse than assumed", "Budget burn ahead of plan",
    "Launch window collides with freeze", "Hiring for the team is late",
]
DEP_WHAT = [
    "Auth service upgrade", "Shared data pipeline", "Design system tokens",
    "Billing API v2", "Notification service", "Reporting warehouse tables",
    "Mobile release train slot", "Infra capacity approval",
]


def week_series(status):
    """Eight weeks of health, trending toward the current status."""
    target = {"on_track": 85, "at_risk": 60, "off_track": 35}[status]
    value = random.randint(70, 90)
    series = []
    for _ in range(8):
        value += (target - value) * 0.35 + random.randint(-6, 6)
        series.append(max(10, min(98, round(value))))
    return series


programs = []
statuses = (
    ["on_track"] * 10 + ["at_risk"] * 5 + ["off_track"] * 2
)
random.shuffle(statuses)
for i, name in enumerate(NAMES):
    status = statuses[i]
    capacity = random.randint(3, 7)
    allocated = capacity + random.choice([-1, 0, 0, 0, 1, 2])
    programs.append({
        "id": f"p{i+1:02d}",
        "name": name,
        "owner": random.choice(OWNERS),
        "phase": random.choice(PHASES),
        "status": status,
        "health": week_series(status),
        "capacity": capacity,
        "allocated": max(2, allocated),
        "milestone": random.choice(MILESTONES),
        "milestoneDue": f"2026-12-{random.randint(8, 31):02d}",
    })

deps = []
for i in range(14):
    a, b = random.sample(programs, 2)
    status = random.choices(
        ["ok", "at_risk", "blocked"], weights=[7, 4, 3]
    )[0]
    deps.append({
        "id": f"d{i+1:02d}",
        "from": a["id"],
        "to": b["id"],
        "what": random.choice(DEP_WHAT),
        "status": status,
        "needBy": f"2026-12-{random.randint(10, 31):02d}",
    })

risks = []
for i, title in enumerate(RISK_TITLES):
    risks.append({
        "id": f"r{i+1:02d}",
        "program": random.choice(programs)["id"],
        "title": title,
        "severity": random.randint(2, 5),
        "likelihood": random.randint(1, 5),
        "owner": random.choice(OWNERS),
        "status": random.choice(["open", "open", "open", "mitigating"]),
    })

data = {"asOf": "2026-12-05", "programs": programs, "deps": deps,
        "risks": risks}

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, "data.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("// Synthetic portfolio data. Regenerate: python3 tools/make_data.py\n")
    f.write("const DATA = ")
    json.dump(data, f, indent=2)
    f.write(";\n")
print(f"wrote {out}: {len(programs)} programs, {len(deps)} deps, "
      f"{len(risks)} risks")
