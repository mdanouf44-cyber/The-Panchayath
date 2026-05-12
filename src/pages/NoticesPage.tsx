import { SectionHeader } from "../components/SectionHeader";
import { useAppData } from "../state/AppDataContext";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function NoticesPage() {
  const { notices, isLoading } = useAppData();

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Public communication"
        title="Official notices and announcements"
        description="This module covers one of the MVP visibility features defined in the PRD."
      />

      <section className="card-grid">
        {!isLoading && notices.length === 0 ? (
          <article className="notice-card">
            <h3>No notices have been published yet.</h3>
          </article>
        ) : null}
        {notices.map((notice) => (
          <article className="notice-card" key={notice.id}>
            <div className="panel-heading">
              <h3>{notice.title}</h3>
              <span>{notice.audience}</span>
            </div>
            <p>{notice.body}</p>
            <small>{formatDate(notice.publishedAt)}</small>
          </article>
        ))}
      </section>
    </div>
  );
}
