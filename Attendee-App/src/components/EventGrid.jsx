import EventCard from "./EventCard";

export default function EventGrid({ events }) {
  if (events.length === 0) {
    return (
      <div className="empty">
        <h3>No events found</h3>
        <p>Try a different keyword, like a category or venue name.</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
