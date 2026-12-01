import festivalImage from "../assets/festival.jpg";

// Sample bookings shown the first time the app opens.
// These are past/other events that are not in the events catalogue, so they use
// their own eventIds (101+) which can't clash with the ids in events.js.
// Dates are ISO strings, like the rest of the app.
export const sampleBookings = [
  {
    id: 1002,
    eventId: 102,
    eventName: "Tech Innovators Summit",
    date: "2026-12-10T10:00:00",
    location: "Cairo International Conference Center",
    organizer: "Demo Tech Organizer",
    ticketType: "VIP",
    quantity: 1,
    total: 1200,
  },
  {
    id: 1001,
    eventId: 101,
    eventName: "Cairo Food Carnival",
    date: "2026-11-20T16:00:00",
    location: "Al Azhar Park",
    organizer: "Demo Food Organizer",
    ticketType: "General Admission",
    quantity: 3,
    total: 750,
  },
  {
    id: 1000,
    eventId: 103,
    eventName: "Summer Music Festival",
    date: "2026-07-18T18:00:00",
    location: "Cairo Festival City",
    image: festivalImage,
    organizer: "Demo Music Organizer",
    ticketType: "General Admission",
    quantity: 2,
    total: 1050,
  },
];
