type MessageBubbleProps = {
  sender: string;
  text: string;
};

function MessageBubble({
  sender,
  text,
}: MessageBubbleProps) {

  return (
    <div
      className={`message ${sender}`}
    >
      {text}
    </div>
  );
}

export default MessageBubble;