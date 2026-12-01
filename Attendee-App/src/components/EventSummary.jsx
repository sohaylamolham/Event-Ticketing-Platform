import EventCover from "./EventCover";
import { formatDate, formatTime } from "../utils/format";

export default function EventSummary({ event }) {
  return (
    <div className="event-details">
      <EventCover event={event} />

      <div className="event-info">
        <h2>{event.title}</h2>
        <p>📅 {formatDate(event.date)}, {formatTime(event.date)}</p>
        <p>📍 {event.venue}, {event.city}</p>
        <p className="event-description">{event.description}</p>
      </div>
    </div>
  );
}
