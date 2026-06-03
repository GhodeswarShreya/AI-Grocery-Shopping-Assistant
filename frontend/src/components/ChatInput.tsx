type ChatInputProps = {
  message: string;
  setMessage: (
    value: string
  ) => void;

  handleSend: () => void;
};

function ChatInput({
  message,
  setMessage,
  handleSend,
}: ChatInputProps) {

  return (

    <div className="input-area">

      <input
        type="text"
        placeholder="Ask me anything..."
        value={message}
        onChange={(e) =>
          setMessage(
            e.target.value
          )
        }
      />

      <button
        onClick={handleSend}
      >
        Send
      </button>

    </div>

  );
}

export default ChatInput;