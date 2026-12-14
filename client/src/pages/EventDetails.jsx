
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

export default function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvent() {
      try {
        const response = await api.get(`/events/${id}`);
        setEvent(response.data.event);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load event"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchEvent();
  }, [id]);

  if (loading) {
    return <div className="event-details"><p>Loading event...</p></div>;
  }

  if (error) {
    return (
      <div className="event-details">
        <p className="error">{error}</p>
        <Link to="/events">Back to Events</Link>
      </div>
    );
  }

  if (!event) return null;

  return (
    <div className="event-details">
      <Link to="/events" className="back-link">
        ← Back to Events
      </Link>

      <div className="event-details-content">
        <span className="event-label">CAMPUS EVENT</span>

        <h1>{event.title}</h1>

        <p className="event-description">{event.description}</p>

        <div className="event-detail-item">
          <span>DATE AND TIME</span>
          <p>{new Date(event.date).toLocaleString()}</p>
        </div>

        <div className="event-detail-item">
          <span>LOCATION</span>
          <p>{event.location}</p>
        </div>

        <div className="event-detail-item">
          <span>ORGANIZER</span>
          <p>{event.owner.name}</p>
        </div>
      </div>

      <Link to="/events" className="primary-link">
        Explore More Events
      </Link>
    </div>
  );
}
