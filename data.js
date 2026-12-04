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
      "actionsPending": 3
    },
    {
      "id": "p02",
      "name": "Beacon",
      "owner": "Felix O.",
      "phase": "Discovery",
      "status": "at_risk",
      "health": [
        75,
        73,
        74,
        63,
        62,
        58,
        54,
        58
      ],
      "capacity": 6,
      "allocated": 7,
      "milestone": "Data migration dry run",
      "milestoneDue": "2026-12-15",
      "start": "2026-09-01",
      "end": "2026-12-12",
      "budgetK": 735,
      "spentK": 276,
      "actionsOpen": 10,
      "actionsPending": 6
    },
    {
      "id": "p03",
      "name": "Cedar",
      "owner": "Iris C.",
      "phase": "Closeout",
      "status": "at_risk",
      "health": [
        67,
        69,
        64,
        61,
        60,
        56,
        56,
        53
      ],
      "capacity": 3,
      "allocated": 3,
      "milestone": "Pricing sign-off",
      "milestoneDue": "2026-12-26",
      "start": "2026-07-26",
      "end": "2026-09-07",
      "budgetK": 768,
      "spentK": 587,
      "actionsOpen": 14,
      "actionsPending": 5
    },
    {
      "id": "p04",
      "name": "Dune",
      "owner": "Hugo B.",
      "phase": "Discovery",
      "status": "on_track",
      "health": [
        77,
        78,
        75,
        84,
        89,
        89,
        81,
        86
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
      "actionsPending": 3
    },
    {
      "id": "p05",
      "name": "Echo",
      "owner": "Marcus T.",
      "phase": "Discovery",
      "status": "on_track",
      "health": [
        73,
        79,
        79,
        87,
        85,
        91,
        88,
        81
      ],
      "capacity": 6,
      "allocated": 6,
      "milestone": "Security review done",
      "milestoneDue": "2026-12-21",
      "start": "2026-11-27",
      "end": "2027-02-06",
      "budgetK": 350,
      "spentK": 297,
      "actionsOpen": 3,
      "actionsPending": 5
    },
    {
      "id": "p06",
      "name": "Flint",
      "owner": "Elena V.",
      "phase": "Build",
      "status": "on_track",
      "health": [
        84,
        88,
        83,
        89,
        86,
        80,
        86,
        87
      ],
      "capacity": 5,
      "allocated": 7,
      "milestone": "Pricing sign-off",
      "milestoneDue": "2026-12-20",
      "start": "2026-10-16",
      "end": "2026-12-18",
      "budgetK": 237,
      "spentK": 147,
      "actionsOpen": 9,
      "actionsPending": 4
    },
    {
      "id": "p07",
      "name": "Garnet",
      "owner": "Elena V.",
      "phase": "Scale",
      "status": "on_track",
      "health": [
        79,
        80,
        85,
        79,
        86,
        89,
        90,
        90
      ],
      "capacity": 7,
      "allocated": 7,
      "milestone": "Cutover rehearsal",
      "milestoneDue": "2026-12-09",
      "start": "2026-11-21",
      "end": "2027-02-03",
      "budgetK": 620,
      "spentK": 450,
      "actionsOpen": 7,
      "actionsPending": 3
    },
    {
      "id": "p08",
      "name": "Harbor",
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
      "actionsPending": 8
    },
    {
      "id": "p09",
      "name": "Indigo",
      "owner": "Noor A.",
      "phase": "Build",
      "status": "at_risk",
      "health": [
        68,
        64,
        69,
        65,
        60,
        54,
        54,
        51
      ],
      "capacity": 6,
      "allocated": 7,
      "milestone": "Exec readout",
      "milestoneDue": "2026-12-29",
      "start": "2026-08-18",
      "end": "2026-11-16",
      "budgetK": 613,
      "spentK": 218,
      "actionsOpen": 13,
      "actionsPending": 1
    },
    {
      "id": "p10",
      "name": "Juniper",
      "owner": "Priya K.",
      "phase": "Discovery",
      "status": "on_track",
      "health": [
        86,
        92,
        86,
        90,
        82,
        83,
        90,
        83
      ],
      "capacity": 3,
      "allocated": 2,
      "milestone": "Cutover rehearsal",
      "milestoneDue": "2026-12-09",
      "start": "2026-10-23",
      "end": "2027-03-10",
      "budgetK": 776,
      "spentK": 351,
      "actionsOpen": 13,
      "actionsPending": 1
    },
    {
      "id": "p11",
      "name": "Kite",
      "owner": "Grace L.",
      "phase": "Scale",
      "status": "on_track",
      "health": [
        77,
        86,
        85,
        80,
        88,
        92,
        95,
        86
      ],
      "capacity": 4,
      "allocated": 5,
      "milestone": "GA launch",
      "milestoneDue": "2026-12-18",
      "start": "2026-09-09",
      "end": "2026-12-12",
      "budgetK": 706,
      "spentK": 452,
      "actionsOpen": 7,
      "actionsPending": 2
    },
    {
      "id": "p12",
      "name": "Lumen",
      "owner": "Priya K.",
      "phase": "Scale",
      "status": "off_track",
      "health": [
        68,
        53,
        48,
        42,
        36,
        32,
        35,
        41
      ],
      "capacity": 5,
      "allocated": 5,
      "milestone": "Pricing sign-off",
      "milestoneDue": "2026-12-12",
      "start": "2026-11-27",
      "end": "2027-01-16",
      "budgetK": 440,
      "spentK": 289,
      "actionsOpen": 14,
      "actionsPending": 5
    },
    {
      "id": "p13",
      "name": "Mesa",
      "owner": "Marcus T.",
      "phase": "Closeout",
      "status": "on_track",
      "health": [
        74,
        81,
        84,
        84,
        85,
        91,
        87,
        86
      ],
      "capacity": 3,
      "allocated": 3,
      "milestone": "Beta cohort live",
      "milestoneDue": "2026-12-27",
      "start": "2026-10-17",
      "end": "2027-03-13",
      "budgetK": 685,
      "spentK": 447,
      "actionsOpen": 5,
      "actionsPending": 3
    },
    {
      "id": "p14",
      "name": "Nimbus",
      "owner": "Marcus T.",
      "phase": "Pilot",
      "status": "on_track",
      "health": [
        81,
        80,
        84,
        81,
        82,
        77,
        84,
        79
      ],
      "capacity": 4,
      "allocated": 4,
      "milestone": "Pilot retro",
      "milestoneDue": "2026-12-23",
      "start": "2026-10-18",
      "end": "2026-12-18",
      "budgetK": 603,
      "spentK": 437,
      "actionsOpen": 3,
      "actionsPending": 7
    },
    {
      "id": "p15",
      "name": "Onyx",
      "owner": "Felix O.",
      "phase": "Scale",
      "status": "at_risk",
      "health": [
        69,
        62,
        66,
        62,
        59,
        60,
        59,
        62
      ],
      "capacity": 3,
      "allocated": 4,
      "milestone": "Exec readout",
      "milestoneDue": "2026-12-28",
      "start": "2026-10-08",
      "end": "2026-12-03",
      "budgetK": 453,
      "spentK": 175,
      "actionsOpen": 4,
      "actionsPending": 7
    },
    {
      "id": "p16",
      "name": "Pike",
      "owner": "Grace L.",
      "phase": "Scale",
      "status": "at_risk",
      "health": [
        67,
        62,
        62,
        65,
        60,
        59,
        53,
        50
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
      "actionsPending": 6
    },
    {
      "id": "p17",
      "name": "Quarry",
      "owner": "Marcus T.",
      "phase": "Scale",
      "status": "off_track",
      "health": [
        59,
        47,
        42,
        45,
        46,
        39,
        35,
        41
      ],
      "capacity": 6,
      "allocated": 6,
      "milestone": "Cutover rehearsal",
      "milestoneDue": "2026-12-10",
      "start": "2026-10-20",
      "end": "2026-12-23",
      "budgetK": 459,
      "spentK": 264,
      "actionsOpen": 9,
      "actionsPending": 4
    }
  ],
  "deps": [
    {
      "id": "d01",
      "from": "p12",
      "to": "p05",
      "what": "Infra capacity approval",
      "status": "blocked",
      "needBy": "2026-12-24"
    },
    {
      "id": "d02",
      "from": "p03",
      "to": "p05",
      "what": "Mobile release train slot",
      "status": "ok",
      "needBy": "2026-12-22"
    },
    {
      "id": "d03",
      "from": "p08",
      "to": "p13",
      "what": "Reporting warehouse tables",
      "status": "ok",
      "needBy": "2026-12-17"
    },
    {
      "id": "d04",
      "from": "p11",
      "to": "p13",
      "what": "Design system tokens",
      "status": "blocked",
      "needBy": "2026-12-25"
    },
    {
      "id": "d05",
      "from": "p01",
      "to": "p16",
      "what": "Infra capacity approval",
      "status": "ok",
      "needBy": "2026-12-13"
    },
    {
      "id": "d06",
      "from": "p06",
      "to": "p16",
      "what": "Infra capacity approval",
      "status": "ok",
      "needBy": "2026-12-14"
    },
    {
      "id": "d07",
      "from": "p07",
      "to": "p06",
      "what": "Auth service upgrade",
      "status": "ok",
      "needBy": "2026-12-13"
    },
    {
      "id": "d08",
      "from": "p10",
      "to": "p15",
      "what": "Notification service",
      "status": "ok",
      "needBy": "2026-12-29"
    },
    {
      "id": "d09",
      "from": "p09",
      "to": "p10",
      "what": "Notification service",
      "status": "at_risk",
      "needBy": "2026-12-28"
    },
    {
      "id": "d10",
      "from": "p02",
      "to": "p01",
      "what": "Notification service",
      "status": "at_risk",
      "needBy": "2026-12-27"
    },
    {
      "id": "d11",
      "from": "p03",
      "to": "p02",
      "what": "Reporting warehouse tables",
      "status": "ok",
      "needBy": "2026-12-25"
    },
    {
      "id": "d12",
      "from": "p07",
      "to": "p04",
      "what": "Reporting warehouse tables",
      "status": "ok",
      "needBy": "2026-12-25"
    },
    {
      "id": "d13",
      "from": "p15",
      "to": "p11",
      "what": "Infra capacity approval",
      "status": "blocked",
      "needBy": "2026-12-21"
    },
    {
      "id": "d14",
      "from": "p08",
      "to": "p01",
      "what": "Shared data pipeline",
      "status": "at_risk",
      "needBy": "2026-12-21"
    }
  ],
  "risks": [
    {
      "id": "r01",
      "program": "p17",
      "title": "Key vendor slipping on API dates",
      "severity": 3,
      "likelihood": 4,
      "owner": "Priya K.",
      "status": "open"
    },
    {
      "id": "r02",
      "program": "p02",
      "title": "Single engineer owns the migration",
      "severity": 5,
      "likelihood": 1,
      "owner": "Hugo B.",
      "status": "open"
    },
    {
      "id": "r03",
      "program": "p07",
      "title": "Compliance review not yet scheduled",
      "severity": 5,
      "likelihood": 1,
      "owner": "Noor A.",
      "status": "open"
    },
    {
      "id": "r04",
      "program": "p04",
      "title": "Load tests behind schedule",
      "severity": 2,
      "likelihood": 2,
      "owner": "Hugo B.",
      "status": "open"
    },
    {
      "id": "r05",
      "program": "p10",
      "title": "Third-party contract renewal unsigned",
      "severity": 4,
      "likelihood": 3,
      "owner": "Theo N.",
      "status": "open"
    },
    {
      "id": "r06",
      "program": "p01",
      "title": "Staging environment unstable",
      "severity": 5,
      "likelihood": 1,
      "owner": "Grace L.",
      "status": "open"
    },
    {
      "id": "r07",
      "program": "p15",
      "title": "Scope growing past the baseline",
      "severity": 2,
      "likelihood": 3,
      "owner": "Iris C.",
      "status": "open"
    },
    {
      "id": "r08",
      "program": "p15",
      "title": "Partner team reorg mid-flight",
      "severity": 2,
      "likelihood": 4,
      "owner": "Priya K.",
      "status": "mitigating"
    },
    {
      "id": "r09",
      "program": "p10",
      "title": "Data quality worse than assumed",
      "severity": 2,
      "likelihood": 5,
      "owner": "Marcus T.",
      "status": "open"
    },
    {
      "id": "r10",
      "program": "p11",
      "title": "Budget burn ahead of plan",
      "severity": 2,
      "likelihood": 2,
      "owner": "Theo N.",
      "status": "open"
    },
    {
      "id": "r11",
      "program": "p10",
      "title": "Launch window collides with freeze",
      "severity": 5,
      "likelihood": 1,
      "owner": "Priya K.",
      "status": "mitigating"
    },
    {
      "id": "r12",
      "program": "p02",
      "title": "Hiring for the team is late",
      "severity": 5,
      "likelihood": 5,
      "owner": "Grace L.",
      "status": "mitigating"
    }
  ],
  "initiatives": [
    {
      "id": "n01",
      "name": "Customer self-serve",
      "okr": "O1 KR2: 40 percent of support volume deflected",
      "priority": 1,
      "demand": 17,
      "funded": 17,
      "programs": [
        "p05",
        "p01"
      ]
    },
    {
      "id": "n02",
      "name": "Churn reduction",
      "okr": "O1 KR1: logo churn under 4 percent",
      "priority": 2,
      "demand": 11,
      "funded": 6,
      "programs": [
        "p16",
        "p14"
      ]
    },
    {
      "id": "n03",
      "name": "Platform reliability",
      "okr": "O2 KR1: 99.95 percent availability",
      "priority": 3,
      "demand": 15,
      "funded": 15,
      "programs": [
        "p11",
        "p02"
      ]
    },
    {
      "id": "n04",
      "name": "New market launch",
      "okr": "O3 KR1: first 100 customers in region two",
      "priority": 4,
      "demand": 15,
      "funded": 12,
      "programs": [
        "p13",
        "p06"
      ]
    },
    {
      "id": "n05",
      "name": "Unit cost down",
      "okr": "O2 KR3: cost per transaction down 20 percent",
      "priority": 5,
      "demand": 13,
      "funded": 10,
      "programs": [
        "p04",
        "p03"
      ]
    },
    {
      "id": "n06",
      "name": "Partner integrations",
      "okr": "O3 KR2: 12 certified partner integrations",
      "priority": 6,
      "demand": 17,
      "funded": 17,
      "programs": [
        "p15",
        "p07"
      ]
    },
    {
      "id": "n07",
      "name": "Compliance readiness",
      "okr": "O2 KR2: zero audit findings carried over",
      "priority": 7,
      "demand": 11,
      "funded": 11,
      "programs": [
        "p12",
        "p17"
      ]
    }
  ],
  "tigerTeams": [
    {
      "name": "Falcon",
      "size": 3,
      "mission": "Unblock the data migration path end to end",
      "deployedTo": "New market launch",
      "until": "2026-12-15"
    },
    {
      "name": "Mongoose",
      "size": 4,
      "mission": "Stabilize staging and the release pipeline",
      "deployedTo": "Platform reliability",
      "until": "2026-12-16"
    },
    {
      "name": "Osprey",
      "size": 4,
      "mission": "Close the compliance evidence gap before audit",
      "deployedTo": "Compliance readiness",
      "until": "2026-12-26"
    }
  ]
};
