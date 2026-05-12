export type ComplaintStatus =
  | "Submitted"
  | "Acknowledged"
  | "Assigned"
  | "In Progress"
  | "Resolved"
  | "Rejected";

export type UserRole =
  | "citizen"
  | "president"
  | "vice-president"
  | "security"
  | "member";

export type ComplaintCategory =
  | "Water Supply"
  | "Roads and Transport"
  | "Sanitation and Waste"
  | "Electricity"
  | "Health Services"
  | "Education"
  | "Administration"
  | "Environment"
  | "Safety and Security"
  | "Disaster Response"
  | "Other";

export interface StatusEvent {
  status: ComplaintStatus;
  note: string;
  timestamp: string;
  actor: string;
}

export interface Complaint {
  id: string;
  title: string;
  category: ComplaintCategory;
  subcategory: string;
  status: ComplaintStatus;
  citizenName: string;
  ward: string;
  description: string;
  location: string;
  createdAt: string;
  dueDate: string;
  priority: "Low" | "Medium" | "High";
  assignedTo?: string | null;
  history: StatusEvent[];
}

export interface Amenity {
  id: string;
  name: string;
  category: string;
  address: string;
  hours: string;
  contact: string;
  status: "Open" | "Limited" | "Maintenance";
  description: string;
}

export interface Notice {
  id: string;
  title: string;
  body: string;
  publishedAt: string;
  audience: string;
}

export interface SessionUser {
  name: string;
  role: UserRole;
}
