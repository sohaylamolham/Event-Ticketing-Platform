import { Link } from "react-router-dom";
import EventCover from "./EventCover";
import { formatDate, formatTime, formatPrice, lowestPrice, isSoldOut } from "../utils/format";

export default function EventCard({ event }) {
  const soldOut = isSoldOut(event.tickets);

  return (
    <Link to={`/events/${event.id}`} className="card">
      <EventCover event={event} />
      <div className="card__body">
        <p className="card__date">
          {formatDate(event.date)}, {formatTime(event.date)}
        </p>
        <h3 className="card__title">{event.title}</h3>
        <p className="card__venue">
          {event.venue}, {event.city}
        </p>
        <div className="card__footer">
          <span className="card__rating">★ {event.rating}</span>
          <span className={soldOut ? "card__price card__price--sold" : "card__price"}>
            {soldOut ? "Sold out" : `From ${formatPrice(lowestPrice(event.tickets))}`}
          </span>
        </div>
      </div>
    </Link>
  );
}
