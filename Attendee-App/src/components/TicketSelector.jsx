import { formatPrice } from "../utils/format";

function TicketSelector({ ticket, quantity, onQuantityChange }) {
  return (
    <div className="ticket-row">
      <span className="ticket-icon">{ticket.name === "VIP" ? "👑" : "🎟️"}</span>

      <div>
        <h3>{ticket.name}</h3>
        <p>{ticket.remaining === 0 ? "Sold out" : `${ticket.remaining} left`}</p>
      </div>

      <strong className="ticket-price">
        {formatPrice(ticket.price)}
      </strong>

      <div className="quantity-controls">
        <button
          onClick={() => onQuantityChange(ticket.name, -1)}
          disabled={quantity === 0}
          aria-label={`Remove one ${ticket.name} ticket`}
        >
          −
        </button>
        <span>{quantity}</span>
        <button
          onClick={() => onQuantityChange(ticket.name, 1)}
          disabled={quantity >= ticket.remaining}
          aria-label={`Add one ${ticket.name} ticket`}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default TicketSelector;
