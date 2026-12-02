import BookingCard from "../components/BookingCard";
import { useBookings } from "../context/bookings-context";

export default function MyBookingsPage() {
  const { bookings, reviews, flags, cancelBooking, rateEvent, addComment, flagOrganizer } =
    useBookings();

  return (
    <div className="page">
      <h1>My Bookings</h1>
      <p className="subtitle">Manage your event tickets</p>

      {bookings.length === 0 && <p>You have no bookings yet.</p>}

      {bookings.map((booking) => (
        <BookingCard
          key={booking.id}
          booking={booking}
          review={reviews[booking.eventId]}
          flagReason={flags[booking.organizer]}
          onCancel={cancelBooking}
          onRate={rateEvent}
          onComment={addComment}
          onFlag={flagOrganizer}
        />
      ))}
    </div>
  );
}
