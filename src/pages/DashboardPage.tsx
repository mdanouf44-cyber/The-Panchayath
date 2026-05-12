import { SectionHeader } from "../components/SectionHeader";
import { StatCard } from "../components/StatCard";
import { useAppData } from "../state/AppDataContext";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function DashboardPage() {
  const { complaints, notices, amenities } = useAppData();

  const openCount = complaints.filter((item) => item.status !== "Resolved").length;
  const overdueCount = complaints.filter(
    (item) =>
      item.status !== "Resolved" &&
      item.status !== "Rejected" &&
      new Date(item.dueDate) < new Date(),
  ).length;
  const highPriorityCount = complaints.filter(
    (item) => item.priority === "High",
  ).length;

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="MVP cockpit"
        title="Complaint operations overview"
        description="This first slice focuses on intake, tracking, assignment visibility, notices, and amenity discovery."
      />

      <section className="stats-grid">
        <StatCard
          label="Total complaints"
          value={String(complaints.length)}
          tone="accent"
        />
        <StatCard label="Open complaints" value={String(openCount)} />
        <StatCard label="Overdue complaints" value={String(overdueCount)} />
        <StatCard
          label="High priority cases"
          value={String(highPriorityCount)}
        />
      </section>

      <section className="panel-grid">
        <article className="panel">
          <div className="panel-heading">
            <h3>Latest complaints</h3>
            <span>{complaints.length} records</span>
          </div>
          <div className="list-stack">
            {complaints.slice(0, 3).map((complaint) => (
              <div className="list-item" key={complaint.id}>
                <div>
                  <strong>{complaint.title}</strong>
                  <p>
                    {complaint.id} · {complaint.category} · {complaint.ward}
                  </p>
                </div>
                <div className="list-meta">
                  <span className="status-pill">{complaint.status}</span>
                  <small>{formatDate(complaint.createdAt)}</small>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <h3>Recent notices</h3>
            <span>{notices.length} active</span>
          </div>
          <div className="list-stack">
            {notices.map((notice) => (
              <div className="list-item" key={notice.id}>
                <div>
                  <strong>{notice.title}</strong>
                  <p>{notice.audience}</p>
                </div>
                <div className="list-meta">
                  <small>{formatDate(notice.publishedAt)}</small>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel-grid">
        <article className="panel panel-wide">
          <div className="panel-heading">
            <h3>Operational priorities from the PRD</h3>
          </div>
          <ul className="bullet-list">
            <li>Citizen intake should stay short, guided, and mobile-first.</li>
            <li>Status transitions must be visible to both citizens and staff.</li>
            <li>Tenant-scoped workflows are required for multi-Panchayat rollout.</li>
            <li>Amenity discovery is included, but booking stays post-MVP.</li>
          </ul>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <h3>Amenities in directory</h3>
            <span>{amenities.length} listed</span>
          </div>
          <div className="list-stack">
            {amenities.map((amenity) => (
              <div className="list-item" key={amenity.id}>
                <div>
                  <strong>{amenity.name}</strong>
                  <p>{amenity.category}</p>
                </div>
                <div className="list-meta">
                  <span className="status-pill">{amenity.status}</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
