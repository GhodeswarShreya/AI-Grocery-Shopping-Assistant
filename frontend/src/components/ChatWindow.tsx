import MessageBubble from "./MessageBubble";

type Message = {
  sender: string;
  text: string;
};

type ChatWindowProps = {
  chat: Message[];
  isTyping: boolean;
};

function ChatWindow({
  chat,
  isTyping,
}: ChatWindowProps) {

  return (
    <div className="chat-window">

      {chat.map(
        (msg, index) => (

          <MessageBubble
            key={index}
            sender={msg.sender}
            text={msg.text}
          />

        )
      )}

      {isTyping && (
        <div className="message assistant">
          Typing...
        </div>
      )}

    </div>
  );
}

export default ChatWindow;