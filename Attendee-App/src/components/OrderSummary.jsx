const money = (amount) => `EGP ${amount.toLocaleString("en-US")}`;

function OrderSummary({ selected, fees, total, onCheckout }) {
  return (
    <section className="panel">
      <h2>Order Summary</h2>

      {selected.length === 0 && <p>No tickets selected yet.</p>}

      {selected.map((ticket) => (
        <div className="price-row" key={ticket.name}>
          <span>
            {ticket.quantity} × {money(ticket.price)} ({ticket.name})
          </span>
          <span>{money(ticket.price * ticket.quantity)}</span>
        </div>
      ))}

      <div className="price-row">
        <span>Fees (5%)</span>
        <span>{money(fees)}</span>
      </div>

      <div className="price-row total">
        <strong>Total</strong>
        <strong>{money(total)}</strong>
      </div>

      <button
        className="button primary full"
        onClick={onCheckout}
        disabled={selected.length === 0}
      >
        Continue to Checkout →
      </button>

      <p className="demo-note">Demo checkout — no real payment</p>
    </section>
  );
}

export default OrderSummary;
