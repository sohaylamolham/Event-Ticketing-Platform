import { Link, useParams } from "react-router-dom";
import EventCover from "../components/EventCover";
import TicketList from "../components/TicketList";
import { events } from "../data/events";
import { formatDate, formatTime, isSoldOut } from "../utils/format";

export default function EventDetailsPage() {
  const { id } = useParams();
  const event = events.find((e) => String(e.id) === id);

  if (!event) {
    return (
      <div className="empty">
        <h3>Event not found</h3>
        <p>It may have been removed or cancelled by the organizer.</p>
        <Link to="/" className="btn">Back to events</Link>
      </div>
    );
  }

  return (
    <article className="details">
      <Link to="/" className="back">‹ All events</Link>
      <EventCover event={event} large />

      <div className="details__layout">
        <div>
          <span className="chip">{event.category}</span>
          <h1 className="details__title">{event.title}</h1>
          <p className="details__rating">
            ★ {event.rating} <span>({event.reviewsCount} reviews)</span>
          </p>

          <h2>About this event</h2>
          <p className="details__description">{event.description}</p>

          <h2>Organizer</h2>
          <p>{event.organizer}</p>
        </div>

        <aside className="booking">
          <dl className="booking__info">
            <div>
              <dt>Date</dt>
              <dd>{formatDate(event.date)}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{formatTime(event.date)}</dd>
            </div>
            <div>
              <dt>Venue</dt>
              <dd>{event.venue}, {event.city}</dd>
            </div>
          </dl>

          <h2>Tickets</h2>
          <TicketList tickets={event.tickets} />

          {isSoldOut(event.tickets) ? (
            <button className="btn btn--block" disabled>Sold out</button>
          ) : (
            <Link to={`/events/${event.id}/book`} className="btn btn--block">Book tickets</Link>
          )}
        </aside>
      </div>
    </article>
  );
}
