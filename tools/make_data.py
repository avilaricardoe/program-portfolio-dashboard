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
    start_month = random.randint(7, 11)
    start = f"2026-{start_month:02d}-{random.randint(1, 28):02d}"
    duration = random.randint(45, 160)
    end_month = start_month + max(2, duration // 30)
    end_year = 2026 + (1 if end_month > 12 else 0)
    end_month = end_month if end_month <= 12 else end_month - 12
    end = f"{end_year}-{end_month:02d}-{random.randint(1, 28):02d}"
    budget = random.randint(150, 900)
    elapsed_share = random.uniform(0.35, 0.85)
    overrun = 1.15 if status == "off_track" and random.random() < 0.7 else 1.0
    spent = round(budget * elapsed_share * overrun)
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
        "start": start,
        "end": end,
        "budgetK": budget,
        "spentK": spent,
        "actionsOpen": random.randint(2, 14),
        "actionsPending": random.randint(1, 8),
        "velocity": [random.randint(18, 46) for _ in range(6)],
        "sayDo": random.randint(
            70, 95) if status == "on_track" else random.randint(
            55, 78) if status == "at_risk" else random.randint(35, 58),
        "leadTimeDays": random.randint(9, 38),
        "escapedDefects": random.randint(
            0, 3) if status == "on_track" else random.randint(2, 9),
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

INITIATIVES = [
    ("Customer self-serve", "O1 KR2: 40 percent of support volume deflected"),
    ("Churn reduction", "O1 KR1: logo churn under 4 percent"),
    ("Platform reliability", "O2 KR1: 99.95 percent availability"),
    ("New market launch", "O3 KR1: first 100 customers in region two"),
    ("Unit cost down", "O2 KR3: cost per transaction down 20 percent"),
    ("Partner integrations", "O3 KR2: 12 certified partner integrations"),
    ("Compliance readiness", "O2 KR2: zero audit findings carried over"),
]

initiatives = []
pool = programs[:]
random.shuffle(pool)
for i, (name, okr) in enumerate(INITIATIVES):
    members = [pool[(i * 2) % len(pool)]["id"],
               pool[(i * 2 + 1) % len(pool)]["id"]]
    demand = random.randint(8, 18)
    funded = demand - random.choice([0, 0, 2, 3, 5])
    epics_total = random.randint(6, 16)
    epics_done = random.randint(1, epics_total - 1)
    kr = random.randint(15, 85)
    confidence = ("on_track" if kr >= 55 and funded == demand
                  else "off_track" if kr < 30 else "at_risk")
    initiatives.append({
        "id": f"n{i+1:02d}",
        "name": name,
        "okr": okr,
        "priority": i + 1,
        "demand": demand,
        "funded": funded,
        "programs": members,
        "krProgress": kr,
        "confidence": confidence,
        "epicsDone": epics_done,
        "epicsTotal": epics_total,
        "scopeChangePct": random.choice([0, 0, 4, 7, 12, 18]),
    })

TIGER_MISSIONS = [
    ("Falcon", "Unblock the data migration path end to end", 3),
    ("Mongoose", "Stabilize staging and the release pipeline", 2),
    ("Osprey", "Close the compliance evidence gap before audit", 6),
]
tiger_teams = []
for name, mission, target_idx in TIGER_MISSIONS:
    tiger_teams.append({
        "name": name,
        "size": random.randint(3, 5),
        "mission": mission,
        "deployedTo": initiatives[target_idx]["name"],
        "until": f"2026-12-{random.randint(15, 31):02d}",
    })

SUPPORT_TEAMS = ["Platform", "Security", "Data", "SRE", "Docs", "Support"]

# WSJF rubric: cost of delay (business value + time criticality +
# risk reduction or enablement, each 1 to 10) divided by job size
# (relative, Fibonacci). Scored in the quarterly portfolio review.
PIPELINE = [
    ("Billing v2 rollout", 9, 8, 6, 3, "ready"),
    ("Enterprise SSO", 8, 7, 7, 3, "ready"),
    ("Warehouse migration", 7, 5, 9, 8, "awaiting_funding"),
    ("Region two launch", 9, 6, 4, 5, "ready"),
    ("Mobile app beta", 6, 4, 3, 5, "awaiting_dependency"),
    ("Vendor consolidation", 5, 6, 5, 3, "ready"),
    ("Zero-trust rollout", 4, 5, 9, 8, "awaiting_funding"),
    ("Support assistant", 6, 3, 2, 5, "ready"),
]

NEED_LEVELS = ["build", "review", None, None]
scored = []
for name, bv, tc, rr, size, state in PIPELINE:
    scored.append((round((bv + tc + rr) / size, 1), name, bv, tc, rr,
                   size, state))
scored.sort(reverse=True)

pipeline = []
month_cursor = 0
for rank, (wsjf, name, bv, tc, rr, size, state) in enumerate(scored, 1):
    month_cursor += random.choice([0, 1, 1])
    start_month = 1 + month_cursor  # January 2027 onward
    needs = {}
    for team in SUPPORT_TEAMS:
        level = random.choice(NEED_LEVELS)
        if level:
            needs[team] = level
    if not needs:
        needs[random.choice(SUPPORT_TEAMS)] = "review"
    pipeline.append({
        "id": f"q{rank:02d}",
        "rank": rank,
        "name": name,
        "wsjf": wsjf,
        "bv": bv,
        "tc": tc,
        "rr": rr,
        "size": size,
        "state": state,
        "sponsor": initiatives[(rank - 1) % len(initiatives)]["name"],
        "plannedStart": f"2027-{start_month:02d}",
        "durationWks": random.randint(6, 18),
        "teamNeeds": needs,
    })

data = {"asOf": "2026-12-05", "programs": programs, "deps": deps,
        "risks": risks, "initiatives": initiatives,
        "tigerTeams": tiger_teams, "supportTeams": SUPPORT_TEAMS,
        "pipeline": pipeline}

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, "data.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("// Synthetic portfolio data. Regenerate: python3 tools/make_data.py\n")
    f.write("const DATA = ")
    json.dump(data, f, indent=2)
    f.write(";\n")
print(f"wrote {out}: {len(programs)} programs, {len(deps)} deps, "
      f"{len(risks)} risks, {len(initiatives)} initiatives, "
      f"{len(tiger_teams)} tiger teams, {len(pipeline)} queued")
