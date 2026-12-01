// Shows the event image if available, otherwise a palette-based placeholder.
export default function EventCover({ event, large = false }) {
  const className = `cover cover--${event.category.toLowerCase()} ${large ? "cover--large" : ""}`;

  if (event.image) {
    return <img src={event.image} alt={event.title} className={className} />;
  }
  return (
    <div className={className} role="img" aria-label={event.title}>
      <span className="cover__label">{event.category}</span>
    </div>
  );
}
