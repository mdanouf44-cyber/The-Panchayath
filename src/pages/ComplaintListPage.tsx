import { useMemo, useState } from "react";
import { SectionHeader } from "../components/SectionHeader";
import { useAppData } from "../state/AppDataContext";
import { useAuth } from "../state/AuthContext";
import { ComplaintCategory, ComplaintStatus } from "../types";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

const statusOptions: Array<ComplaintStatus | "All"> = [
  "All",
  "Submitted",
  "Acknowledged",
  "Assigned",
  "In Progress",
  "Resolved",
  "Rejected",
];

export function ComplaintListPage() {
  const { complaints, complaintCategories, isLoading } = useAppData();
  const { isAdmin } = useAuth();
  const [statusFilter, setStatusFilter] = useState<ComplaintStatus | "All">("All");
  const [categoryFilter, setCategoryFilter] = useState<ComplaintCategory | "All">("All");

  const filteredComplaints = useMemo(
    () =>
      complaints.filter((complaint) => {
        const statusMatch =
          statusFilter === "All" ? true : complaint.status === statusFilter;
        const categoryMatch =
          categoryFilter === "All" ? true : complaint.category === categoryFilter;

        return statusMatch && categoryMatch;
      }),
    [categoryFilter, complaints, statusFilter],
  );

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Public tracker"
        title="Complaints and working status"
        description={
          isAdmin
            ? "This is the public-facing complaint view. Use the separate Admin page for create, update, delete, and status management."
            : "Citizens can use this page to follow raised complaints and see the Panchayath working status."
        }
      />

      <section className="filter-bar">
        <label>
          Status
          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as ComplaintStatus | "All")
            }
          >
            {statusOptions.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>

        <label>
          Category
          <select
            value={categoryFilter}
            onChange={(event) =>
              setCategoryFilter(event.target.value as ComplaintCategory | "All")
            }
          >
            <option>All</option>
            {complaintCategories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
      </section>

      <section className="complaint-grid">
        {!isLoading && filteredComplaints.length === 0 ? (
          <article className="complaint-card">
            <h3>No complaints match the selected filters.</h3>
          </article>
        ) : null}
        {filteredComplaints.map((complaint) => (
          <article className="complaint-card" key={complaint.id}>
            <div className="complaint-card-head">
              <div>
                <p className="eyebrow">{complaint.id}</p>
                <h3>{complaint.title}</h3>
              </div>
              <span className="status-pill">{complaint.status}</span>
            </div>

            <div className="complaint-meta">
              <span>{complaint.category}</span>
              <span>{complaint.subcategory}</span>
              <span>{complaint.ward}</span>
            </div>

            <p className="complaint-copy">{complaint.description}</p>

            <div className="detail-grid">
              <div>
                <small>Citizen</small>
                <strong>{complaint.citizenName}</strong>
              </div>
              <div>
                <small>Assigned to</small>
                <strong>{complaint.assignedTo ?? "Unassigned"}</strong>
              </div>
              <div>
                <small>Created</small>
                <strong>{formatDate(complaint.createdAt)}</strong>
              </div>
              <div>
                <small>Due date</small>
                <strong>{formatDate(complaint.dueDate)}</strong>
              </div>
            </div>

            <div className="timeline">
              {complaint.history.map((event) => (
                <div className="timeline-item" key={`${complaint.id}-${event.timestamp}`}>
                  <div className="timeline-marker" />
                  <div>
                    <strong>{event.status}</strong>
                    <p>{event.note}</p>
                    <small>
                      {event.actor} · {formatDate(event.timestamp)}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
