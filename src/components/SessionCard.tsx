import { useAuth } from "../state/AuthContext";
import { UserRole } from "../types";

const roleLabels: Record<UserRole, string> = {
  citizen: "Citizen Login",
  president: "President Login",
  "vice-president": "Vice-President Login",
  security: "Security Login",
  member: "Member Login",
};

export function SessionCard() {
  const { sessionUser, isAdmin, setRole, setName } = useAuth();

  return (
    <section className="session-card">
      <p className="sidebar-label">Access control</p>
      <label>
        Login type
        <select
          value={sessionUser.role}
          onChange={(event) => setRole(event.target.value as UserRole)}
        >
          {Object.entries(roleLabels).map(([role, label]) => (
            <option key={role} value={role}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Display name
        <input
          value={sessionUser.name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
        />
      </label>

      <p className="session-summary">
        {isAdmin
          ? "This login can update complaint status and publish operational progress."
          : "This login can raise complaints and track progress, but cannot update statuses."}
      </p>
    </section>
  );
}
