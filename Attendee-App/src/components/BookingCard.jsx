import { useState } from "react";
import Feedback from "./Feedback";
import { formatDate, formatTime } from "../utils/format";

// "Completed" once the event day is over
function getStatus(booking) {
  if (booking.cancelled) return "Cancelled";

  const eventDay = new Date(booking.date);
  eventDay.setHours(23, 59, 59);

  return eventDay < new Date() ? "Completed" : "Upcoming";
}

function BookingCard({ booking, review, flagReason, ...actions }) {
  const [openSection, setOpenSection] = useState(null); // "ticket" | "feedback"
  const status = getStatus(booking);
  const reference = `#BK-${booking.id}`;
  const when = `${formatDate(booking.date)}, ${formatTime(booking.date)}`;

  const toggle = (section) =>
    setOpenSection((current) => (current === section ? null : section));

  function handleCancel() {
    if (window.confirm(`Cancel booking ${reference}?`)) {
      actions.onCancel(booking.id);
      setOpenSection(null);
    }
  }

  return (
    <article className="booking-card">
      <div className="booking-main">
        {booking.image ? (
          <img className="booking-image" src={booking.image} alt="" />
        ) : (
          <div className="booking-image placeholder">🎫</div>
        )}

        <div className="booking-info">
          <h2>{booking.eventName}</h2>
          <p>📅 {when}</p>
          <p>📍 {booking.location}</p>
          <p className="ticket-meta">Ticket Type: {booking.ticketType}</p>
          <p>Quantity: {booking.quantity}</p>
        </div>

        <div className="booking-price">
          <p>Total Price</p>
          <strong>EGP {booking.total.toLocaleString("en-US")}</strong>
          <p>Booking Ref: {reference}</p>
        </div>

        <div className="booking-actions">
          <span className={`status ${status.toLowerCase()}`}>{status}</span>

          {status !== "Cancelled" && (
            <>
              <button className="button primary" onClick={() => toggle("ticket")}>
                {openSection === "ticket" ? "Hide Ticket" : "View Ticket"}
              </button>
              <button className="button outline" onClick={() => toggle("feedback")}>
                Rate &amp; Comment
              </button>
            </>
          )}

          {status === "Upcoming" && (
            <button className="button danger" onClick={handleCancel}>
              Cancel Booking
            </button>
          )}
        </div>
      </div>

      {openSection === "ticket" && (
        <div className="ticket-pass">
          <h3>{booking.eventName}</h3>
          <p>
            {booking.quantity} × {booking.ticketType}
          </p>
          <p>
            {when} — {booking.location}
          </p>
          <strong>{reference}</strong>
        </div>
      )}

      {openSection === "feedback" && (
        <Feedback
          booking={booking}
          canRate={status === "Completed"}
          review={review}
          flagReason={flagReason}
          {...actions}
        />
      )}
    </article>
  );
}

export default BookingCard;
