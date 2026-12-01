import { useEffect, useState } from "react";
import { BookingsContext } from "./bookings-context";
import { sampleBookings } from "../data/sampleBookings";

// Reads saved data from the browser, or uses the starting value
function useSavedState(key, startValue) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? startValue;
    } catch {
      return startValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // the app still works if saving is not available
    }
  }, [key, value]);

  return [value, setValue];
}

// New key names ("v2") so data saved by the old booking app can't clash with the new shape
export function BookingsProvider({ children }) {
  const [bookings, setBookings] = useSavedState("attendee.bookings.v2", sampleBookings);
  const [reviews, setReviews] = useSavedState("attendee.reviews.v2", {});
  const [flags, setFlags] = useSavedState("attendee.flags.v2", {});

  const addBookings = (newBookings) => {
    setBookings((prev) => {
      const lastNumber = Math.max(1000, ...prev.map((b) => b.id));
      const numbered = newBookings.map((b, index) => ({
        ...b,
        id: lastNumber + index + 1,
      }));
      return [...numbered, ...prev];
    });
  };

  const cancelBooking = (id) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, cancelled: true } : b)));
  };

  const rateEvent = (eventId, rating) => {
    setReviews((prev) => ({
      ...prev,
      [eventId]: { ...prev[eventId], rating },
    }));
  };

  const addComment = (eventId, text) => {
    setReviews((prev) => ({
      ...prev,
      [eventId]: {
        ...prev[eventId],
        comments: [...(prev[eventId]?.comments ?? []), text],
      },
    }));
  };

  const flagOrganizer = (organizer, reason) => {
    setFlags((prev) => ({ ...prev, [organizer]: reason }));
  };

  const value = {
    bookings,
    reviews,
    flags,
    addBookings,
    cancelBooking,
    rateEvent,
    addComment,
    flagOrganizer,
  };

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>;
}
