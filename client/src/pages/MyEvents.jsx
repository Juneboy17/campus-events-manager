
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function MyEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchMyEvents() {
    try {
      const response = await api.get("/events");
      const currentUserResponse = await api.get("/auth/me");
      const currentUserId = currentUserResponse.data.user.id;

      const myEvents = response.data.events.filter(
        (event) => event.ownerId === currentUserId
      );

      setEvents(myEvents);
    } catch (err) {
      setError("Failed to load your events");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMyEvents();
  }, []);

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/events/${id}`);

      setEvents((previousEvents) =>
        previousEvents.filter((event) => event.id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete event"
      );
    }
  }

  if (loading) {
    return (
      <div className="my-events-container">
        <p>Loading your events...</p>
      </div>
    );
  }

  return (
    <div className="my-events-container">
      <header className="my-events-header">
        <div>
          <span className="event-label">PERSONAL DASHBOARD</span>
          <h1>My Events</h1>
          <p>Manage all the campus events you have created.</p>
        </div>

        <Link to="/create-event" className="create-event-button">
          + Create Event
        </Link>
      </header>

      <div className="my-events-summary">
        <div>
          <span>Total Events Created</span>
          <strong>{events.length}</strong>
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      {!error && events.length === 0 && (
        <div className="my-events-empty">
          <h2>No events yet</h2>
          <p>You haven't created any campus events yet.</p>
          <Link to="/create-event" className="create-event-button">
            Create Your First Event
          </Link>
        </div>
      )}

      <div className="my-events-list">
        {events.map((event) => (
          <article className="my-event-card" key={event.id}>
            <div className="my-event-content">
              <span className="event-label">CAMPUS EVENT</span>
              <h2>{event.title}</h2>
              <p className="my-event-description">
                {event.description}
              </p>

              <div className="my-event-meta">
                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(event.date).toLocaleString()}
                </p>
                <p>
                  <strong>Location:</strong> {event.location}
                </p>
              </div>
            </div>

            <div className="my-event-actions">
              <Link
                to={`/events/${event.id}`}
                className="my-event-view"
              >
                View Details
              </Link>

              <Link
                to={`/edit-event/${event.id}`}
                className="my-event-edit"
              >
                Edit
              </Link>

              <button
                className="my-event-delete"
                onClick={() => handleDelete(event.id)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      <Link to="/dashboard" className="back-link">
        ← Back to Dashboard
      </Link>
    </div>
  );
}
