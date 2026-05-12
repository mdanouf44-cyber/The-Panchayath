import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SectionHeader } from "../components/SectionHeader";
import { useAppData } from "../state/AppDataContext";
import { useAuth } from "../state/AuthContext";
import { ComplaintCategory } from "../types";

export function ComplaintFormPage() {
  const { complaintCategories, createComplaint, isLoading } = useAppData();
  const { sessionUser, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    citizenName: sessionUser.name,
    ward: "Ward 1",
    title: "",
    category: "Water Supply" as ComplaintCategory,
    subcategory: "",
    location: "",
    description: "",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await createComplaint(form);
    navigate("/complaints");
  }

  const categories = complaintCategories.length > 0 ? complaintCategories : [form.category];

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Citizen intake"
        title="File a grievance"
        description={
          isAdmin
            ? "The same interface is used for both sides. Admin logins can still record complaints, but their main authority is updating resolution status."
            : "Citizen logins can raise complaints and track progress, but cannot update Panchayat status."
        }
      />

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Citizen name
            <input
              value={form.citizenName}
              disabled={isLoading}
              onChange={(event) =>
                setForm((current) => ({ ...current, citizenName: event.target.value }))
              }
              placeholder="Enter your name"
              required
            />
          </label>

          <label>
            Ward
            <select
              value={form.ward}
              disabled={isLoading}
              onChange={(event) =>
                setForm((current) => ({ ...current, ward: event.target.value }))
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
              value={form.title}
              disabled={isLoading}
              onChange={(event) =>
                setForm((current) => ({ ...current, title: event.target.value }))
              }
              placeholder="Short summary of the issue"
              required
            />
          </label>

          <label>
            Category
            <select
              value={form.category}
              disabled={isLoading}
              onChange={(event) =>
                setForm((current) => ({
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
              value={form.subcategory}
              disabled={isLoading}
              onChange={(event) =>
                setForm((current) => ({ ...current, subcategory: event.target.value }))
              }
              placeholder="For example: Hand pump broken"
              required
            />
          </label>

          <label className="form-span-2">
            Location
            <input
              value={form.location}
              disabled={isLoading}
              onChange={(event) =>
                setForm((current) => ({ ...current, location: event.target.value }))
              }
              placeholder="Street, landmark, or facility name"
              required
            />
          </label>

          <label className="form-span-2">
            Description
            <textarea
              value={form.description}
              disabled={isLoading}
              onChange={(event) =>
                setForm((current) => ({ ...current, description: event.target.value }))
              }
              rows={6}
              placeholder="Describe what is wrong, how long it has been happening, and who is affected."
              required
            />
          </label>
        </div>

        <div className="form-footer">
          <p>
            Media uploads, voice input, and map pinning are kept for the next
            iteration of the intake flow.
          </p>
          <button type="submit" disabled={isLoading}>
            Submit complaint
          </button>
        </div>
      </form>
    </div>
  );
}
