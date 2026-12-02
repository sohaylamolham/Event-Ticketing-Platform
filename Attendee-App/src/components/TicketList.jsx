import { formatPrice } from "../utils/format";

export default function TicketList({ tickets }) {
  return (
    <ul className="tickets">
      {tickets.map((ticket) => (
        <li key={ticket.name} className="tickets__item">
          <div>
            <p className="tickets__name">{ticket.name}</p>
            <p className={ticket.remaining <= 20 ? "tickets__left tickets__left--low" : "tickets__left"}>
              {ticket.remaining === 0 ? "Sold out" : `${ticket.remaining} left`}
            </p>
          </div>
          <span className="tickets__price">{formatPrice(ticket.price)}</span>
        </li>
      ))}
    </ul>
  );
}
