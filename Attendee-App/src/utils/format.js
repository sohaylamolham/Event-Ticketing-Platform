export const formatDate = (iso) =>
  new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));

export const formatTime = (iso) =>
  new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit" }).format(
    new Date(iso)
  );

export const formatPrice = (price) => `${price.toLocaleString("en-US")} EGP`;

export const lowestPrice = (tickets) => Math.min(...tickets.map((t) => t.price));

export const isSoldOut = (tickets) => tickets.every((t) => t.remaining === 0);
