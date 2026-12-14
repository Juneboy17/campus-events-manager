
import { useEffect, useState } from "react";
import api from "../api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchUsers() {
    try {
      setError("");
      const response = await api.get("/admin/users");
      setUsers(response.data.users);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  async function updateRole(id, role) {
    try {
      await api.patch(`/admin/users/${id}/role`, { role });
      await fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update role");
    }
  }

  async function deleteUser(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/admin/users/${id}`);
      await fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete user");
    }
  }

  if (loading) {
    return (
      <div className="admin-users-page">
        <p>Loading users...</p>
      </div>
    );
  }

  const adminCount = users.filter(
    (user) => user.role === "ADMIN"
  ).length;

  const studentCount = users.filter(
    (user) => user.role === "STUDENT"
  ).length;

  return (
    <div className="admin-users-page">
      <header className="admin-users-header">
        <div>
          <span className="event-label">ADMINISTRATION</span>
          <h1>User Management</h1>
          <p>Manage registered users and their access permissions.</p>
        </div>
      </header>

      <div className="admin-users-stats">
        <div className="admin-user-stat">
          <span>Total Users</span>
          <strong>{users.length}</strong>
        </div>

        <div className="admin-user-stat">
          <span>Administrators</span>
          <strong>{adminCount}</strong>
        </div>

        <div className="admin-user-stat">
          <span>Students</span>
          <strong>{studentCount}</strong>
        </div>
      </div>

      {error && <div className="admin-users-error">{error}</div>}

      <div className="admin-users-table-card">
        <div className="admin-users-table-heading">
          <h2>Registered Users</h2>
          <span>{users.length} users</span>
        </div>

        {users.length === 0 ? (
          <div className="my-events-empty">
            <h2>No users found</h2>
            <p>There are currently no registered users.</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Registered</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="admin-user-name">
                      {user.name}
                    </td>

                    <td>{user.email}</td>

                    <td>
                      <select
                        className={`user-role-select ${
                          user.role === "ADMIN"
                            ? "role-admin"
                            : "role-student"
                        }`}
                        value={user.role}
                        onChange={(e) =>
                          updateRole(user.id, e.target.value)
                        }
                      >
                        <option value="STUDENT">STUDENT</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>

                    <td>
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>

                    <td>
                      <button
                        className="admin-user-delete"
                        onClick={() => deleteUser(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
