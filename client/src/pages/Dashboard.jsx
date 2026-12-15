
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?.role !== "ADMIN") return;

    async function fetchStats() {
      try {
        setLoading(true);
        const response = await api.get("/admin/stats");
        setStats(response.data);
      } catch (err) {
        setError("Failed to load dashboard statistics");
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, [user]);

  async function handleLogout() {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  if (!user) {
    return <p>Loading user...</p>;
  }

  const isAdmin = user.role === "ADMIN";

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <Link to="/dashboard" className="dashboard-brand">
          <span className="dashboard-logo">CEM</span>
          <span>Campus Events Manager</span>
        </Link>

        <div className="dashboard-header-right">
          <span className="dashboard-user">
            {user.name}
          </span>
          <button
            className="dashboard-logout"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-eyebrow">
              {isAdmin ? "ADMINISTRATION" : "STUDENT PORTAL"}
            </span>

            <h1>
              {isAdmin ? "Admin Dashboard" : "Welcome to Campus Events"}
            </h1>

            <p>
              Hello, {user.name}!{" "}
              {isAdmin
                ? "Here's an overview of your campus events platform."
                : "Discover events, connect with your campus community, and manage your activities."}
            </p>
          </div>

          <div className="dashboard-role">
            {isAdmin ? "Administrator" : "Student"}
          </div>
        </section>

        {isAdmin ? (
          <>
            <section className="dashboard-section">
              <div className="dashboard-section-heading">
                <h2>Platform Overview</h2>
                <p>Key statistics about your platform.</p>
              </div>

              {loading && (
                <p className="dashboard-message">
                  Loading statistics...
                </p>
              )}

              {error && (
                <p className="dashboard-error">{error}</p>
              )}

              {stats && (
                <div className="dashboard-cards">
                  <div className="dashboard-stat-card">
                    <span className="stat-icon">👥</span>
                    <h3>Total Users</h3>
                    <p>{stats.users}</p>
                  </div>

                  <div className="dashboard-stat-card">
                    <span className="stat-icon">🎓</span>
                    <h3>Students</h3>
                    <p>{stats.students}</p>
                  </div>

                  <div className="dashboard-stat-card">
                    <span className="stat-icon">🛡️</span>
                    <h3>Administrators</h3>
                    <p>{stats.admins}</p>
                  </div>

                  <div className="dashboard-stat-card">
                    <span className="stat-icon">📅</span>
                    <h3>Total Events</h3>
                    <p>{stats.events}</p>
                  </div>
                </div>
              )}
            </section>

            <section className="dashboard-section">
              <div className="dashboard-section-heading">
                <h2>Management</h2>
                <p>Manage your users and campus events.</p>
              </div>

              <div className="dashboard-actions">
                <Link to="/admin/users" className="dashboard-action-card">
                  <span className="action-icon">👥</span>
                  <h3>Manage Users</h3>
                  <p>View users and manage their account roles.</p>
                  <span className="action-link">Open Users →</span>
                </Link>

                <Link to="/admin/events" className="dashboard-action-card">
                  <span className="action-icon">📋</span>
                  <h3>Manage Events</h3>
                  <p>View, edit, and manage all campus events.</p>
                  <span className="action-link">Open Events →</span>
                </Link>

                <Link to="/create-event" className="dashboard-action-card">
                  <span className="action-icon">➕</span>
                  <h3>Create Event</h3>
                  <p>Add a new event to the campus platform.</p>
                  <span className="action-link">Create Event →</span>
                </Link>
              </div>
            </section>
          </>
        ) : (
          <>
            <section className="dashboard-section">
              <div className="dashboard-section-heading">
                <h2>Your Account</h2>
                <p>Your registered account information.</p>
              </div>

              <div className="dashboard-profile-card">
                <div>
                  <span>FULL NAME</span>
                  <p>{user.name}</p>
                </div>

                <div>
                  <span>EMAIL ADDRESS</span>
                  <p>{user.email}</p>
                </div>

                <div>
                  <span>ACCOUNT TYPE</span>
                  <p>Student</p>
                </div>
              </div>
            </section>

            <section className="dashboard-section">
              <div className="dashboard-section-heading">
                <h2>Quick Actions</h2>
                <p>Everything you need to manage your campus activities.</p>
              </div>

              <div className="dashboard-actions">
                <Link to="/events" className="dashboard-action-card">
                  <span className="action-icon">🔎</span>
                  <h3>Explore Events</h3>
                  <p>Discover upcoming campus events and activities.</p>
                  <span className="action-link">Explore Now →</span>
                </Link>

                <Link to="/create-event" className="dashboard-action-card">
                  <span className="action-icon">➕</span>
                  <h3>Create an Event</h3>
                  <p>Share an event with your campus community.</p>
                  <span className="action-link">Create Event →</span>
                </Link>

                <Link to="/my-events" className="dashboard-action-card">
                  <span className="action-icon">📅</span>
                  <h3>My Events</h3>
                  <p>View and manage the events you have created.</p>
                  <span className="action-link">View My Events →</span>
                </Link>
              </div>
            </section>
          </>
        )}

        <footer className="dashboard-footer">
          Campus Events Manager © {new Date().getFullYear()}
        </footer>
      </main>
    </div>
  );
}
