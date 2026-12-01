import { createContext, useContext } from "react";

export const BookingsContext = createContext(null);

export function useBookings() {
  const value = useContext(BookingsContext);
  if (!value) throw new Error("useBookings must be used inside <BookingsProvider>");
  return value;
}
