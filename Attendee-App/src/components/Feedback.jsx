import { useState } from "react";

function Feedback({
  booking,
  canRate,
  review,
  flagReason,
  onRate,
  onComment,
  onFlag,
}) {
  const [comment, setComment] = useState("");
  const [reason, setReason] = useState("");
  const rating = review?.rating ?? 0;
  const comments = review?.comments ?? [];

  function handleComment(e) {
    e.preventDefault();
    if (!comment.trim()) return;
    onComment(booking.eventId, comment.trim());
    setComment("");
  }

  function handleFlag(e) {
    e.preventDefault();
    if (reason) onFlag(booking.organizer, reason);
  }

  return (
    <div className="feedback">
      <section>
        <h3>Rate this event</h3>
        {canRate ? (
          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                className={star <= rating ? "active" : ""}
                onClick={() => onRate(booking.eventId, star)}
                aria-label={`${star} out of 5 stars`}
                aria-pressed={star === rating}
              >
                ★
              </button>
            ))}
          </div>
        ) : (
          <p>You can rate the event after it ends.</p>
        )}
      </section>

      <section>
        <h3>Comments</h3>
        {comments.length === 0 && <p>No comments yet.</p>}
        <ul>
          {comments.map((text, index) => (
            <li key={index}>{text}</li>
          ))}
        </ul>
        <form onSubmit={handleComment}>
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment..."
            aria-label="Comment"
            maxLength={300}
          />
          <button className="button primary" disabled={!comment.trim()}>
            Post
          </button>
        </form>
      </section>

      <section>
        <h3>Organizer: {booking.organizer}</h3>
        {flagReason ? (
          <p>🚩 You flagged this organizer: {flagReason}</p>
        ) : (
          <form onSubmit={handleFlag}>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              aria-label="Reason for flagging"
            >
              <option value="">Choose a reason</option>
              <option>Misleading event information</option>
              <option>Poor organization or safety concern</option>
              <option>Suspected fraud</option>
              <option>Inappropriate behavior</option>
            </select>
            <button className="button danger" disabled={!reason}>
              Flag Organizer
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

export default Feedback;
