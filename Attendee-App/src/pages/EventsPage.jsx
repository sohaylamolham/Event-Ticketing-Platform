import { useMemo, useState } from "react";
import SearchBar from "../components/SearchBar";
import EventGrid from "../components/EventGrid";
import { events } from "../data/events";

export default function EventsPage() {
  const [query, setQuery] = useState("");

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return events;
    return events.filter((e) =>
      [e.title, e.category, e.venue, e.city].some((field) => field.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <section>
      <div className="hero">
        <h1>Find your next event</h1>
        <p>Browse concerts, workshops, sports and more happening near you.</p>
        <SearchBar value={query} onChange={setQuery} />
      </div>

      <p className="results-count">
        {filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"}
      </p>
      <EventGrid events={filteredEvents} />
    </section>
  );
}
