export default function MessageBubble({ msg }) {
  const bubbleClass = [
    "bubble",
    msg.role,
    msg.flagged ? "flagged" : "",
    msg.error ? "error" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={bubbleClass}>
      <p>{msg.text}</p>
      {msg.sources && msg.sources.length > 0 && (
        <div className="sources">
          <small>Sources: {msg.sources.join(", ")}</small>
        </div>
      )}
    </div>
  );
}
