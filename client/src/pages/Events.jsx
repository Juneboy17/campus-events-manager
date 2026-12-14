
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await api.get("/events");
        setEvents(response.data.events);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load events"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  if (loading) {
    return <div className="events-container"><p>Loading events...</p></div>;
  }

  if (error) {
    return <div className="events-container"><p className="error">{error}</p></div>;
  }

  return (
    <div className="events-container">
      <header className="events-header">
        <div>
          <h1>Discover Campus Events</h1>
          <p>Explore activities, meetings and exciting campus experiences.</p>
        </div>

        <Link to="/dashboard">Back to Dashboard</Link>
      </header>

      <div className="events-summary">
        <h3>Available Events</h3>
        <span>{events.length} events</span>
      </div>

      {events.length === 0 ? (
        <div className="empty-state">
          <h2>No events available</h2>
          <p>There are currently no campus events. Check again later!</p>
        </div>
      ) : (
        <div className="events-list">
          {events.map((event) => (
            <div className="event-card" key={event.id}>
              <span className="event-label">CAMPUS EVENT</span>

              <h2>{event.title}</h2>

              <p>{event.description}</p>

              <div className="event-info">
                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(event.date).toLocaleString()}
                </p>

                <p>
                  <strong>Location:</strong> {event.location}
                </p>

                <p>
                  <strong>Organizer:</strong> {event.owner.name}
                </p>
              </div>

              <Link to={`/events/${event.id}`}>
                View Event Details →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
