export const developers = [
  {
    id: "dev-001",
    name: "Aarav Sharma",
    team: "Payments",
    role: "Frontend Engineer"
  },
  {
    id: "dev-002",
    name: "Isha Verma",
    team: "Platform",
    role: "Backend Engineer"
  },
  {
    id: "dev-003",
    name: "Rohan Das",
    team: "Growth",
    role: "Full Stack Engineer"
  }
];

export const issues = [
  // Aarav
  {
    id: "ISS-101",
    developerId: "dev-001",
    movedToInProgressAt: "2026-04-01T09:00:00Z",
    doneAt: "2026-04-03T15:00:00Z"
  },
  {
    id: "ISS-102",
    developerId: "dev-001",
    movedToInProgressAt: "2026-04-04T10:00:00Z",
    doneAt: "2026-04-07T13:00:00Z"
  },
  {
    id: "ISS-103",
    developerId: "dev-001",
    movedToInProgressAt: "2026-04-10T11:00:00Z",
    doneAt: "2026-04-12T17:00:00Z"
  },
  {
    id: "ISS-104",
    developerId: "dev-001",
    movedToInProgressAt: "2026-04-18T09:30:00Z",
    doneAt: "2026-04-22T16:30:00Z"
  },

  // Isha
  {
    id: "ISS-201",
    developerId: "dev-002",
    movedToInProgressAt: "2026-04-02T09:00:00Z",
    doneAt: "2026-04-03T14:00:00Z"
  },
  {
    id: "ISS-202",
    developerId: "dev-002",
    movedToInProgressAt: "2026-04-06T09:30:00Z",
    doneAt: "2026-04-08T12:00:00Z"
  },
  {
    id: "ISS-203",
    developerId: "dev-002",
    movedToInProgressAt: "2026-04-11T10:00:00Z",
    doneAt: "2026-04-13T15:00:00Z"
  },
  {
    id: "ISS-204",
    developerId: "dev-002",
    movedToInProgressAt: "2026-04-16T09:00:00Z",
    doneAt: "2026-04-18T11:30:00Z"
  },
  {
    id: "ISS-205",
    developerId: "dev-002",
    movedToInProgressAt: "2026-04-24T10:00:00Z",
    doneAt: "2026-04-25T18:00:00Z"
  },

  // Rohan
  {
    id: "ISS-301",
    developerId: "dev-003",
    movedToInProgressAt: "2026-04-01T09:00:00Z",
    doneAt: "2026-04-05T15:00:00Z"
  },
  {
    id: "ISS-302",
    developerId: "dev-003",
    movedToInProgressAt: "2026-04-06T10:00:00Z",
    doneAt: "2026-04-10T17:00:00Z"
  },
  {
    id: "ISS-303",
    developerId: "dev-003",
    movedToInProgressAt: "2026-04-12T09:30:00Z",
    doneAt: "2026-04-16T12:00:00Z"
  },
  {
    id: "ISS-304",
    developerId: "dev-003",
    movedToInProgressAt: "2026-04-18T11:00:00Z",
    doneAt: "2026-04-23T14:00:00Z"
  },
  {
    id: "ISS-305",
    developerId: "dev-003",
    movedToInProgressAt: "2026-04-25T09:00:00Z",
    doneAt: "2026-04-29T16:00:00Z"
  }
];

export const pullRequests = [
  // Aarav
  {
    id: "PR-101",
    developerId: "dev-001",
    openedAt: "2026-03-30T10:00:00Z",
    mergedAt: "2026-04-01T14:00:00Z",
    deployedAt: "2026-04-03T18:00:00Z",
    status: "merged"
  },
  {
    id: "PR-102",
    developerId: "dev-001",
    openedAt: "2026-04-04T09:00:00Z",
    mergedAt: "2026-04-06T11:00:00Z",
    deployedAt: "2026-04-08T16:00:00Z",
    status: "merged"
  },
  {
    id: "PR-103",
    developerId: "dev-001",
    openedAt: "2026-04-09T10:00:00Z",
    mergedAt: "2026-04-11T13:00:00Z",
    deployedAt: "2026-04-13T15:00:00Z",
    status: "merged"
  },
  {
    id: "PR-104",
    developerId: "dev-001",
    openedAt: "2026-04-15T09:30:00Z",
    mergedAt: "2026-04-18T12:30:00Z",
    deployedAt: "2026-04-20T19:00:00Z",
    status: "merged"
  },
  {
    id: "PR-105",
    developerId: "dev-001",
    openedAt: "2026-04-23T08:00:00Z",
    mergedAt: "2026-04-26T10:00:00Z",
    deployedAt: null,
    status: "merged"
  },

  // Isha
  {
    id: "PR-201",
    developerId: "dev-002",
    openedAt: "2026-04-02T08:00:00Z",
    mergedAt: "2026-04-03T10:00:00Z",
    deployedAt: "2026-04-03T19:00:00Z",
    status: "merged"
  },
  {
    id: "PR-202",
    developerId: "dev-002",
    openedAt: "2026-04-07T09:00:00Z",
    mergedAt: "2026-04-08T13:00:00Z",
    deployedAt: "2026-04-09T17:00:00Z",
    status: "merged"
  },
  {
    id: "PR-203",
    developerId: "dev-002",
    openedAt: "2026-04-12T10:00:00Z",
    mergedAt: "2026-04-14T12:00:00Z",
    deployedAt: "2026-04-14T18:00:00Z",
    status: "merged"
  },
  {
    id: "PR-204",
    developerId: "dev-002",
    openedAt: "2026-04-22T11:00:00Z",
    mergedAt: "2026-04-23T15:00:00Z",
    deployedAt: "2026-04-24T17:00:00Z",
    status: "merged"
  },

  // Rohan
  {
    id: "PR-301",
    developerId: "dev-003",
    openedAt: "2026-03-29T09:00:00Z",
    mergedAt: "2026-04-03T14:00:00Z",
    deployedAt: "2026-04-06T18:00:00Z",
    status: "merged"
  },
  {
    id: "PR-302",
    developerId: "dev-003",
    openedAt: "2026-04-05T09:00:00Z",
    mergedAt: "2026-04-10T16:00:00Z",
    deployedAt: "2026-04-13T12:00:00Z",
    status: "merged"
  },
  {
    id: "PR-303",
    developerId: "dev-003",
    openedAt: "2026-04-11T10:00:00Z",
    mergedAt: "2026-04-15T11:00:00Z",
    deployedAt: "2026-04-18T19:00:00Z",
    status: "merged"
  },
  {
    id: "PR-304",
    developerId: "dev-003",
    openedAt: "2026-04-17T08:30:00Z",
    mergedAt: "2026-04-21T13:00:00Z",
    deployedAt: "2026-04-24T15:00:00Z",
    status: "merged"
  },
  {
    id: "PR-305",
    developerId: "dev-003",
    openedAt: "2026-04-24T09:00:00Z",
    mergedAt: "2026-04-27T12:00:00Z",
    deployedAt: "2026-04-29T17:00:00Z",
    status: "merged"
  },
  {
    id: "PR-306",
    developerId: "dev-003",
    openedAt: "2026-04-28T10:00:00Z",
    mergedAt: "2026-04-30T16:00:00Z",
    deployedAt: null,
    status: "merged"
  }
];

export const bugs = [
  // Aarav
  {
    id: "BUG-101",
    developerId: "dev-001",
    foundAt: "2026-04-21T10:00:00Z",
    severity: "medium"
  },

  // Isha
  // no escaped bugs this month

  // Rohan
  {
    id: "BUG-301",
    developerId: "dev-003",
    foundAt: "2026-04-07T11:00:00Z",
    severity: "high"
  },
  {
    id: "BUG-302",
    developerId: "dev-003",
    foundAt: "2026-04-19T14:00:00Z",
    severity: "medium"
  },
  {
    id: "BUG-303",
    developerId: "dev-003",
    foundAt: "2026-04-28T09:00:00Z",
    severity: "low"
  }
];