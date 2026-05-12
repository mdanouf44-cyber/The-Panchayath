import { NavLink, Route, Routes } from "react-router-dom";
import { DashboardPage } from "./pages/DashboardPage";
import { AdminPage } from "./pages/AdminPage";
import { ComplaintFormPage } from "./pages/ComplaintFormPage";
import { ComplaintListPage } from "./pages/ComplaintListPage";
import { AmenitiesPage } from "./pages/AmenitiesPage";
import { NoticesPage } from "./pages/NoticesPage";
import { AppDataProvider } from "./state/AppDataContext";
import { DataStatusBanner } from "./components/DataStatusBanner";
import { AuthProvider, useAuth } from "./state/AuthContext";
import { SessionCard } from "./components/SessionCard";

const baseNavigation = [
  { to: "/", label: "Overview" },
  { to: "/complaints", label: "Complaints" },
  { to: "/complaints/new", label: "File complaint" },
  { to: "/amenities", label: "Amenities" },
  { to: "/notices", label: "Notices" },
];

function AppLayout() {
  const { isAdmin } = useAuth();
  const navigation = isAdmin
    ? [...baseNavigation, { to: "/control-room", label: "Control Room" }]
    : baseNavigation;

  return (
    <AppDataProvider>
      <div className="app-shell">
        <aside className="sidebar">
          <div>
            <p className="eyebrow">Gram Panchayat Civic Stack</p>
            <h1>The Panchayath</h1>
            <p className="sidebar-copy">
              A mobile-first grievance and civic operations workspace for rural
              governance.
            </p>
          </div>

          <nav className="nav">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? "nav-link nav-link-active" : "nav-link"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="sidebar-card">
            <p className="sidebar-label">Pilot focus</p>
            <strong>Complaint operations MVP</strong>
            <span>
              {isAdmin
                ? "Admin login can update complaint progress in the same interface."
                : "Citizen login can raise complaints and track Panchayat work."}
            </span>
          </div>
          <SessionCard />
        </aside>

        <main className="content">
          <DataStatusBanner />
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/complaints" element={<ComplaintListPage />} />
            <Route path="/complaints/new" element={<ComplaintFormPage />} />
            <Route path="/control-room" element={<AdminPage />} />
            <Route path="/amenities" element={<AmenitiesPage />} />
            <Route path="/notices" element={<NoticesPage />} />
          </Routes>
        </main>
      </div>
    </AppDataProvider>
  );
}

export function App() {
  return (
    <AuthProvider>
      <AppLayout />
    </AuthProvider>
  );
}
