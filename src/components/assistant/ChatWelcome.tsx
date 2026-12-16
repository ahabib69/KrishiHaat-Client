import { AssistantAvatar } from "./ChatBubble";

type ChatWelcomeProps = {
  name: string;
  onAsk: (question: string) => void;
};

// Real questions: clicking one sends it to the assistant like a typed question
const starterQuestions = [
  "What can I pre-order right now?",
  "Which batch has the nearest harvest date?",
  "Which vegetables grow well in winter in Bangladesh?",
  "এখন কোন কোন ফসল প্রি-অর্ডার করা যাচ্ছে?",
];

// What an empty chat shows: a greeting and a few questions to start with
const ChatWelcome = ({ name, onAsk }: ChatWelcomeProps) => {
  const firstName = name.split(" ")[0];

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 py-6 text-center">
      <AssistantAvatar />
      <div>
        <h2 className="text-2xl font-semibold">Hello, {firstName}</h2>
        <p className="mx-auto mt-2 max-w-md text-base-content/70">
          Ask me about growing a crop, the right season, or the harvest batches that are open on KrishiHaat today.
          You can write in English or Bangla.
        </p>
      </div>

      <ul className="flex max-w-xl flex-wrap justify-center gap-2">
        {starterQuestions.map((question) => (
          <li key={question}>
            <button
              type="button"
              onClick={() => onAsk(question)}
              className="rounded-full border border-primary/40 bg-base-100 px-4 py-2 text-left text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-content"
            >
              {question}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatWelcome;
