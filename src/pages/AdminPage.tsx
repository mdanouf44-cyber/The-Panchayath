import { FormEvent, useMemo, useState } from "react";
import { SectionHeader } from "../components/SectionHeader";
import { useAppData } from "../state/AppDataContext";
import { useAuth } from "../state/AuthContext";
import { Complaint, ComplaintCategory, ComplaintStatus } from "../types";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

const adminStatusOptions: ComplaintStatus[] = [
  "Acknowledged",
  "Assigned",
  "In Progress",
  "Resolved",
  "Rejected",
];

function toDraft(complaint: Complaint) {
  return {
    title: complaint.title,
    category: complaint.category,
    subcategory: complaint.subcategory,
    ward: complaint.ward,
    location: complaint.location,
    description: complaint.description,
    note: "",
  };
}

export function AdminPage() {
  const {
    complaints,
    complaintCategories,
    isLoading,
    createComplaint,
    updateComplaintStatus,
    updateComplaint,
    deleteComplaint,
  } = useAppData();
  const { isAdmin, sessionUser } = useAuth();
  const [notesByComplaint, setNotesByComplaint] = useState<Record<string, string>>({});
  const [editingComplaintId, setEditingComplaintId] = useState<string | null>(null);
  const [editDrafts, setEditDrafts] = useState<Record<string, ReturnType<typeof toDraft>>>({});
  const [createForm, setCreateForm] = useState({
    citizenName: "",
    ward: "Ward 1",
    title: "",
    category: "Water Supply" as ComplaintCategory,
    subcategory: "",
    location: "",
    description: "",
  });

  const activeComplaints = useMemo(
    () => complaints.filter((item) => item.status !== "Resolved"),
    [complaints],
  );

  const categories =
    complaintCategories.length > 0 ? complaintCategories : [createForm.category];

  async function handleStatusUpdate(complaintId: string, status: ComplaintStatus) {
    const note = notesByComplaint[complaintId]?.trim();

    if (!note) {
      return;
    }

    await updateComplaintStatus(complaintId, status, note);
    setNotesByComplaint((current) => ({
      ...current,
      [complaintId]: "",
    }));
  }

  function startEditing(complaint: Complaint) {
    setEditingComplaintId(complaint.id);
    setEditDrafts((current) => ({
      ...current,
      [complaint.id]: toDraft(complaint),
    }));
  }

  async function saveEdit(complaintId: string) {
    const draft = editDrafts[complaintId];

    if (!draft || !draft.note.trim()) {
      return;
    }

    await updateComplaint(complaintId, draft);
    setEditingComplaintId(null);
  }

  async function handleCreateComplaint(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await createComplaint(createForm);
    setCreateForm({
      citizenName: "",
      ward: "Ward 1",
      title: "",
      category: "Water Supply",
      subcategory: "",
      location: "",
      description: "",
    });
  }

  if (!isAdmin) {
    return (
      <div className="page-stack">
        <SectionHeader
          eyebrow="Restricted"
          title="Control Room access required"
          description="Only President, Vice-President, Security, and Panchayath Member logins can use the Panchayath Control Room."
        />
      </div>
    );
  }

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Panchayath Control Room"
        title="Complaint management and resolution desk"
        description={`Logged in as ${sessionUser.role}. This control room is reserved for Panchayath officials to create, update, resolve, and delete complaint records.`}
      />

      <section className="form-card">
        <div className="panel-heading">
          <h3>Create complaint from control room</h3>
        </div>

        <form className="page-stack" onSubmit={handleCreateComplaint}>
          <div className="form-grid">
            <label>
              Citizen name
              <input
                value={createForm.citizenName}
                disabled={isLoading}
                onChange={(event) =>
                  setCreateForm((current) => ({
                    ...current,
                    citizenName: event.target.value,
                  }))
                }
                placeholder="Citizen raising the complaint"
                required
              />
            </label>

            <label>
              Ward
              <select
                value={createForm.ward}
                disabled={isLoading}
                onChange={(event) =>
                  setCreateForm((current) => ({
                    ...current,
                    ward: event.target.value,
                  }))
                }
              >
                <option>Ward 1</option>
                <option>Ward 2</option>
                <option>Ward 3</option>
                <option>Ward 4</option>
              </select>
            </label>

            <label className="form-span-2">
              Complaint title
              <input
                value={createForm.title}
                disabled={isLoading}
                onChange={(event) =>
                  setCreateForm((current) => ({
                    ...current,
                    title: event.target.value,
                  }))
                }
                placeholder="Short summary of the issue"
                required
              />
            </label>

            <label>
              Category
              <select
                value={createForm.category}
                disabled={isLoading}
                onChange={(event) =>
                  setCreateForm((current) => ({
                    ...current,
                    category: event.target.value as ComplaintCategory,
                  }))
                }
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>

            <label>
              Sub-category
              <input
                value={createForm.subcategory}
                disabled={isLoading}
                onChange={(event) =>
                  setCreateForm((current) => ({
                    ...current,
                    subcategory: event.target.value,
                  }))
                }
                placeholder="For example: Drain overflow"
                required
              />
            </label>

            <label className="form-span-2">
              Location
              <input
                value={createForm.location}
                disabled={isLoading}
                onChange={(event) =>
                  setCreateForm((current) => ({
                    ...current,
                    location: event.target.value,
                  }))
                }
                placeholder="Street, landmark, or facility name"
                required
              />
            </label>

            <label className="form-span-2">
              Description
              <textarea
                value={createForm.description}
                disabled={isLoading}
                onChange={(event) =>
                  setCreateForm((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                rows={5}
                placeholder="Capture the complaint details provided by the citizen."
                required
              />
            </label>
          </div>

          <div className="form-footer">
            <p>Panchayath officials can log complaints here on behalf of citizens.</p>
            <button type="submit" disabled={isLoading}>
              Create complaint
            </button>
          </div>
        </form>
      </section>

      <section className="complaint-grid">
        {!isLoading && activeComplaints.length === 0 ? (
          <article className="complaint-card">
            <h3>No active complaints for control room action.</h3>
          </article>
        ) : null}
        {activeComplaints.map((complaint) => {
          const isEditing = editingComplaintId === complaint.id;
          const draft = editDrafts[complaint.id] ?? toDraft(complaint);

          return (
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

              <div className="admin-panel">
                <label>
                  Status update note
                  <textarea
                    rows={3}
                    value={notesByComplaint[complaint.id] ?? ""}
                    onChange={(event) =>
                      setNotesByComplaint((current) => ({
                        ...current,
                        [complaint.id]: event.target.value,
                      }))
                    }
                    placeholder="Write what work was done or what status changed."
                  />
                </label>

                <div className="action-row">
                  {adminStatusOptions.map((status) => (
                    <button
                      key={`${complaint.id}-${status}`}
                      type="button"
                      className="secondary-button"
                      disabled={
                        complaint.status === status ||
                        !(notesByComplaint[complaint.id] ?? "").trim()
                      }
                      onClick={() => void handleStatusUpdate(complaint.id, status)}
                    >
                      Mark {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-panel">
                <div className="action-row">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => startEditing(complaint)}
                  >
                    Update complaint
                  </button>
                  <button
                    type="button"
                    className="danger-button"
                    onClick={() => void deleteComplaint(complaint.id)}
                  >
                    Delete complaint
                  </button>
                </div>

                {isEditing ? (
                  <div className="form-grid">
                    <label className="form-span-2">
                      Title
                      <input
                        value={draft.title}
                        onChange={(event) =>
                          setEditDrafts((current) => ({
                            ...current,
                            [complaint.id]: { ...draft, title: event.target.value },
                          }))
                        }
                      />
                    </label>

                    <label>
                      Category
                      <select
                        value={draft.category}
                        onChange={(event) =>
                          setEditDrafts((current) => ({
                            ...current,
                            [complaint.id]: {
                              ...draft,
                              category: event.target.value as ComplaintCategory,
                            },
                          }))
                        }
                      >
                        {complaintCategories.map((category) => (
                          <option key={category}>{category}</option>
                        ))}
                      </select>
                    </label>

                    <label>
                      Sub-category
                      <input
                        value={draft.subcategory}
                        onChange={(event) =>
                          setEditDrafts((current) => ({
                            ...current,
                            [complaint.id]: { ...draft, subcategory: event.target.value },
                          }))
                        }
                      />
                    </label>

                    <label>
                      Ward
                      <input
                        value={draft.ward}
                        onChange={(event) =>
                          setEditDrafts((current) => ({
                            ...current,
                            [complaint.id]: { ...draft, ward: event.target.value },
                          }))
                        }
                      />
                    </label>

                    <label>
                      Location
                      <input
                        value={draft.location}
                        onChange={(event) =>
                          setEditDrafts((current) => ({
                            ...current,
                            [complaint.id]: { ...draft, location: event.target.value },
                          }))
                        }
                      />
                    </label>

                    <label className="form-span-2">
                      Description
                      <textarea
                        rows={4}
                        value={draft.description}
                        onChange={(event) =>
                          setEditDrafts((current) => ({
                            ...current,
                            [complaint.id]: { ...draft, description: event.target.value },
                          }))
                        }
                      />
                    </label>

                    <label className="form-span-2">
                      Update note
                      <textarea
                        rows={3}
                        value={draft.note}
                        onChange={(event) =>
                          setEditDrafts((current) => ({
                            ...current,
                            [complaint.id]: { ...draft, note: event.target.value },
                          }))
                        }
                        placeholder="Explain what was updated in this complaint record."
                      />
                    </label>
                  </div>
                ) : null}

                {isEditing ? (
                  <div className="action-row">
                    <button
                      type="button"
                      className="secondary-button"
                      disabled={!draft.note.trim()}
                      onClick={() => void saveEdit(complaint.id)}
                    >
                      Save update
                    </button>
                    <button
                      type="button"
                      className="secondary-button"
                      onClick={() => setEditingComplaintId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
