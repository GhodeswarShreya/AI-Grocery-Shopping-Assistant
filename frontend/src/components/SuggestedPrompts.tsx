type SuggestedPromptsProps = {
  onPromptClick: (
    prompt: string
  ) => void;
};

function SuggestedPrompts({
  onPromptClick,
}: SuggestedPromptsProps) {

  const prompts = [
    "Do you have bread?",
    "Recommend breakfast products",
    "Show my cart",
    "Place my order",
  ];

  return (

    <div className="suggested-prompts">

      {prompts.map(
        (prompt) => (

          <button
            key={prompt}
            className="prompt-btn"
            onClick={() =>
              onPromptClick(prompt)
            }
          >
            {prompt}
          </button>

        )
      )}

    </div>

  );
}

export default SuggestedPrompts;