
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

function CreateEvent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/events", formData);
      navigate(`/events/${response.data.event.id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-event-page">
      <Link to="/dashboard" className="back-link">
        ← Back to Dashboard
      </Link>

      <div className="create-event-card">
        <div className="create-event-heading">
          <span className="event-label">CAMPUS EVENTS</span>
          <h1>Create a Campus Event</h1>
          <p>
            Share something exciting with your campus community.
            Fill in the details below to publish your event.
          </p>
        </div>

        {error && <div className="create-event-error">{error}</div>}

        <form onSubmit={handleSubmit} className="create-event-form">
          <div className="form-group">
            <label htmlFor="title">Event Title</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="e.g. Annual Technology Conference"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Event Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Tell students what this event is about..."
              value={formData.description}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Date and Time</label>
            <input
              id="date"
              type="datetime-local"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Event Location</label>
            <input
              id="location"
              type="text"
              name="location"
              placeholder="e.g. Main Campus Auditorium"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="create-event-submit"
            disabled={loading}
          >
            {loading ? "Creating Event..." : "Publish Event"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateEvent;
