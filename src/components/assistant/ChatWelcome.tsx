import { useLanguage } from "@/hooks/useLanguage";
import { AssistantAvatar } from "./ChatBubble";

type ChatWelcomeProps = {
  name: string;
  onAsk: (question: string) => void;
};

// What an empty chat shows: a greeting and a few questions to start with
const ChatWelcome = ({ name, onAsk }: ChatWelcomeProps) => {
  const { t } = useLanguage();
  const firstName = name.split(" ")[0];

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 py-6 text-center">
      <AssistantAvatar />
      <div>
        <h2 className="text-2xl font-semibold">{t.assistant.welcome.hello(firstName)}</h2>
        <p className="mx-auto mt-2 max-w-md text-base-content/70">
          {t.assistant.welcome.text}
        </p>
      </div>

      <ul className="flex max-w-xl flex-wrap justify-center gap-2">
        {t.assistant.welcome.questions.map((question) => (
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
