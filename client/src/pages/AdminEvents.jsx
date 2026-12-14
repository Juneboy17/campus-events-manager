
import { useEffect, useState } from "react";
import api from "../api";

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
  });

  async function fetchEvents() {
    try {
      setError("");
      const response = await api.get("/admin/events");
      setEvents(response.data.events);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load events"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEvents();
  }, []);

  function startEditing(event) {
    setEditingId(event.id);

    setForm({
      title: event.title,
      description: event.description,
      date: new Date(event.date).toISOString().slice(0, 16),
      location: event.location,
    });
  }

  async function handleUpdate(e) {
    e.preventDefault();
    setSaving(true);

    try {
      await api.put(`/admin/events/${editingId}`, {
        ...form,
        date: new Date(form.date).toISOString(),
      });

      setEditingId(null);
      await fetchEvents();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update event"
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this event permanently?")) {
      return;
    }

    try {
      await api.delete(`/admin/events/${id}`);
      await fetchEvents();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete event"
      );
    }
  }

  if (loading) {
    return (
      <div className="admin-events-page">
        <p>Loading events...</p>
      </div>
    );
  }

  return (
    <div className="admin-events-page">
      <header className="admin-events-header">
        <div>
          <span className="event-label">ADMINISTRATION</span>
          <h1>Event Management</h1>
          <p>Manage and monitor all campus events.</p>
        </div>
      </header>

      <div className="admin-events-summary">
        <div>
          <span>Total Campus Events</span>
          <strong>{events.length}</strong>
        </div>
      </div>

      {error && <div className="admin-events-error">{error}</div>}

      {editingId !== null && (
        <div className="admin-edit-card">
          <div className="admin-edit-heading">
            <h2>Edit Event</h2>
            <p>Update the selected event information.</p>
          </div>

          <form onSubmit={handleUpdate} className="admin-edit-form">
            <div className="form-group">
              <label>Event Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                rows="4"
                required
              />
            </div>

            <div className="form-group">
              <label>Date and Time</label>
              <input
                type="datetime-local"
                value={form.date}
                onChange={(e) =>
                  setForm({ ...form, date: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) =>
                  setForm({ ...form, location: e.target.value })
                }
                required
              />
            </div>

            <div className="admin-edit-actions">
              <button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                className="admin-cancel-button"
                onClick={() => setEditingId(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-events-table-card">
        <div className="admin-table-heading">
          <h2>All Events</h2>
          <span>{events.length} events</span>
        </div>

        {events.length === 0 ? (
          <div className="my-events-empty">
            <h2>No events found</h2>
            <p>There are currently no campus events to manage.</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-events-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Created By</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td className="admin-event-title">
                      {event.title}
                    </td>

                    <td>{event.location}</td>

                    <td>
                      {new Date(event.date).toLocaleString()}
                    </td>

                    <td>{event.owner.name}</td>

                    <td>
                      <div className="admin-table-actions">
                        <button
                          className="admin-table-edit"
                          onClick={() => startEditing(event)}
                        >
                          Edit
                        </button>

                        <button
                          className="admin-table-delete"
                          onClick={() => handleDelete(event.id)}
                        >
                          Delete
                        </button>
                      </div>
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
