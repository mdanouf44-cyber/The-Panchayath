import {
  Amenity,
  Complaint,
  ComplaintCategory,
  Notice,
  ComplaintStatus,
  SessionUser,
} from "../types";

const tenantId = "demo-panchayat";

export interface BootstrapPayload {
  tenantId: string;
  complaintCategories: ComplaintCategory[];
  complaints: Complaint[];
  amenities: Amenity[];
  notices: Notice[];
}

export interface NewComplaintInput {
  title: string;
  category: ComplaintCategory;
  subcategory: string;
  citizenName: string;
  ward: string;
  description: string;
  location: string;
}

export interface UpdateComplaintInput {
  title: string;
  category: ComplaintCategory;
  subcategory: string;
  ward: string;
  description: string;
  location: string;
  note: string;
}

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function fetchBootstrap(): Promise<BootstrapPayload> {
  const response = await fetch(`/api/bootstrap?tenantId=${tenantId}`);
  return readJson<BootstrapPayload>(response);
}

export async function createComplaint(input: NewComplaintInput): Promise<Complaint> {
  const response = await fetch("/api/complaints", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      tenantId,
      ...input,
    }),
  });

  return readJson<Complaint>(response);
}

export async function updateComplaintStatus(
  complaintId: string,
  status: ComplaintStatus,
  note: string,
  sessionUser: SessionUser,
): Promise<Complaint> {
  const response = await fetch(`/api/complaints/${complaintId}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "x-user-role": sessionUser.role,
      "x-user-name": sessionUser.name,
    },
    body: JSON.stringify({
      tenantId,
      status,
      note,
    }),
  });

  return readJson<Complaint>(response);
}

export async function updateComplaint(
  complaintId: string,
  input: UpdateComplaintInput,
  sessionUser: SessionUser,
): Promise<Complaint> {
  const response = await fetch(`/api/complaints/${complaintId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "x-user-role": sessionUser.role,
      "x-user-name": sessionUser.name,
    },
    body: JSON.stringify({
      tenantId,
      ...input,
    }),
  });

  return readJson<Complaint>(response);
}

export async function deleteComplaint(
  complaintId: string,
  sessionUser: SessionUser,
): Promise<void> {
  const response = await fetch(`/api/complaints/${complaintId}?tenantId=${tenantId}`, {
    method: "DELETE",
    headers: {
      "x-user-role": sessionUser.role,
      "x-user-name": sessionUser.name,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }
}
