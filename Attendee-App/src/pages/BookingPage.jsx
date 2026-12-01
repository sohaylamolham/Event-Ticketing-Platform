import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import EventSummary from "../components/EventSummary";
import TicketSelector from "../components/TicketSelector";
import OrderSummary from "../components/OrderSummary";
import { useBookings } from "../context/bookings-context";
import { events } from "../data/events";

const FEE_RATE = 0.05;

export default function BookingPage() {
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

  // key resets the selected quantities if the user switches to another event
  return <BookingForm key={event.id} event={event} />;
}

function BookingForm({ event }) {
  const navigate = useNavigate();
  const { addBookings } = useBookings();
  const [quantities, setQuantities] = useState({});

  // Tickets in the events data have no id, so the ticket name is the key
  function handleQuantityChange(ticketName, amount) {
    setQuantities((prev) => {
      const ticket = event.tickets.find((t) => t.name === ticketName);
      const newQuantity = (prev[ticketName] ?? 0) + amount;

      if (newQuantity < 0 || newQuantity > ticket.remaining) {
        return prev;
      }

      return { ...prev, [ticketName]: newQuantity };
    });
  }

  const selected = event.tickets
    .map((ticket) => ({ ...ticket, quantity: quantities[ticket.name] ?? 0 }))
    .filter((ticket) => ticket.quantity > 0);

  const subtotal = selected.reduce((sum, t) => sum + t.price * t.quantity, 0);
  const fees = subtotal * FEE_RATE;
  const total = subtotal + fees;

  function handleCheckout() {
    addBookings(
      selected.map((ticket) => ({
        eventId: event.id,
        eventName: event.title,
        date: event.date,
        location: `${event.venue}, ${event.city}`,
        organizer: event.organizer,
        ticketType: ticket.name,
        quantity: ticket.quantity,
        total: ticket.price * ticket.quantity * (1 + FEE_RATE),
      }))
    );
    navigate("/my-bookings");
  }

  return (
    <div className="page">
      <Link to={`/events/${event.id}`} className="back">‹ Back to event</Link>
      <h1>Book Tickets</h1>

      <EventSummary event={event} />

      <section className="panel">
        <h2>Select Tickets</h2>
        {event.tickets.map((ticket) => (
          <TicketSelector
            key={ticket.name}
            ticket={ticket}
            quantity={quantities[ticket.name] ?? 0}
            onQuantityChange={handleQuantityChange}
          />
        ))}
      </section>

      <OrderSummary
        selected={selected}
        fees={fees}
        total={total}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
