// Synthetic portfolio data. Regenerate: python3 tools/make_data.py
const DATA = {
  "asOf": "2026-12-05",
  "programs": [
    {
      "id": "p01",
      "name": "Atlas",
      "owner": "Iris C.",
      "phase": "Closeout",
      "status": "on_track",
      "health": [
        78,
        83,
        78,
        86,
        89,
        83,
        82,
        83
      ],
      "capacity": 6,
      "allocated": 6,
      "milestone": "Beta cohort live",
      "milestoneDue": "2026-12-24",
      "start": "2026-11-02",
      "end": "2027-01-27",
      "budgetK": 351,
      "spentK": 149,
      "actionsOpen": 9,
      "actionsPending": 3,
      "velocity": [
        39,
        43,
        31,
        44,
        34,
        28
      ],
      "sayDo": 70,
      "leadTimeDays": 22,
      "escapedDefects": 2
    },
    {
      "id": "p02",
      "name": "Beacon",
      "owner": "Grace L.",
      "phase": "Build",
      "status": "at_risk",
      "health": [
        70,
        64,
        59,
        62,
        60,
        54,
        54,
        51
      ],
      "capacity": 7,
      "allocated": 6,
      "milestone": "GA launch",
      "milestoneDue": "2026-12-14",
      "start": "2026-09-02",
      "end": "2026-12-12",
      "budgetK": 743,
      "spentK": 548,
      "actionsOpen": 13,
      "actionsPending": 3,
      "velocity": [
        26,
        39,
        27,
        29,
        28,
        23
      ],
      "sayDo": 65,
      "leadTimeDays": 12,
      "escapedDefects": 6
    },
    {
      "id": "p03",
      "name": "Cedar",
      "owner": "Hugo B.",
      "phase": "Discovery",
      "status": "at_risk",
      "health": [
        68,
        63,
        57,
        63,
        67,
        66,
        58,
        61
      ],
      "capacity": 5,
      "allocated": 4,
      "milestone": "Pricing sign-off",
      "milestoneDue": "2026-12-24",
      "start": "2026-07-25",
      "end": "2026-09-01",
      "budgetK": 628,
      "spentK": 454,
      "actionsOpen": 12,
      "actionsPending": 3,
      "velocity": [
        30,
        33,
        41,
        36,
        44,
        30
      ],
      "sayDo": 60,
      "leadTimeDays": 15,
      "escapedDefects": 6
    },
    {
      "id": "p04",
      "name": "Dune",
      "owner": "Felix O.",
      "phase": "Pilot",
      "status": "on_track",
      "health": [
        72,
        76,
        74,
        83,
        90,
        86,
        84,
        88
      ],
      "capacity": 4,
      "allocated": 6,
      "milestone": "Cutover rehearsal",
      "milestoneDue": "2026-12-23",
      "start": "2026-07-07",
      "end": "2026-09-27",
      "budgetK": 699,
      "spentK": 351,
      "actionsOpen": 3,
      "actionsPending": 2,
      "velocity": [
        35,
        38,
        25,
        25,
        35,
        26
      ],
      "sayDo": 88,
      "leadTimeDays": 14,
      "escapedDefects": 2
    },
    {
      "id": "p05",
      "name": "Echo",
      "owner": "Grace L.",
      "phase": "Closeout",
      "status": "on_track",
      "health": [
        89,
        83,
        85,
        91,
        86,
        82,
        84,
        84
      ],
      "capacity": 3,
      "allocated": 5,
      "milestone": "Data migration dry run",
      "milestoneDue": "2026-12-19",
      "start": "2026-10-19",
      "end": "2027-01-27",
      "budgetK": 648,
      "spentK": 299,
      "actionsOpen": 11,
      "actionsPending": 1,
      "velocity": [
        41,
        36,
        36,
        34,
        31,
        19
      ],
      "sayDo": 80,
      "leadTimeDays": 27,
      "escapedDefects": 1
    },
    {
      "id": "p06",
      "name": "Flint",
      "owner": "Felix O.",
      "phase": "Scale",
      "status": "on_track",
      "health": [
        82,
        85,
        80,
        84,
        78,
        78,
        83,
        89
      ],
      "capacity": 7,
      "allocated": 7,
      "milestone": "Exec readout",
      "milestoneDue": "2026-12-13",
      "start": "2026-11-11",
      "end": "2027-02-06",
      "budgetK": 366,
      "spentK": 184,
      "actionsOpen": 9,
      "actionsPending": 8,
      "velocity": [
        32,
        45,
        34,
        22,
        35,
        35
      ],
      "sayDo": 85,
      "leadTimeDays": 23,
      "escapedDefects": 0
    },
    {
      "id": "p07",
      "name": "Garnet",
      "owner": "Elena V.",
      "phase": "Discovery",
      "status": "on_track",
      "health": [
        75,
        81,
        86,
        91,
        83,
        78,
        75,
        80
      ],
      "capacity": 5,
      "allocated": 5,
      "milestone": "GA launch",
      "milestoneDue": "2026-12-27",
      "start": "2026-08-01",
      "end": "2027-01-15",
      "budgetK": 495,
      "spentK": 359,
      "actionsOpen": 5,
      "actionsPending": 2,
      "velocity": [
        42,
        44,
        44,
        18,
        32,
        35
      ],
      "sayDo": 94,
      "leadTimeDays": 38,
      "escapedDefects": 1
    },
    {
      "id": "p08",
      "name": "Harbor",
      "owner": "Iris C.",
      "phase": "Pilot",
      "status": "on_track",
      "health": [
        79,
        80,
        84,
        87,
        87,
        86,
        80,
        84
      ],
      "capacity": 3,
      "allocated": 3,
      "milestone": "Pilot retro",
      "milestoneDue": "2026-12-10",
      "start": "2026-07-14",
      "end": "2026-09-24",
      "budgetK": 702,
      "spentK": 267,
      "actionsOpen": 14,
      "actionsPending": 1,
      "velocity": [
        38,
        41,
        45,
        27,
        28,
        28
      ],
      "sayDo": 73,
      "leadTimeDays": 19,
      "escapedDefects": 1
    },
    {
      "id": "p09",
      "name": "Indigo",
      "owner": "Priya K.",
      "phase": "Scale",
      "status": "at_risk",
      "health": [
        76,
        68,
        66,
        63,
        58,
        56,
        59,
        65
      ],
      "capacity": 7,
      "allocated": 7,
      "milestone": "Pricing sign-off",
      "milestoneDue": "2026-12-12",
      "start": "2026-10-27",
      "end": "2026-12-15",
      "budgetK": 277,
      "spentK": 132,
      "actionsOpen": 14,
      "actionsPending": 5,
      "velocity": [
        20,
        31,
        32,
        34,
        46,
        30
      ],
      "sayDo": 71,
      "leadTimeDays": 28,
      "escapedDefects": 4
    },
    {
      "id": "p10",
      "name": "Juniper",
      "owner": "Noor A.",
      "phase": "Scale",
      "status": "on_track",
      "health": [
        80,
        78,
        77,
        85,
        81,
        88,
        84,
        84
      ],
      "capacity": 7,
      "allocated": 7,
      "milestone": "Exec readout",
      "milestoneDue": "2026-12-18",
      "start": "2026-08-19",
      "end": "2026-11-11",
      "budgetK": 655,
      "spentK": 492,
      "actionsOpen": 10,
      "actionsPending": 8,
      "velocity": [
        42,
        34,
        43,
        22,
        27,
        25
      ],
      "sayDo": 85,
      "leadTimeDays": 17,
      "escapedDefects": 1
    },
    {
      "id": "p11",
      "name": "Kite",
      "owner": "Iris C.",
      "phase": "Scale",
      "status": "on_track",
      "health": [
        76,
        74,
        76,
        74,
        76,
        78,
        87,
        87
      ],
      "capacity": 5,
      "allocated": 4,
      "milestone": "Pilot retro",
      "milestoneDue": "2026-12-12",
      "start": "2026-07-11",
      "end": "2026-10-03",
      "budgetK": 590,
      "spentK": 232,
      "actionsOpen": 4,
      "actionsPending": 5,
      "velocity": [
        27,
        30,
        45,
        28,
        36,
        34
      ],
      "sayDo": 90,
      "leadTimeDays": 13,
      "escapedDefects": 3
    },
    {
      "id": "p12",
      "name": "Lumen",
      "owner": "Grace L.",
      "phase": "Scale",
      "status": "off_track",
      "health": [
        58,
        48,
        43,
        44,
        38,
        36,
        30,
        26
      ],
      "capacity": 3,
      "allocated": 5,
      "milestone": "Pricing sign-off",
      "milestoneDue": "2026-12-26",
      "start": "2026-09-08",
      "end": "2026-11-07",
      "budgetK": 707,
      "spentK": 554,
      "actionsOpen": 2,
      "actionsPending": 6,
      "velocity": [
        39,
        38,
        33,
        30,
        31,
        37
      ],
      "sayDo": 43,
      "leadTimeDays": 31,
      "escapedDefects": 6
    },
    {
      "id": "p13",
      "name": "Mesa",
      "owner": "Elena V.",
      "phase": "Build",
      "status": "on_track",
      "health": [
        88,
        82,
        84,
        88,
        84,
        83,
        89,
        90
      ],
      "capacity": 6,
      "allocated": 6,
      "milestone": "Security review done",
      "milestoneDue": "2026-12-26",
      "start": "2026-10-07",
      "end": "2026-12-07",
      "budgetK": 521,
      "spentK": 374,
      "actionsOpen": 9,
      "actionsPending": 8,
      "velocity": [
        44,
        38,
        20,
        22,
        25,
        46
      ],
      "sayDo": 83,
      "leadTimeDays": 33,
      "escapedDefects": 3
    },
    {
      "id": "p14",
      "name": "Nimbus",
      "owner": "Felix O.",
      "phase": "Scale",
      "status": "on_track",
      "health": [
        75,
        80,
        75,
        80,
        77,
        80,
        85,
        86
      ],
      "capacity": 4,
      "allocated": 6,
      "milestone": "Beta cohort live",
      "milestoneDue": "2026-12-13",
      "start": "2026-10-13",
      "end": "2027-01-11",
      "budgetK": 859,
      "spentK": 642,
      "actionsOpen": 9,
      "actionsPending": 1,
      "velocity": [
        26,
        33,
        22,
        24,
        23,
        26
      ],
      "sayDo": 74,
      "leadTimeDays": 10,
      "escapedDefects": 0
    },
    {
      "id": "p15",
      "name": "Onyx",
      "owner": "Iris C.",
      "phase": "Pilot",
      "status": "at_risk",
      "health": [
        80,
        75,
        68,
        71,
        70,
        61,
        66,
        68
      ],
      "capacity": 5,
      "allocated": 5,
      "milestone": "Vendor contract signed",
      "milestoneDue": "2026-12-30",
      "start": "2026-07-03",
      "end": "2026-12-10",
      "budgetK": 777,
      "spentK": 523,
      "actionsOpen": 10,
      "actionsPending": 5,
      "velocity": [
        35,
        37,
        20,
        40,
        19,
        26
      ],
      "sayDo": 64,
      "leadTimeDays": 28,
      "escapedDefects": 7
    },
    {
      "id": "p16",
      "name": "Pike",
      "owner": "Felix O.",
      "phase": "Scale",
      "status": "at_risk",
      "health": [
        71,
        61,
        64,
        68,
        71,
        62,
        61,
        62
      ],
      "capacity": 6,
      "allocated": 6,
      "milestone": "Security review done",
      "milestoneDue": "2026-12-20",
      "start": "2026-11-04",
      "end": "2027-01-12",
      "budgetK": 531,
      "spentK": 313,
      "actionsOpen": 3,
      "actionsPending": 2,
      "velocity": [
        19,
        40,
        30,
        21,
        39,
        41
      ],
      "sayDo": 69,
      "leadTimeDays": 13,
      "escapedDefects": 5
    },
    {
      "id": "p17",
      "name": "Quarry",
      "owner": "Priya K.",
      "phase": "Build",
      "status": "off_track",
      "health": [
        64,
        52,
        52,
        50,
        43,
        38,
        40,
        37
      ],
      "capacity": 7,
      "allocated": 7,
      "milestone": "Exec readout",
      "milestoneDue": "2026-12-08",
      "start": "2026-07-22",
      "end": "2026-12-27",
      "budgetK": 424,
      "spentK": 175,
      "actionsOpen": 8,
      "actionsPending": 2,
      "velocity": [
        30,
        18,
        38,
        32,
        21,
        46
      ],
      "sayDo": 45,
      "leadTimeDays": 26,
      "escapedDefects": 7
    }
  ],
  "deps": [
    {
      "id": "d01",
      "from": "p15",
      "to": "p02",
      "what": "Shared data pipeline",
      "status": "blocked",
      "needBy": "2026-12-27"
    },
    {
      "id": "d02",
      "from": "p15",
      "to": "p10",
      "what": "Shared data pipeline",
      "status": "at_risk",
      "needBy": "2026-12-28"
    },
    {
      "id": "d03",
      "from": "p05",
      "to": "p03",
      "what": "Auth service upgrade",
      "status": "at_risk",
      "needBy": "2026-12-14"
    },
    {
      "id": "d04",
      "from": "p07",
      "to": "p10",
      "what": "Shared data pipeline",
      "status": "at_risk",
      "needBy": "2026-12-13"
    },
    {
      "id": "d05",
      "from": "p13",
      "to": "p02",
      "what": "Mobile release train slot",
      "status": "ok",
      "needBy": "2026-12-23"
    },
    {
      "id": "d06",
      "from": "p09",
      "to": "p08",
      "what": "Mobile release train slot",
      "status": "at_risk",
      "needBy": "2026-12-29"
    },
    {
      "id": "d07",
      "from": "p05",
      "to": "p08",
      "what": "Billing API v2",
      "status": "blocked",
      "needBy": "2026-12-31"
    },
    {
      "id": "d08",
      "from": "p11",
      "to": "p16",
      "what": "Billing API v2",
      "status": "ok",
      "needBy": "2026-12-29"
    },
    {
      "id": "d09",
      "from": "p04",
      "to": "p07",
      "what": "Infra capacity approval",
      "status": "at_risk",
      "needBy": "2026-12-16"
    },
    {
      "id": "d10",
      "from": "p15",
      "to": "p14",
      "what": "Mobile release train slot",
      "status": "ok",
      "needBy": "2026-12-29"
    },
    {
      "id": "d11",
      "from": "p02",
      "to": "p07",
      "what": "Billing API v2",
      "status": "blocked",
      "needBy": "2026-12-10"
    },
    {
      "id": "d12",
      "from": "p09",
      "to": "p02",
      "what": "Reporting warehouse tables",
      "status": "blocked",
      "needBy": "2026-12-23"
    },
    {
      "id": "d13",
      "from": "p13",
      "to": "p02",
      "what": "Auth service upgrade",
      "status": "at_risk",
      "needBy": "2026-12-10"
    },
    {
      "id": "d14",
      "from": "p11",
      "to": "p17",
      "what": "Design system tokens",
      "status": "blocked",
      "needBy": "2026-12-21"
    }
  ],
  "risks": [
    {
      "id": "r01",
      "program": "p11",
      "title": "Key vendor slipping on API dates",
      "severity": 3,
      "likelihood": 3,
      "owner": "Theo N.",
      "status": "mitigating"
    },
    {
      "id": "r02",
      "program": "p15",
      "title": "Single engineer owns the migration",
      "severity": 2,
      "likelihood": 2,
      "owner": "Dana R.",
      "status": "open"
    },
    {
      "id": "r03",
      "program": "p15",
      "title": "Compliance review not yet scheduled",
      "severity": 3,
      "likelihood": 4,
      "owner": "Theo N.",
      "status": "open"
    },
    {
      "id": "r04",
      "program": "p01",
      "title": "Load tests behind schedule",
      "severity": 3,
      "likelihood": 4,
      "owner": "Grace L.",
      "status": "mitigating"
    },
    {
      "id": "r05",
      "program": "p04",
      "title": "Third-party contract renewal unsigned",
      "severity": 4,
      "likelihood": 2,
      "owner": "Elena V.",
      "status": "open"
    },
    {
      "id": "r06",
      "program": "p01",
      "title": "Staging environment unstable",
      "severity": 5,
      "likelihood": 3,
      "owner": "Marcus T.",
      "status": "mitigating"
    },
    {
      "id": "r07",
      "program": "p08",
      "title": "Scope growing past the baseline",
      "severity": 5,
      "likelihood": 3,
      "owner": "Noor A.",
      "status": "mitigating"
    },
    {
      "id": "r08",
      "program": "p16",
      "title": "Partner team reorg mid-flight",
      "severity": 2,
      "likelihood": 2,
      "owner": "Priya K.",
      "status": "open"
    },
    {
      "id": "r09",
      "program": "p16",
      "title": "Data quality worse than assumed",
      "severity": 3,
      "likelihood": 3,
      "owner": "Priya K.",
      "status": "open"
    },
    {
      "id": "r10",
      "program": "p17",
      "title": "Budget burn ahead of plan",
      "severity": 4,
      "likelihood": 3,
      "owner": "Hugo B.",
      "status": "open"
    },
    {
      "id": "r11",
      "program": "p17",
      "title": "Launch window collides with freeze",
      "severity": 5,
      "likelihood": 1,
      "owner": "Hugo B.",
      "status": "open"
    },
    {
      "id": "r12",
      "program": "p06",
      "title": "Hiring for the team is late",
      "severity": 3,
      "likelihood": 2,
      "owner": "Priya K.",
      "status": "open"
    }
  ],
  "initiatives": [
    {
      "id": "n01",
      "name": "Customer self-serve",
      "okr": "O1 KR2: 40 percent of support volume deflected",
      "priority": 1,
      "demand": 18,
      "funded": 15,
      "programs": [
        "p08",
        "p09"
      ],
      "krProgress": 57,
      "confidence": "at_risk",
      "epicsDone": 7,
      "epicsTotal": 12,
      "scopeChangePct": 12
    },
    {
      "id": "n02",
      "name": "Churn reduction",
      "okr": "O1 KR1: logo churn under 4 percent",
      "priority": 2,
      "demand": 16,
      "funded": 13,
      "programs": [
        "p07",
        "p14"
      ],
      "krProgress": 22,
      "confidence": "off_track",
      "epicsDone": 14,
      "epicsTotal": 15,
      "scopeChangePct": 0
    },
    {
      "id": "n03",
      "name": "Platform reliability",
      "okr": "O2 KR1: 99.95 percent availability",
      "priority": 3,
      "demand": 9,
      "funded": 9,
      "programs": [
        "p11",
        "p05"
      ],
      "krProgress": 51,
      "confidence": "at_risk",
      "epicsDone": 3,
      "epicsTotal": 15,
      "scopeChangePct": 12
    },
    {
      "id": "n04",
      "name": "New market launch",
      "okr": "O3 KR1: first 100 customers in region two",
      "priority": 4,
      "demand": 14,
      "funded": 14,
      "programs": [
        "p02",
        "p03"
      ],
      "krProgress": 51,
      "confidence": "at_risk",
      "epicsDone": 7,
      "epicsTotal": 8,
      "scopeChangePct": 0
    },
    {
      "id": "n05",
      "name": "Unit cost down",
      "okr": "O2 KR3: cost per transaction down 20 percent",
      "priority": 5,
      "demand": 13,
      "funded": 13,
      "programs": [
        "p10",
        "p13"
      ],
      "krProgress": 77,
      "confidence": "on_track",
      "epicsDone": 6,
      "epicsTotal": 11,
      "scopeChangePct": 0
    },
    {
      "id": "n06",
      "name": "Partner integrations",
      "okr": "O3 KR2: 12 certified partner integrations",
      "priority": 6,
      "demand": 17,
      "funded": 14,
      "programs": [
        "p15",
        "p06"
      ],
      "krProgress": 42,
      "confidence": "at_risk",
      "epicsDone": 7,
      "epicsTotal": 10,
      "scopeChangePct": 0
    },
    {
      "id": "n07",
      "name": "Compliance readiness",
      "okr": "O2 KR2: zero audit findings carried over",
      "priority": 7,
      "demand": 17,
      "funded": 12,
      "programs": [
        "p16",
        "p01"
      ],
      "krProgress": 74,
      "confidence": "at_risk",
      "epicsDone": 5,
      "epicsTotal": 12,
      "scopeChangePct": 12
    }
  ],
  "tigerTeams": [
    {
      "name": "Falcon",
      "size": 4,
      "mission": "Unblock the data migration path end to end",
      "deployedTo": "New market launch",
      "until": "2026-12-16"
    },
    {
      "name": "Mongoose",
      "size": 5,
      "mission": "Stabilize staging and the release pipeline",
      "deployedTo": "Platform reliability",
      "until": "2026-12-31"
    },
    {
      "name": "Osprey",
      "size": 5,
      "mission": "Close the compliance evidence gap before audit",
      "deployedTo": "Compliance readiness",
      "until": "2026-12-25"
    }
  ],
  "supportTeams": [
    "Platform",
    "Security",
    "Data",
    "SRE",
    "Docs",
    "Support"
  ],
  "pipeline": [
    {
      "id": "q01",
      "rank": 1,
      "name": "Billing v2 rollout",
      "wsjf": 7.7,
      "bv": 9,
      "tc": 8,
      "rr": 6,
      "size": 3,
      "state": "ready",
      "sponsor": "Customer self-serve",
      "plannedStart": "2027-01",
      "durationWks": 11,
      "teamNeeds": {
        "Security": "build",
        "Data": "build",
        "Docs": "build",
        "Support": "build"
      }
    },
    {
      "id": "q02",
      "rank": 2,
      "name": "Enterprise SSO",
      "wsjf": 7.3,
      "bv": 8,
      "tc": 7,
      "rr": 7,
      "size": 3,
      "state": "ready",
      "sponsor": "Churn reduction",
      "plannedStart": "2027-02",
      "durationWks": 15,
      "teamNeeds": {
        "Platform": "build",
        "Security": "review",
        "Data": "build",
        "Docs": "review"
      }
    },
    {
      "id": "q03",
      "rank": 3,
      "name": "Vendor consolidation",
      "wsjf": 5.3,
      "bv": 5,
      "tc": 6,
      "rr": 5,
      "size": 3,
      "state": "ready",
      "sponsor": "Platform reliability",
      "plannedStart": "2027-03",
      "durationWks": 18,
      "teamNeeds": {
        "Security": "review",
        "Docs": "review",
        "Support": "review"
      }
    },
    {
      "id": "q04",
      "rank": 4,
      "name": "Region two launch",
      "wsjf": 3.8,
      "bv": 9,
      "tc": 6,
      "rr": 4,
      "size": 5,
      "state": "ready",
      "sponsor": "New market launch",
      "plannedStart": "2027-04",
      "durationWks": 13,
      "teamNeeds": {
        "Platform": "build",
        "Security": "review",
        "Data": "review",
        "SRE": "build",
        "Support": "review"
      }
    },
    {
      "id": "q05",
      "rank": 5,
      "name": "Warehouse migration",
      "wsjf": 2.6,
      "bv": 7,
      "tc": 5,
      "rr": 9,
      "size": 8,
      "state": "awaiting_funding",
      "sponsor": "Unit cost down",
      "plannedStart": "2027-05",
      "durationWks": 18,
      "teamNeeds": {
        "Security": "review",
        "Docs": "review"
      }
    },
    {
      "id": "q06",
      "rank": 6,
      "name": "Mobile app beta",
      "wsjf": 2.6,
      "bv": 6,
      "tc": 4,
      "rr": 3,
      "size": 5,
      "state": "awaiting_dependency",
      "sponsor": "Partner integrations",
      "plannedStart": "2027-06",
      "durationWks": 18,
      "teamNeeds": {
        "Security": "build"
      }
    },
    {
      "id": "q07",
      "rank": 7,
      "name": "Zero-trust rollout",
      "wsjf": 2.2,
      "bv": 4,
      "tc": 5,
      "rr": 9,
      "size": 8,
      "state": "awaiting_funding",
      "sponsor": "Compliance readiness",
      "plannedStart": "2027-07",
      "durationWks": 16,
      "teamNeeds": {
        "Platform": "build",
        "Security": "review",
        "Docs": "build",
        "Support": "review"
      }
    },
    {
      "id": "q08",
      "rank": 8,
      "name": "Support assistant",
      "wsjf": 2.2,
      "bv": 6,
      "tc": 3,
      "rr": 2,
      "size": 5,
      "state": "ready",
      "sponsor": "Customer self-serve",
      "plannedStart": "2027-08",
      "durationWks": 14,
      "teamNeeds": {
        "Platform": "build",
        "SRE": "build"
      }
    }
  ]
};
