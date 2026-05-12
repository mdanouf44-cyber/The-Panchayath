export const complaintCategories = [
  "Water Supply",
  "Roads and Transport",
  "Sanitation and Waste",
  "Electricity",
  "Health Services",
  "Education",
  "Administration",
  "Environment",
  "Safety and Security",
  "Disaster Response",
  "Other",
];

export const complaintsSeed = [
  {
    id: "TP-1042",
    tenantId: "demo-panchayat",
    title: "Hand pump near market stopped working",
    category: "Water Supply",
    subcategory: "Hand pump broken",
    status: "In Progress",
    citizenName: "Meena",
    ward: "Ward 2",
    description:
      "The public hand pump near the weekly market has not been working for three days.",
    location: "Market Road Borewell Point",
    createdAt: "2026-04-01T09:30:00Z",
    dueDate: "2026-04-07T17:00:00Z",
    priority: "High",
    assignedTo: "Waterman Ramesh",
    history: [
      {
        status: "Submitted",
        note: "Complaint submitted from citizen app.",
        timestamp: "2026-04-01T09:30:00Z",
        actor: "Meena",
      },
      {
        status: "Acknowledged",
        note: "Complaint accepted by Panchayat office.",
        timestamp: "2026-04-01T11:15:00Z",
        actor: "PDO Office",
      },
      {
        status: "Assigned",
        note: "Assigned to water team.",
        timestamp: "2026-04-01T12:10:00Z",
        actor: "PDO Office",
      },
      {
        status: "In Progress",
        note: "Inspection completed. Spare part requested.",
        timestamp: "2026-04-02T08:40:00Z",
        actor: "Waterman Ramesh",
      },
    ],
  },
  {
    id: "TP-1038",
    tenantId: "demo-panchayat",
    title: "Streetlight outage near school junction",
    category: "Electricity",
    subcategory: "Streetlight out",
    status: "Assigned",
    citizenName: "Lakshmi",
    ward: "Ward 4",
    description:
      "Two lights near the primary school junction are not functioning after rain.",
    location: "School Junction",
    createdAt: "2026-03-30T16:00:00Z",
    dueDate: "2026-04-06T17:00:00Z",
    priority: "Medium",
    assignedTo: "Field Electrician",
    history: [
      {
        status: "Submitted",
        note: "Complaint logged by citizen.",
        timestamp: "2026-03-30T16:00:00Z",
        actor: "Lakshmi",
      },
      {
        status: "Acknowledged",
        note: "Accepted for review.",
        timestamp: "2026-03-31T10:00:00Z",
        actor: "PDO Office",
      },
      {
        status: "Assigned",
        note: "Sent to maintenance contractor.",
        timestamp: "2026-03-31T13:45:00Z",
        actor: "PDO Office",
      },
    ],
  },
  {
    id: "TP-1027",
    tenantId: "demo-panchayat",
    title: "Garbage collection missed for one week",
    category: "Sanitation and Waste",
    subcategory: "Garbage not collected",
    status: "Resolved",
    citizenName: "Nagaraj",
    ward: "Ward 1",
    description:
      "Waste collection did not happen in the south lane for one full week.",
    location: "South Lane",
    createdAt: "2026-03-24T08:15:00Z",
    dueDate: "2026-03-29T17:00:00Z",
    priority: "High",
    assignedTo: "Sanitation Supervisor",
    history: [
      {
        status: "Submitted",
        note: "Complaint received.",
        timestamp: "2026-03-24T08:15:00Z",
        actor: "Nagaraj",
      },
      {
        status: "Acknowledged",
        note: "Complaint acknowledged.",
        timestamp: "2026-03-24T09:20:00Z",
        actor: "PDO Office",
      },
      {
        status: "Assigned",
        note: "Assigned to sanitation team.",
        timestamp: "2026-03-24T10:10:00Z",
        actor: "PDO Office",
      },
      {
        status: "In Progress",
        note: "Collection route restarted.",
        timestamp: "2026-03-25T07:05:00Z",
        actor: "Sanitation Supervisor",
      },
      {
        status: "Resolved",
        note: "Backlog cleared and regular pickup resumed.",
        timestamp: "2026-03-25T17:30:00Z",
        actor: "PDO Office",
      },
    ],
  },
];

export const amenitiesSeed = [
  {
    id: "AM-11",
    tenantId: "demo-panchayat",
    name: "Basaveshwara Community Hall",
    category: "Community Hall",
    address: "Main Road, Ward 3",
    hours: "8:00 AM - 8:00 PM",
    contact: "+91 90000 10001",
    status: "Open",
    description:
      "Primary public event space used for meetings, family functions, and Gram Sabha sessions.",
  },
  {
    id: "AM-12",
    tenantId: "demo-panchayat",
    name: "Village Reading Room",
    category: "Library",
    address: "Near Panchayat Office",
    hours: "9:00 AM - 6:00 PM",
    contact: "+91 90000 10002",
    status: "Limited",
    description:
      "Small public reading room with newspapers, study tables, and exam preparation resources.",
  },
  {
    id: "AM-13",
    tenantId: "demo-panchayat",
    name: "North Sports Ground",
    category: "Playground",
    address: "North Extension",
    hours: "6:00 AM - 7:00 PM",
    contact: "+91 90000 10003",
    status: "Maintenance",
    description:
      "Open sports field used for youth practice, school events, and community tournaments.",
  },
];

export const noticesSeed = [
  {
    id: "NO-201",
    tenantId: "demo-panchayat",
    title: "Gram Sabha scheduled for April 14",
    body:
      "The next Gram Sabha meeting will be held at Basaveshwara Community Hall at 11:00 AM. Citizens are encouraged to attend.",
    publishedAt: "2026-04-05T09:00:00Z",
    audience: "All citizens",
  },
  {
    id: "NO-202",
    tenantId: "demo-panchayat",
    title: "Water supply interruption in Ward 2",
    body:
      "Supply will be interrupted on April 7 from 10:00 AM to 2:00 PM for borewell maintenance and pipeline inspection.",
    publishedAt: "2026-04-05T12:30:00Z",
    audience: "Ward 2",
  },
];
