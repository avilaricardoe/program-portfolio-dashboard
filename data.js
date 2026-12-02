// Synthetic portfolio data. Regenerate: python3 tools/make_data.py
const DATA = {
  "asOf": "2026-12-05",
  "programs": [
    {
      "id": "p01",
      "name": "Atlas",
      "owner": "Iris C.",
      "phase": "Discovery",
      "status": "on_track",
      "health": [
        84,
        81,
        79,
        86,
        88,
        89,
        93,
        94
      ],
      "capacity": 6,
      "allocated": 6,
      "milestone": "Data migration dry run",
      "milestoneDue": "2026-12-18"
    },
    {
      "id": "p02",
      "name": "Beacon",
      "owner": "Priya K.",
      "phase": "Pilot",
      "status": "at_risk",
      "health": [
        70,
        68,
        67,
        68,
        68,
        61,
        65,
        69
      ],
      "capacity": 7,
      "allocated": 6,
      "milestone": "Cutover rehearsal",
      "milestoneDue": "2026-12-24"
    },
    {
      "id": "p03",
      "name": "Cedar",
      "owner": "Grace L.",
      "phase": "Pilot",
      "status": "at_risk",
      "health": [
        72,
        74,
        74,
        68,
        59,
        61,
        59,
        63
      ],
      "capacity": 5,
      "allocated": 4,
      "milestone": "Vendor contract signed",
      "milestoneDue": "2026-12-20"
    },
    {
      "id": "p04",
      "name": "Dune",
      "owner": "Iris C.",
      "phase": "Build",
      "status": "on_track",
      "health": [
        82,
        82,
        77,
        78,
        75,
        85,
        83,
        81
      ],
      "capacity": 4,
      "allocated": 3,
      "milestone": "Pricing sign-off",
      "milestoneDue": "2026-12-25"
    },
    {
      "id": "p05",
      "name": "Echo",
      "owner": "Marcus T.",
      "phase": "Pilot",
      "status": "on_track",
      "health": [
        80,
        81,
        78,
        80,
        77,
        82,
        86,
        92
      ],
      "capacity": 7,
      "allocated": 8,
      "milestone": "GA launch",
      "milestoneDue": "2026-12-18"
    },
    {
      "id": "p06",
      "name": "Flint",
      "owner": "Felix O.",
      "phase": "Discovery",
      "status": "on_track",
      "health": [
        89,
        86,
        87,
        90,
        82,
        88,
        84,
        82
      ],
      "capacity": 3,
      "allocated": 2,
      "milestone": "GA launch",
      "milestoneDue": "2026-12-10"
    },
    {
      "id": "p07",
      "name": "Garnet",
      "owner": "Theo N.",
      "phase": "Closeout",
      "status": "on_track",
      "health": [
        90,
        84,
        84,
        86,
        90,
        91,
        89,
        84
      ],
      "capacity": 6,
      "allocated": 5,
      "milestone": "Data migration dry run",
      "milestoneDue": "2026-12-16"
    },
    {
      "id": "p08",
      "name": "Harbor",
      "owner": "Priya K.",
      "phase": "Build",
      "status": "on_track",
      "health": [
        78,
        78,
        87,
        85,
        91,
        88,
        81,
        78
      ],
      "capacity": 4,
      "allocated": 6,
      "milestone": "Cutover rehearsal",
      "milestoneDue": "2026-12-10"
    },
    {
      "id": "p09",
      "name": "Indigo",
      "owner": "Grace L.",
      "phase": "Scale",
      "status": "at_risk",
      "health": [
        70,
        61,
        63,
        66,
        61,
        58,
        60,
        58
      ],
      "capacity": 5,
      "allocated": 5,
      "milestone": "Pricing sign-off",
      "milestoneDue": "2026-12-13"
    },
    {
      "id": "p10",
      "name": "Juniper",
      "owner": "Hugo B.",
      "phase": "Closeout",
      "status": "on_track",
      "health": [
        84,
        81,
        85,
        85,
        87,
        90,
        89,
        83
      ],
      "capacity": 5,
      "allocated": 4,
      "milestone": "Integration tests green",
      "milestoneDue": "2026-12-14"
    },
    {
      "id": "p11",
      "name": "Kite",
      "owner": "Felix O.",
      "phase": "Build",
      "status": "on_track",
      "health": [
        85,
        79,
        86,
        89,
        90,
        91,
        89,
        81
      ],
      "capacity": 4,
      "allocated": 4,
      "milestone": "Pilot retro",
      "milestoneDue": "2026-12-26"
    },
    {
      "id": "p12",
      "name": "Lumen",
      "owner": "Elena V.",
      "phase": "Closeout",
      "status": "off_track",
      "health": [
        63,
        49,
        50,
        42,
        38,
        37,
        35,
        36
      ],
      "capacity": 4,
      "allocated": 5,
      "milestone": "Pricing sign-off",
      "milestoneDue": "2026-12-10"
    },
    {
      "id": "p13",
      "name": "Mesa",
      "owner": "Iris C.",
      "phase": "Discovery",
      "status": "on_track",
      "health": [
        82,
        88,
        89,
        94,
        87,
        87,
        87,
        88
      ],
      "capacity": 7,
      "allocated": 6,
      "milestone": "Exec readout",
      "milestoneDue": "2026-12-12"
    },
    {
      "id": "p14",
      "name": "Nimbus",
      "owner": "Hugo B.",
      "phase": "Scale",
      "status": "on_track",
      "health": [
        73,
        75,
        75,
        72,
        78,
        79,
        87,
        85
      ],
      "capacity": 7,
      "allocated": 8,
      "milestone": "Data migration dry run",
      "milestoneDue": "2026-12-09"
    },
    {
      "id": "p15",
      "name": "Onyx",
      "owner": "Iris C.",
      "phase": "Discovery",
      "status": "at_risk",
      "health": [
        62,
        62,
        66,
        62,
        64,
        60,
        66,
        59
      ],
      "capacity": 5,
      "allocated": 4,
      "milestone": "Vendor contract signed",
      "milestoneDue": "2026-12-22"
    },
    {
      "id": "p16",
      "name": "Pike",
      "owner": "Dana R.",
      "phase": "Scale",
      "status": "at_risk",
      "health": [
        68,
        59,
        65,
        65,
        57,
        55,
        59,
        57
      ],
      "capacity": 7,
      "allocated": 7,
      "milestone": "GA launch",
      "milestoneDue": "2026-12-19"
    },
    {
      "id": "p17",
      "name": "Quarry",
      "owner": "Theo N.",
      "phase": "Scale",
      "status": "off_track",
      "health": [
        60,
        53,
        53,
        45,
        37,
        42,
        45,
        47
      ],
      "capacity": 5,
      "allocated": 6,
      "milestone": "Vendor contract signed",
      "milestoneDue": "2026-12-28"
    }
  ],
  "deps": [
    {
      "id": "d01",
      "from": "p10",
      "to": "p11",
      "what": "Reporting warehouse tables",
      "status": "ok",
      "needBy": "2026-12-14"
    },
    {
      "id": "d02",
      "from": "p08",
      "to": "p16",
      "what": "Infra capacity approval",
      "status": "blocked",
      "needBy": "2026-12-13"
    },
    {
      "id": "d03",
      "from": "p09",
      "to": "p08",
      "what": "Mobile release train slot",
      "status": "ok",
      "needBy": "2026-12-19"
    },
    {
      "id": "d04",
      "from": "p07",
      "to": "p16",
      "what": "Billing API v2",
      "status": "ok",
      "needBy": "2026-12-26"
    },
    {
      "id": "d05",
      "from": "p05",
      "to": "p10",
      "what": "Infra capacity approval",
      "status": "ok",
      "needBy": "2026-12-26"
    },
    {
      "id": "d06",
      "from": "p13",
      "to": "p05",
      "what": "Design system tokens",
      "status": "at_risk",
      "needBy": "2026-12-15"
    },
    {
      "id": "d07",
      "from": "p11",
      "to": "p16",
      "what": "Notification service",
      "status": "blocked",
      "needBy": "2026-12-23"
    },
    {
      "id": "d08",
      "from": "p03",
      "to": "p08",
      "what": "Design system tokens",
      "status": "ok",
      "needBy": "2026-12-17"
    },
    {
      "id": "d09",
      "from": "p14",
      "to": "p11",
      "what": "Infra capacity approval",
      "status": "at_risk",
      "needBy": "2026-12-26"
    },
    {
      "id": "d10",
      "from": "p05",
      "to": "p10",
      "what": "Infra capacity approval",
      "status": "blocked",
      "needBy": "2026-12-18"
    },
    {
      "id": "d11",
      "from": "p17",
      "to": "p07",
      "what": "Shared data pipeline",
      "status": "ok",
      "needBy": "2026-12-20"
    },
    {
      "id": "d12",
      "from": "p16",
      "to": "p03",
      "what": "Mobile release train slot",
      "status": "ok",
      "needBy": "2026-12-17"
    },
    {
      "id": "d13",
      "from": "p06",
      "to": "p03",
      "what": "Shared data pipeline",
      "status": "blocked",
      "needBy": "2026-12-19"
    },
    {
      "id": "d14",
      "from": "p11",
      "to": "p15",
      "what": "Design system tokens",
      "status": "ok",
      "needBy": "2026-12-18"
    }
  ],
  "risks": [
    {
      "id": "r01",
      "program": "p10",
      "title": "Key vendor slipping on API dates",
      "severity": 5,
      "likelihood": 3,
      "owner": "Theo N.",
      "status": "open"
    },
    {
      "id": "r02",
      "program": "p14",
      "title": "Single engineer owns the migration",
      "severity": 2,
      "likelihood": 3,
      "owner": "Elena V.",
      "status": "open"
    },
    {
      "id": "r03",
      "program": "p07",
      "title": "Compliance review not yet scheduled",
      "severity": 4,
      "likelihood": 4,
      "owner": "Grace L.",
      "status": "open"
    },
    {
      "id": "r04",
      "program": "p03",
      "title": "Load tests behind schedule",
      "severity": 4,
      "likelihood": 4,
      "owner": "Elena V.",
      "status": "open"
    },
    {
      "id": "r05",
      "program": "p01",
      "title": "Third-party contract renewal unsigned",
      "severity": 2,
      "likelihood": 5,
      "owner": "Theo N.",
      "status": "open"
    },
    {
      "id": "r06",
      "program": "p12",
      "title": "Staging environment unstable",
      "severity": 5,
      "likelihood": 4,
      "owner": "Grace L.",
      "status": "open"
    },
    {
      "id": "r07",
      "program": "p10",
      "title": "Scope growing past the baseline",
      "severity": 5,
      "likelihood": 2,
      "owner": "Grace L.",
      "status": "open"
    },
    {
      "id": "r08",
      "program": "p07",
      "title": "Partner team reorg mid-flight",
      "severity": 3,
      "likelihood": 3,
      "owner": "Elena V.",
      "status": "open"
    },
    {
      "id": "r09",
      "program": "p13",
      "title": "Data quality worse than assumed",
      "severity": 2,
      "likelihood": 4,
      "owner": "Elena V.",
      "status": "open"
    },
    {
      "id": "r10",
      "program": "p17",
      "title": "Budget burn ahead of plan",
      "severity": 3,
      "likelihood": 5,
      "owner": "Hugo B.",
      "status": "mitigating"
    },
    {
      "id": "r11",
      "program": "p03",
      "title": "Launch window collides with freeze",
      "severity": 3,
      "likelihood": 2,
      "owner": "Grace L.",
      "status": "mitigating"
    },
    {
      "id": "r12",
      "program": "p08",
      "title": "Hiring for the team is late",
      "severity": 5,
      "likelihood": 4,
      "owner": "Hugo B.",
      "status": "open"
    }
  ],
  "initiatives": [
    {
      "id": "n01",
      "name": "Customer self-serve",
      "okr": "O1 KR2: 40 percent of support volume deflected",
      "priority": 1,
      "demand": 8,
      "funded": 6,
      "programs": [
        "p13",
        "p09"
      ]
    },
    {
      "id": "n02",
      "name": "Churn reduction",
      "okr": "O1 KR1: logo churn under 4 percent",
      "priority": 2,
      "demand": 15,
      "funded": 15,
      "programs": [
        "p05",
        "p16"
      ]
    },
    {
      "id": "n03",
      "name": "Platform reliability",
      "okr": "O2 KR1: 99.95 percent availability",
      "priority": 3,
      "demand": 11,
      "funded": 11,
      "programs": [
        "p14",
        "p06"
      ]
    },
    {
      "id": "n04",
      "name": "New market launch",
      "okr": "O3 KR1: first 100 customers in region two",
      "priority": 4,
      "demand": 12,
      "funded": 12,
      "programs": [
        "p10",
        "p15"
      ]
    },
    {
      "id": "n05",
      "name": "Unit cost down",
      "okr": "O2 KR3: cost per transaction down 20 percent",
      "priority": 5,
      "demand": 8,
      "funded": 8,
      "programs": [
        "p02",
        "p12"
      ]
    },
    {
      "id": "n06",
      "name": "Partner integrations",
      "okr": "O3 KR2: 12 certified partner integrations",
      "priority": 6,
      "demand": 12,
      "funded": 9,
      "programs": [
        "p01",
        "p17"
      ]
    },
    {
      "id": "n07",
      "name": "Compliance readiness",
      "okr": "O2 KR2: zero audit findings carried over",
      "priority": 7,
      "demand": 8,
      "funded": 8,
      "programs": [
        "p03",
        "p04"
      ]
    }
  ],
  "tigerTeams": [
    {
      "name": "Falcon",
      "size": 4,
      "mission": "Unblock the data migration path end to end",
      "deployedTo": "New market launch",
      "until": "2026-12-23"
    },
    {
      "name": "Mongoose",
      "size": 5,
      "mission": "Stabilize staging and the release pipeline",
      "deployedTo": "Platform reliability",
      "until": "2026-12-24"
    },
    {
      "name": "Osprey",
      "size": 5,
      "mission": "Close the compliance evidence gap before audit",
      "deployedTo": "Compliance readiness",
      "until": "2026-12-27"
    }
  ]
};
