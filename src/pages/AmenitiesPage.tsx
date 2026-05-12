import { SectionHeader } from "../components/SectionHeader";
import { useAppData } from "../state/AppDataContext";

export function AmenitiesPage() {
  const { amenities, isLoading } = useAppData();

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Amenities"
        title="Public amenity directory"
        description="The MVP includes amenity discovery and issue reporting groundwork. Booking stays outside the first release."
      />

      <section className="card-grid">
        {!isLoading && amenities.length === 0 ? (
          <article className="amenity-card">
            <h3>No amenities available for this Panchayat yet.</h3>
          </article>
        ) : null}
        {amenities.map((amenity) => (
          <article className="amenity-card" key={amenity.id}>
            <div className="amenity-topline">
              <p className="eyebrow">{amenity.category}</p>
              <span className="status-pill">{amenity.status}</span>
            </div>
            <h3>{amenity.name}</h3>
            <p>{amenity.description}</p>
            <div className="detail-grid">
              <div>
                <small>Address</small>
                <strong>{amenity.address}</strong>
              </div>
              <div>
                <small>Hours</small>
                <strong>{amenity.hours}</strong>
              </div>
              <div>
                <small>Contact</small>
                <strong>{amenity.contact}</strong>
              </div>
            </div>
            <button type="button" className="secondary-button">
              Report amenity issue
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
