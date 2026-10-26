function MessageCard({ message, onMarkAsRead }) {
  return (
    <article className={`message-card ${message.unread ? "unread" : ""}`}>
      <div className="message-info">
        <div className="message-heading">
          <h3>{message.subject}</h3>

          {message.unread && (
            <button
              type="button"
              onClick={() => onMarkAsRead(message.id)}
            >
              Mark as read
            </button>
          )}
        </div>

        <p className="message-sender">From: {message.sender}</p>
        <p className="message-preview">{message.preview}</p>
      </div>

      <time className="message-date">{message.date}</time>
    </article>
  );
}

export default MessageCard;