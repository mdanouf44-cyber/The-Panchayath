import {
  amenitiesSeed,
  complaintCategories,
  complaintsSeed,
  noticesSeed,
} from "./data.mjs";

const state = {
  complaints: [...complaintsSeed],
  amenities: [...amenitiesSeed],
  notices: [...noticesSeed],
};

function filterByTenant(records, tenantId) {
  return records.filter((record) => record.tenantId === tenantId);
}

function nextComplaintId() {
  const numericIds = state.complaints
    .map((item) => Number.parseInt(item.id.replace("TP-", ""), 10))
    .filter((item) => Number.isFinite(item));

  const next = numericIds.length > 0 ? Math.max(...numericIds) + 1 : 1001;
  return `TP-${next}`;
}

export function getBootstrap(tenantId) {
  return {
    tenantId,
    complaintCategories,
    complaints: filterByTenant(state.complaints, tenantId),
    amenities: filterByTenant(state.amenities, tenantId),
    notices: filterByTenant(state.notices, tenantId),
  };
}

export function createComplaint(tenantId, payload) {
  const createdAt = new Date().toISOString();
  const dueDate = new Date(
    Date.now() + 5 * 24 * 60 * 60 * 1000,
  ).toISOString();

  const complaint = {
    id: nextComplaintId(),
    tenantId,
    title: payload.title,
    category: payload.category,
    subcategory: payload.subcategory,
    status: "Submitted",
    citizenName: payload.citizenName,
    ward: payload.ward,
    description: payload.description,
    location: payload.location,
    createdAt,
    dueDate,
    priority: payload.category === "Water Supply" ? "High" : "Medium",
    assignedTo: null,
    history: [
      {
        status: "Submitted",
        note: "Complaint submitted from citizen app.",
        timestamp: createdAt,
        actor: payload.citizenName,
      },
    ],
  };

  state.complaints.unshift(complaint);
  return complaint;
}

export function updateComplaintStatus(tenantId, complaintId, payload) {
  const complaint = state.complaints.find(
    (item) => item.tenantId === tenantId && item.id === complaintId,
  );

  if (!complaint) {
    return null;
  }

  complaint.status = payload.status;
  complaint.history.push({
    status: payload.status,
    note: payload.note,
    timestamp: new Date().toISOString(),
    actor: payload.actor,
  });

  return complaint;
}

export function updateComplaintDetails(tenantId, complaintId, payload) {
  const complaint = state.complaints.find(
    (item) => item.tenantId === tenantId && item.id === complaintId,
  );

  if (!complaint) {
    return null;
  }

  complaint.title = payload.title ?? complaint.title;
  complaint.category = payload.category ?? complaint.category;
  complaint.subcategory = payload.subcategory ?? complaint.subcategory;
  complaint.ward = payload.ward ?? complaint.ward;
  complaint.location = payload.location ?? complaint.location;
  complaint.description = payload.description ?? complaint.description;

  complaint.history.push({
    status: complaint.status,
    note: payload.note,
    timestamp: new Date().toISOString(),
    actor: payload.actor,
  });

  return complaint;
}

export function deleteComplaint(tenantId, complaintId) {
  const index = state.complaints.findIndex(
    (item) => item.tenantId === tenantId && item.id === complaintId,
  );

  if (index === -1) {
    return false;
  }

  state.complaints.splice(index, 1);
  return true;
}
